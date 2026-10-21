import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UnauthorizedException } from '@nestjs/common';

describe('AuthController (Unit Tests)', () => {
  let controller: AuthController;
  let authService: any;

  beforeEach(async () => {
    authService = {
      validateUser: jest.fn(),
      login: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authService }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  describe('login', () => {
    it('should set refresh_token cookie and return access_token when credentials are valid', async () => {
      const mockUser = { id: 'u-1', email: 'user@stackplus.studio', role: 'USER' };
      authService.validateUser.mockResolvedValue(mockUser);
      authService.login.mockResolvedValue({
        user: mockUser,
        access_token: 'valid-access-token',
        refreshToken: 'valid-refresh-token',
      });

      const mockRes: any = {
        cookie: jest.fn(),
      };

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
        }),
      );
    });

    it('should throw UnauthorizedException when credentials are invalid', async () => {
      authService.validateUser.mockResolvedValue(null);
      const mockRes: any = { cookie: jest.fn() };

      await expect(
        controller.login(
          { email: 'user@stackplus.studio', password: 'wrongPassword' },
          mockRes,
        ),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});

