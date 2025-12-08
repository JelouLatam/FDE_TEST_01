import { Test, TestingModule } from '@nestjs/testing';
import { DashboardService } from './dashboard.service';

import { DashboardRepository } from '../repositories/dashboard.repository';
import { Role } from '@prisma/client';

describe('DashboardService', () => {
  let service: DashboardService;
  let dashboardRepository: DashboardRepository;

  const mockDashboardRepository = {
    countAllProjects: jest.fn(),
    countProjectsByClientId: jest.fn(),
    getProjectsStatusStats: jest.fn(),
    getProjectsStatusStatsByClientId: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DashboardService,
        { provide: DashboardRepository, useValue: mockDashboardRepository },
      ],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
    dashboardRepository = module.get<DashboardRepository>(DashboardRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getStats', () => {
    it('should return admin stats', async () => {
      mockDashboardRepository.countAllProjects.mockResolvedValue(10);
      mockDashboardRepository.getProjectsStatusStats.mockResolvedValue([
        { status: 'ACTIVE', _count: { status: 5 } },
      ]);

      const result = await service.getStats({ userId: 'admin', role: Role.ADMIN });
      expect(result.role).toBe('ADMIN');
      expect(result.totalProjects).toBe(10);
      expect(mockDashboardRepository.countAllProjects).toHaveBeenCalled();
      expect(mockDashboardRepository.getProjectsStatusStats).toHaveBeenCalled();
    });

    it('should return client stats', async () => {
      mockDashboardRepository.countProjectsByClientId.mockResolvedValue(2);
      mockDashboardRepository.getProjectsStatusStatsByClientId.mockResolvedValue([
         { status: 'ACTIVE', _count: { status: 2 } },
      ]);

      const result = await service.getStats({ userId: 'client', role: Role.CLIENT });
      expect(result.role).toBe('CLIENT');
      expect(result.totalProjects).toBe(2);
      
      expect(mockDashboardRepository.countProjectsByClientId).toHaveBeenCalledWith('client');
      expect(mockDashboardRepository.getProjectsStatusStatsByClientId).toHaveBeenCalledWith('client');
    });
  });
});
