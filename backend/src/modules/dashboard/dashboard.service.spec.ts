import { Test, TestingModule } from '@nestjs/testing';
import { DashboardService } from './dashboard.service';
import { PrismaService } from '../../prisma/prisma.service';
import { Role } from '@prisma/client';

describe('DashboardService', () => {
  let service: DashboardService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    project: {
      count: jest.fn(),
      groupBy: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DashboardService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getStats', () => {
    it('should return admin stats', async () => {
      mockPrismaService.project.count.mockResolvedValue(10);
      mockPrismaService.project.groupBy.mockResolvedValue([
        { status: 'ACTIVE', _count: { status: 5 } },
      ]);

      const result = await service.getStats({ userId: 'admin', role: Role.ADMIN });
      expect(result.role).toBe('ADMIN');
      expect(result.totalProjects).toBe(10);
      expect(mockPrismaService.project.count).toHaveBeenCalled();
      expect(mockPrismaService.project.groupBy).toHaveBeenCalledWith(
        expect.objectContaining({ by: ['status'] })
      );
    });

    it('should return client stats', async () => {
      mockPrismaService.project.count.mockResolvedValue(2);
      mockPrismaService.project.groupBy.mockResolvedValue([
         { status: 'ACTIVE', _count: { status: 2 } },
      ]);

      const result = await service.getStats({ userId: 'client', role: Role.CLIENT });
      expect(result.role).toBe('CLIENT');
      expect(result.totalProjects).toBe(2);
      
      expect(mockPrismaService.project.count).toHaveBeenCalledWith(
          expect.objectContaining({ where: { clientId: 'client' } })
      );
    });
  });
});
