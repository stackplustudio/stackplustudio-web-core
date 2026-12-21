import { UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';
import { PrismaService } from '../../prisma/prisma.service';

describe('JwtStrategy (Unit Tests)', () => {
  let strategy: JwtStrategy;
  let configService: { getOrThrow: jest.Mock };
  let mockPrisma: { user: { findUnique: jest.Mock } };

  beforeEach(() => {
    configService = {
      getOrThrow: jest.fn().mockReturnValue('mock-jwt-secret-for-strategy'),
    };
    mockPrisma = {
      user: { findUnique: jest.fn() },
    };
    strategy = new JwtStrategy(
      configService as unknown as ConfigService,
      mockPrisma as unknown as PrismaService,
    );
  });

  it('should validate active user and return current role from database', async () => {
    mockPrisma.user.findUnique.mockResolvedValue({
      id: 'user-id-123',
      email: 'user@stackplus.studio',
      role: 'ADMIN',
      isActive: true,
    });

    const result = await strategy.validate({
      sub: 'user-id-123',
      email: 'user@stackplus.studio',
      role: 'USER',
    });

    expect(result).toEqual({
      id: 'user-id-123',
      email: 'user@stackplus.studio',
      role: 'ADMIN',
    });
  });

  it('should reject refresh token used as access token', async () => {
    await expect(
      strategy.validate({
        sub: 'user-id-123',
        email: 'user@stackplus.studio',
        role: 'USER',
        type: 'refresh',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('should reject deactivated user accounts', async () => {
    mockPrisma.user.findUnique.mockResolvedValue({
      id: 'user-id-123',
      email: 'user@stackplus.studio',
      role: 'USER',
      isActive: false,
    });

    await expect(
      strategy.validate({
        sub: 'user-id-123',
        email: 'user@stackplus.studio',
        role: 'USER',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
