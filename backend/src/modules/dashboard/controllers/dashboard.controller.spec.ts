import { Test, TestingModule } from '@nestjs/testing';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from '../services/dashboard.service';

describe('DashboardController', () => {
  let controller: DashboardController;
  let dashboardService: DashboardService;

  const mockDashboardService = {
    getStats: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DashboardController],
      providers: [
        { provide: DashboardService, useValue: mockDashboardService },
      ],
    }).compile();

    controller = module.get<DashboardController>(DashboardController);
    dashboardService = module.get<DashboardService>(DashboardService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getDashboard', () => {
    it('should return dashboard stats', async () => {
      const mockStats = { role: 'ADMIN', totalProjects: 10 };
      mockDashboardService.getStats.mockResolvedValue(mockStats);

      const req = { user: { id: '1', role: 'ADMIN' } };
      const result = await controller.getDashboard(req);

      expect(dashboardService.getStats).toHaveBeenCalledWith({ userId: '1', role: 'ADMIN' });
      expect(result).toEqual(mockStats);
    });
  });
});
