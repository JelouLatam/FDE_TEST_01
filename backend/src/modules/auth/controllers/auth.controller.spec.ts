import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from '../services/auth.service';
import { Response } from 'express';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  const mockAuthService = {
    register: jest.fn(),
    login: jest.fn(),
    getClients: jest.fn(),
  };

  const mockResponse = {
    cookie: jest.fn(),
    clearCookie: jest.fn(),
  } as unknown as Response;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('register', () => {
    it('should register a user and set cookie', async () => {
      mockAuthService.register.mockResolvedValue({ access_token: 'token' });

      const result = await controller.register(
        { email: 'test@test.com', password: 'pwd', name: 'Test' },
        mockResponse,
      );

      expect(authService.register).toHaveBeenCalledWith({
        email: 'test@test.com',
        password: 'pwd',
        name: 'Test',
      });
      expect(mockResponse.cookie).toHaveBeenCalledWith('access_token', 'token', expect.any(Object));
      expect(result).toEqual({ message: 'Registered successfully' });
    });
  });

  describe('login', () => {
    it('should login user and set cookie', async () => {
      mockAuthService.login.mockResolvedValue({ access_token: 'token' });

      const result = await controller.login(
        { email: 'test@test.com', password: 'pwd' },
        mockResponse,
      );

      expect(authService.login).toHaveBeenCalledWith({
        email: 'test@test.com',
        password: 'pwd',
      });
      expect(mockResponse.cookie).toHaveBeenCalledWith('access_token', 'token', expect.any(Object));
      expect(result).toEqual({ message: 'Logged in successfully' });
    });
  });

  describe('logout', () => {
    it('should clear cookie', () => {
      const result = controller.logout(mockResponse);
      expect(mockResponse.clearCookie).toHaveBeenCalledWith('access_token');
      expect(result).toEqual({ message: 'Logged out successfully' });
    });
  });

  describe('getProfile', () => {
    it('should return user from request', () => {
      const req = { user: { id: '1', email: 'test@test.com' } };
      const result = controller.getProfile(req);
      expect(result).toEqual(req.user);
    });
  });
  describe('getClients', () => {
    it('should return clients list', async () => {
        const mockClients = [{ id: '1', name: 'Client 1' }];
        mockAuthService.getClients.mockResolvedValue(mockClients);
        
        const result = await controller.getClients();
        expect(authService.getClients).toHaveBeenCalled();
        expect(result).toEqual(mockClients);
    });
  });
});
