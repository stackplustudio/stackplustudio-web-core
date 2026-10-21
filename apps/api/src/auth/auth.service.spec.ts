import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';

describe('AuthService (Security Unit Tests)', () => {
  let authService: AuthService;
  let prismaService: any;
  let jwtService: any;
  let configService: any;

  beforeEach(async () => {
    prismaService = {
      user: {
        findUnique: jest.fn(),
      },
    };

    jwtService = {
      sign: jest.fn((payload, options) => {
        if (options?.secret) {
          return `signed-with-${options.secret}`;
        }
        return 'signed-access-token';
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
        { provide: PrismaService, useValue: prismaService },
        { provide: JwtService, useValue: jwtService },
        { provide: ConfigService, useValue: configService },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
  });

  describe('validateUser', () => {
    it('should return user without password when credentials are valid', async () => {
      const hashedPassword = await bcrypt.hash('validPassword123', 10);
      prismaService.user.findUnique.mockResolvedValue({
        id: 'user-1',
        email: 'test@stackplus.studio',
        password: hashedPassword,
        name: 'Test User',
        role: 'USER',
      });

      const result = await authService.validateUser(
        'test@stackplus.studio',
        'validPassword123',
      );

      expect(result).toBeDefined();
      expect(result.id).toBe('user-1');
      expect(result.email).toBe('test@stackplus.studio');
      // Password MUST be stripped from returned user
      expect((result as any).password).toBeUndefined();
    });

    it('should return null when password does not match', async () => {
      const hashedPassword = await bcrypt.hash('validPassword123', 10);
      prismaService.user.findUnique.mockResolvedValue({
        id: 'user-1',
        email: 'test@stackplus.studio',
        password: hashedPassword,
        role: 'USER',
      });

      const result = await authService.validateUser(
        'test@stackplus.studio',
        'wrongPassword',
      );

      expect(result).toBeNull();
    });

    it('should return null when user is not found', async () => {
      prismaService.user.findUnique.mockResolvedValue(null);

      const result = await authService.validateUser(
        'nonexistent@stackplus.studio',
        'somePassword',
      );

      expect(result).toBeNull();
    });
  });

  describe('login (C-2 regression test)', () => {
    it('should use ConfigService to sign refresh token without hardcoded secrets', async () => {
      const mockUser = {
        id: 'user-123',
        email: 'user@stackplus.studio',
        role: 'USER',
      };

      const result = await authService.login(mockUser);

      expect(result.access_token).toBe('signed-access-token');
      expect(result.refreshToken).toBe('signed-with-custom-refresh-secret-123');
      expect(configService.getOrThrow).toHaveBeenCalledWith(
        'JWT_REFRESH_SECRET',
      );
    });
  });
});

