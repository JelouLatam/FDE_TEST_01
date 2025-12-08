import { Injectable } from '@nestjs/common';

import { DashboardRepository } from '../repositories/dashboard.repository';
import { Role } from '@prisma/client';

@Injectable()
export class DashboardService {
  constructor(private dashboardRepository: DashboardRepository) {}

  async getStats(user: { userId: string; role: string }) {
    if (user.role === Role.ADMIN) {
      return this.getAdminStats();
    }
    return this.getClientStats(user.userId);
  }

  private async getAdminStats() {
    const totalProjects = await this.dashboardRepository.countAllProjects();
    const projectsByStatus = await this.dashboardRepository.getProjectsStatusStats();

    return {
      role: 'ADMIN',
      totalProjects,
      projectsByStatus,
    };
  }

  private async getClientStats(userId: string) {
    const totalProjects = await this.dashboardRepository.countProjectsByClientId(userId);

    // Provide a simple breakdown for the client too
    const projectsByStatus = await this.dashboardRepository.getProjectsStatusStatsByClientId(userId);

    return {
      role: 'CLIENT',
      totalProjects,
      projectsByStatus,
    };
  }
}
