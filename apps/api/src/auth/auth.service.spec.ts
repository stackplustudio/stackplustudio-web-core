import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';

describe('AuthService (Security Unit Tests)', () => {
  let authService: AuthService;
  let mockPrisma: {
    user: { findUnique: jest.Mock };
    refreshToken: {
      findUnique: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
      updateMany: jest.Mock;
    };
    $transaction: jest.Mock;
  };
  let jwtService: {
    sign: jest.Mock;
    verify: jest.Mock;
    decode: jest.Mock;
  };
  let configService: {
    get: jest.Mock;
    getOrThrow: jest.Mock;
  };

  beforeEach(async () => {
    mockPrisma = {
      user: { findUnique: jest.fn() },
      refreshToken: {
        findUnique: jest.fn(),
        create: jest.fn().mockResolvedValue({}),
        update: jest.fn().mockResolvedValue({}),
        updateMany: jest.fn().mockResolvedValue({ count: 1 }),
      },
      $transaction: jest.fn((ops: Promise<unknown>[]) => Promise.all(ops)),
    };

    jwtService = {
      sign: jest.fn((payload: unknown, options?: { secret?: string }) => {
        if (options?.secret) {
          return `refresh-signed-with-${options.secret}`;
        }
        return 'signed-access-token';
      }),
      verify: jest.fn(),
      decode: jest.fn().mockReturnValue({
        exp: Math.floor(Date.now() / 1000) + 7 * 24 * 3600,
      }),
    };

    configService = {
      getOrThrow: jest.fn((key: string) => {
        if (key === 'JWT_REFRESH_SECRET') return 'custom-refresh-secret-123';
        if (key === 'JWT_SECRET') return 'custom-jwt-secret-123';
        throw new Error(`Missing config: ${key}`);
      }),
      get: jest.fn((key: string) => {
        if (key === 'JWT_REFRESH_EXPIRES_IN') return '7d';
        return null;
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrisma },
        { provide: JwtService, useValue: jwtService },
        { provide: ConfigService, useValue: configService },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
  });

  describe('validateUser', () => {
    it('should return AuthUser without password when credentials are valid', async () => {
      const hashedPassword = await bcrypt.hash('validPassword123', 10);
      mockPrisma.user.findUnique.mockResolvedValue({
        id: 'user-1',
        email: 'test@stackplus.studio',
        password: hashedPassword,
        name: 'Test User',
        role: 'USER',
        isActive: true,
      });

      const result = await authService.validateUser(
        'Test@StackPlus.Studio',
        'validPassword123',
      );

      expect(result).toEqual({
        id: 'user-1',
        email: 'test@stackplus.studio',
        role: 'USER',
      });
      expect(result).not.toHaveProperty('password');
    });

    it('should return null when account is deactivated', async () => {
      const hashedPassword = await bcrypt.hash('validPassword123', 10);
      mockPrisma.user.findUnique.mockResolvedValue({
        id: 'user-1',
        email: 'test@stackplus.studio',
        password: hashedPassword,
        role: 'USER',
        isActive: false,
      });

      const result = await authService.validateUser(
        'test@stackplus.studio',
        'validPassword123',
      );

      expect(result).toBeNull();
    });

    it('should return null when password does not match', async () => {
      const hashedPassword = await bcrypt.hash('validPassword123', 10);
      mockPrisma.user.findUnique.mockResolvedValue({
        id: 'user-1',
        email: 'test@stackplus.studio',
        password: hashedPassword,
        role: 'USER',
        isActive: true,
      });

      const result = await authService.validateUser(
        'test@stackplus.studio',
        'wrongPassword',
      );

      expect(result).toBeNull();
    });

    it('should return null when user is not found', async () => {
      mockPrisma.user.findUnique.mockResolvedValue(null);

      const result = await authService.validateUser(
        'nonexistent@stackplus.studio',
        'somePassword',
      );

      expect(result).toBeNull();
    });
  });

  describe('login', () => {
    it('should sign tokens with ConfigService secrets and store hashed refresh token', async () => {
      const mockUser = {
        id: 'user-123',
        email: 'user@stackplus.studio',
        role: 'USER',
      };

      const result = await authService.login(mockUser);

      expect(result.access_token).toBe('signed-access-token');
      expect(result.refreshToken).toBe(
        'refresh-signed-with-custom-refresh-secret-123',
      );
      expect(configService.getOrThrow).toHaveBeenCalledWith(
        'JWT_REFRESH_SECRET',
      );
      expect(mockPrisma.refreshToken.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            userId: 'user-123',
            tokenHash: authService.hashToken(result.refreshToken),
          }),
        }),
      );
    });
  });

  describe('refresh (rotation & reuse detection)', () => {
    it('should rotate valid refresh token and reflect updated user role', async () => {
      jwtService.verify.mockReturnValue({
        sub: 'user-1',
        email: 'user@stackplus.studio',
        role: 'USER',
        jti: 'jti-1',
        familyId: 'fam-1',
        type: 'refresh',
      });
      mockPrisma.refreshToken.findUnique.mockResolvedValue({
        id: 'rt-1',
        familyId: 'fam-1',
        userId: 'user-1',
        expiresAt: new Date(Date.now() + 60_000),
        revokedAt: null,
      });
      mockPrisma.user.findUnique.mockResolvedValue({
        id: 'user-1',
        email: 'user@stackplus.studio',
        role: 'ADMIN', // Role changed since token issuance
        isActive: true,
      });

      const result = await authService.refresh('raw-refresh-token');

      expect(result.user.role).toBe('ADMIN');
      expect(mockPrisma.$transaction).toHaveBeenCalled();
      expect(mockPrisma.refreshToken.update).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: 'rt-1' },
          data: expect.objectContaining({ revokedAt: expect.any(Date) }),
        }),
      );
      expect(mockPrisma.refreshToken.create).toHaveBeenCalled();
    });

    it('should revoke entire token family when a revoked token is reused', async () => {
      jwtService.verify.mockReturnValue({
        sub: 'user-1',
        email: 'user@stackplus.studio',
        role: 'USER',
        jti: 'jti-old',
        familyId: 'fam-compromised',
        type: 'refresh',
      });
      mockPrisma.refreshToken.findUnique.mockResolvedValue({
        id: 'rt-old',
        familyId: 'fam-compromised',
        userId: 'user-1',
        expiresAt: new Date(Date.now() + 60_000),
        revokedAt: new Date(Date.now() - 10_000),
      });

      await expect(authService.refresh('reused-token')).rejects.toThrow(
        UnauthorizedException,
      );
      expect(mockPrisma.refreshToken.updateMany).toHaveBeenCalledWith({
        where: { familyId: 'fam-compromised', revokedAt: null },
        data: { revokedAt: expect.any(Date) },
      });
    });

    it('should reject expired refresh token and mark it revoked', async () => {
      jwtService.verify.mockReturnValue({
        sub: 'user-1',
        email: 'user@stackplus.studio',
        role: 'USER',
        jti: 'jti-exp',
        familyId: 'fam-exp',
        type: 'refresh',
      });
      mockPrisma.refreshToken.findUnique.mockResolvedValue({
        id: 'rt-exp',
        familyId: 'fam-exp',
        userId: 'user-1',
        expiresAt: new Date(Date.now() - 60_000),
        revokedAt: null,
      });

      await expect(authService.refresh('expired-token')).rejects.toThrow(
        UnauthorizedException,
      );
      expect(mockPrisma.refreshToken.update).toHaveBeenCalledWith(
        expect.objectContaining({ where: { id: 'rt-exp' } }),
      );
    });
  });

  describe('logout', () => {
    it('should revoke all active tokens in the session family', async () => {
      mockPrisma.refreshToken.findUnique.mockResolvedValue({
        familyId: 'fam-logout',
      });

      await authService.logout('active-refresh-token');

      expect(mockPrisma.refreshToken.updateMany).toHaveBeenCalledWith({
        where: { familyId: 'fam-logout', revokedAt: null },
        data: { revokedAt: expect.any(Date) },
      });
    });
  });
});
