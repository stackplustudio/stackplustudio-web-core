import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService, type JwtSignOptions } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { createHash, randomUUID } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service';
import { AuthUser } from './interfaces/auth-user.interface';

interface RefreshTokenPayload {
  sub: string;
  email: string;
  role: string;
  jti: string;
  familyId: string;
  type: 'refresh';
  exp?: number;
}

export interface AuthTokenBundle {
  user: AuthUser;
  access_token: string;
  refreshToken: string;
}

const DEFAULT_REFRESH_EXPIRES_MS = 7 * 24 * 60 * 60 * 1000;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}

  hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  async validateUser(email: string, pass: string): Promise<AuthUser | null> {
    const normalizedEmail = email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
      select: {
        id: true,
        email: true,
        password: true,
        role: true,
        isActive: true,
      },
    });

    if (!user || !user.isActive) {
      return null;
    }

    const passwordMatches = await bcrypt.compare(pass, user.password);
    if (!passwordMatches) {
      return null;
    }

    return { id: user.id, email: user.email, role: user.role };
  }

  async login(user: AuthUser): Promise<AuthTokenBundle> {
    const familyId = randomUUID();
    return this.issueTokenBundle(user, familyId);
  }

  async refresh(rawRefreshToken: string): Promise<AuthTokenBundle> {
    if (!rawRefreshToken) {
      throw new UnauthorizedException('Refresh token tidak ditemukan');
    }

    let payload: RefreshTokenPayload;
    try {
      payload = this.jwtService.verify<RefreshTokenPayload>(rawRefreshToken, {
        secret: this.config.getOrThrow<string>('JWT_REFRESH_SECRET'),
      });
    } catch {
      throw new UnauthorizedException('Refresh token tidak valid atau expired');
    }

    if (payload.type !== 'refresh' || !payload.sub || !payload.familyId) {
      throw new UnauthorizedException('Refresh token tidak valid');
    }

    const tokenHash = this.hashToken(rawRefreshToken);
    const stored = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
      select: {
        id: true,
        familyId: true,
        userId: true,
        expiresAt: true,
        revokedAt: true,
      },
    });

    if (!stored) {
      throw new UnauthorizedException('Sesi tidak ditemukan');
    }

    // Reuse detection: presenting an already-revoked token compromises the whole family.
    if (stored.revokedAt !== null) {
      await this.prisma.refreshToken.updateMany({
        where: { familyId: stored.familyId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      throw new UnauthorizedException(
        'Sesi telah dicabut karena terdeteksi penggunaan ulang token',
      );
    }

    if (stored.expiresAt.getTime() <= Date.now()) {
      await this.prisma.refreshToken.update({
        where: { id: stored.id },
        data: { revokedAt: new Date() },
      });
      throw new UnauthorizedException('Refresh token telah expired');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: stored.userId },
      select: { id: true, email: true, role: true, isActive: true },
    });

    if (!user || !user.isActive) {
      await this.prisma.refreshToken.updateMany({
        where: { familyId: stored.familyId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      throw new UnauthorizedException('Akun tidak aktif');
    }

    const currentUser: AuthUser = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const nextTokens = this.signTokens(currentUser, stored.familyId);
    const nextTokenHash = this.hashToken(nextTokens.refreshToken);

    await this.prisma.$transaction([
      this.prisma.refreshToken.update({
        where: { id: stored.id },
        data: { revokedAt: new Date() },
      }),
      this.prisma.refreshToken.create({
        data: {
          tokenHash: nextTokenHash,
          familyId: stored.familyId,
          userId: user.id,
          expiresAt: nextTokens.refreshExpiresAt,
        },
      }),
    ]);

    return {
      user: currentUser,
      access_token: nextTokens.accessToken,
      refreshToken: nextTokens.refreshToken,
    };
  }

  async logout(rawRefreshToken?: string): Promise<void> {
    if (!rawRefreshToken) {
      return;
    }

    const tokenHash = this.hashToken(rawRefreshToken);
    const stored = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
      select: { familyId: true },
    });

    if (!stored) {
      return;
    }

    await this.prisma.refreshToken.updateMany({
      where: { familyId: stored.familyId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  async getProfile(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });
  }

  private async issueTokenBundle(
    user: AuthUser,
    familyId: string,
  ): Promise<AuthTokenBundle> {
    const tokens = this.signTokens(user, familyId);
    await this.prisma.refreshToken.create({
      data: {
        tokenHash: this.hashToken(tokens.refreshToken),
        familyId,
        userId: user.id,
        expiresAt: tokens.refreshExpiresAt,
      },
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      access_token: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  private signTokens(user: AuthUser, familyId: string) {
    const accessPayload = {
      email: user.email,
      sub: user.id,
      role: user.role,
      type: 'access' as const,
    };
    const accessToken = this.jwtService.sign(accessPayload);

    const refreshExpiresIn = (this.config.get<string>(
      'JWT_REFRESH_EXPIRES_IN',
    ) ?? '7d') as JwtSignOptions['expiresIn'];

    const refreshPayload: RefreshTokenPayload = {
      email: user.email,
      sub: user.id,
      role: user.role,
      jti: randomUUID(),
      familyId,
      type: 'refresh',
    };

    const refreshToken = this.jwtService.sign(refreshPayload, {
      secret: this.config.getOrThrow<string>('JWT_REFRESH_SECRET'),
      expiresIn: refreshExpiresIn,
    });

    const decoded = this.jwtService.decode<{ exp?: number }>(refreshToken);
    const refreshExpiresAt = decoded?.exp
      ? new Date(decoded.exp * 1000)
      : new Date(Date.now() + DEFAULT_REFRESH_EXPIRES_MS);

    return { accessToken, refreshToken, refreshExpiresAt };
  }
}
