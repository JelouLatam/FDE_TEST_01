import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { AuthRepository } from '../repositories/auth.repository';

import { JwtService } from '@nestjs/jwt';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

// Mock bcrypt
jest.mock('bcryptjs', () => ({
  hash: jest.fn().mockResolvedValue('hashed_pwd'),
  compare: jest.fn().mockResolvedValue(true),
}));

describe('AuthService', () => {
  let service: AuthService;
  let authRepository: AuthRepository;
  let jwtService: JwtService;

  const mockAuthRepository = {
    findByEmail: jest.fn(),
    create: jest.fn(),
    findClients: jest.fn(),
  };

  const mockJwtService = {
    sign: jest.fn(() => 'mock_token'),
  };

  beforeEach(async () => {
    jest.clearAllMocks(); // Clear mocks before each test
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: AuthRepository, useValue: mockAuthRepository },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    authRepository = module.get<AuthRepository>(AuthRepository);
    jwtService = module.get<JwtService>(JwtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('login', () => {
    it('should return a token for valid credentials', async () => {
      const mockUser = {
        id: '1',
        email: 'test@example.com',
        passwordHash: 'hashed_pwd',
        role: 'CLIENT',
      };
      
      jest.spyOn(authRepository, 'findByEmail').mockResolvedValue(mockUser as any);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await service.login({ email: 'test@example.com', password: 'password123' });
      expect(result).toEqual({ access_token: 'mock_token' });
    });

    it('should throw UnauthorizedException if user not found', async () => {
      jest.spyOn(authRepository, 'findByEmail').mockResolvedValue(null);
      await expect(service.login({ email: 'wrong@email.com', password: 'pwd' })).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should throw UnauthorizedException if password invalid', async () => {
       const mockUser = {
        id: '1',
        email: 'test@example.com',
        passwordHash: 'hashed_pwd',
      };
      jest.spyOn(authRepository, 'findByEmail').mockResolvedValue(mockUser as any);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(service.login({ email: 'test@example.com', password: 'wrong' })).rejects.toThrow(
        UnauthorizedException,
      );
    });
  });

  describe('register', () => {
    it('should create user and return token', async () => {
      jest.spyOn(authRepository, 'findByEmail').mockResolvedValue(null);
      const newUser = { id: '1', email: 'new@example.com', role: 'CLIENT' };
      jest.spyOn(authRepository, 'create').mockResolvedValue(newUser as any);

      const result = await service.register({ email: 'new@example.com', password: '123', name: 'New' });
      expect(result).toEqual({ access_token: 'mock_token' });
    });

    it('should throw ConflictException if email exists', async () => {
      jest.spyOn(authRepository, 'findByEmail').mockResolvedValue({ id: '1' } as any);
      await expect(
        service.register({ email: 'exists@example.com', password: '123', name: 'Exists' }),
      ).rejects.toThrow(ConflictException);
    });
  });
  describe('getClients', () => {
    it('should return list of clients', async () => {
      const mockClients = [{ id: '1', name: 'Client 1', role: 'CLIENT' }];
      jest.spyOn(authRepository, 'findClients').mockResolvedValue(mockClients as any);

      const result = await service.getClients();
      expect(result).toEqual(mockClients);
      expect(authRepository.findClients).toHaveBeenCalled();
    });
  });
});
