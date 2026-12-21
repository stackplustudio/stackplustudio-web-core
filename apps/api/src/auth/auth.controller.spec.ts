import { Test, TestingModule } from '@nestjs/testing';
import { ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request, Response } from 'express';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthUser } from './interfaces/auth-user.interface';

describe('AuthController (Unit Tests)', () => {
  let controller: AuthController;
  let authService: {
    validateUser: jest.Mock;
    login: jest.Mock;
    refresh: jest.Mock;
    logout: jest.Mock;
    getProfile: jest.Mock;
  };
  let configService: { get: jest.Mock };

  beforeEach(async () => {
    authService = {
      validateUser: jest.fn(),
      login: jest.fn(),
      refresh: jest.fn(),
      logout: jest.fn(),
      getProfile: jest.fn(),
    };
    configService = {
      get: jest.fn((key: string) => {
        if (key === 'FRONTEND_URL') return 'http://localhost:3000';
        if (key === 'NODE_ENV') return 'test';
        return undefined;
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: authService },
        { provide: ConfigService, useValue: configService },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  describe('login', () => {
    it('should set httpOnly refresh_token cookie scoped to /auth and return access_token', async () => {
      const mockUser: AuthUser = {
        id: 'u-1',
        email: 'user@stackplus.studio',
        role: 'USER',
      };
      authService.validateUser.mockResolvedValue(mockUser);
      authService.login.mockResolvedValue({
        user: mockUser,
        access_token: 'valid-access-token',
        refreshToken: 'valid-refresh-token',
      });

      const mockRes = { cookie: jest.fn() } as unknown as Response;

      const result = await controller.login(
        { email: 'user@stackplus.studio', password: 'password123' },
        mockRes,
      );

      expect(result.message).toBe('Login berhasil');
      expect(result.access_token).toBe('valid-access-token');
      expect(result.user).toEqual(mockUser);
      expect(mockRes.cookie).toHaveBeenCalledWith(
        'refresh_token',
        'valid-refresh-token',
        expect.objectContaining({
          httpOnly: true,
          sameSite: 'lax',
          path: '/auth',
        }),
      );
    });

    it('should throw UnauthorizedException when credentials are invalid', async () => {
      authService.validateUser.mockResolvedValue(null);
      const mockRes = { cookie: jest.fn() } as unknown as Response;

      await expect(
        controller.login(
          { email: 'user@stackplus.studio', password: 'wrongPassword' },
          mockRes,
        ),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('refresh', () => {
    it('should reject cross-origin CSRF refresh attempts', async () => {
      const mockReq = {
        headers: { origin: 'https://evil.example.com' },
        cookies: { refresh_token: 'tok' },
      } as unknown as Request;
      const mockRes = { cookie: jest.fn() } as unknown as Response;

      await expect(controller.refresh(mockReq, mockRes)).rejects.toThrow(
        ForbiddenException,
      );
    });

    it('should rotate cookie and return new access token for valid origin', async () => {
      const mockUser: AuthUser = {
        id: 'u-1',
        email: 'user@stackplus.studio',
        role: 'USER',
      };
      authService.refresh.mockResolvedValue({
        user: mockUser,
        access_token: 'new-access',
        refreshToken: 'new-refresh',
      });
      const mockReq = {
        headers: { origin: 'http://localhost:3000' },
        cookies: { refresh_token: 'old-refresh' },
      } as unknown as Request;
      const mockRes = { cookie: jest.fn() } as unknown as Response;

      const result = await controller.refresh(mockReq, mockRes);

      expect(result.access_token).toBe('new-access');
      expect(mockRes.cookie).toHaveBeenCalledWith(
        'refresh_token',
        'new-refresh',
        expect.objectContaining({ httpOnly: true, path: '/auth' }),
      );
    });
  });

  describe('logout', () => {
    it('should revoke session and clear refresh_token cookie', async () => {
      authService.logout.mockResolvedValue(undefined);
      const mockReq = {
        headers: { origin: 'http://localhost:3000' },
        cookies: { refresh_token: 'old-refresh' },
      } as unknown as Request;
      const mockRes = { clearCookie: jest.fn() } as unknown as Response;

      const result = await controller.logout(mockReq, mockRes);

      expect(result.message).toBe('Logout berhasil');
      expect(authService.logout).toHaveBeenCalledWith('old-refresh');
      expect(mockRes.clearCookie).toHaveBeenCalledWith(
        'refresh_token',
        expect.objectContaining({ httpOnly: true, path: '/auth' }),
      );
    });
  });
});
