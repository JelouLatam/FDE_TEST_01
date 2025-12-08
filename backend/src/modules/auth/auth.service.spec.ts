import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../../prisma/prisma.service';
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
  let prismaService: PrismaService;
  let jwtService: JwtService;

  const mockPrismaService = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  const mockJwtService = {
    sign: jest.fn(() => 'mock_token'),
  };

  beforeEach(async () => {
    jest.clearAllMocks(); // Clear mocks before each test
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prismaService = module.get<PrismaService>(PrismaService);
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
      
      jest.spyOn(prismaService.user, 'findUnique').mockResolvedValue(mockUser as any);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await service.login({ email: 'test@example.com', password: 'password123' });
      expect(result).toEqual({ access_token: 'mock_token' });
    });

    it('should throw UnauthorizedException if user not found', async () => {
      jest.spyOn(prismaService.user, 'findUnique').mockResolvedValue(null);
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
      jest.spyOn(prismaService.user, 'findUnique').mockResolvedValue(mockUser as any);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(service.login({ email: 'test@example.com', password: 'wrong' })).rejects.toThrow(
        UnauthorizedException,
      );
    });
  });

  describe('register', () => {
    it('should create user and return token', async () => {
      jest.spyOn(prismaService.user, 'findUnique').mockResolvedValue(null);
      const newUser = { id: '1', email: 'new@example.com', role: 'CLIENT' };
      jest.spyOn(prismaService.user, 'create').mockResolvedValue(newUser as any);

      const result = await service.register({ email: 'new@example.com', password: '123', name: 'New' });
      expect(result).toEqual({ access_token: 'mock_token' });
    });

    it('should throw ConflictException if email exists', async () => {
      jest.spyOn(prismaService.user, 'findUnique').mockResolvedValue({ id: '1' } as any);
      await expect(
        service.register({ email: 'exists@example.com', password: '123', name: 'Exists' }),
      ).rejects.toThrow(ConflictException);
    });
  });
});
