import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class DashboardRepository {
  constructor(private prisma: PrismaService) {}

  async countAllProjects(): Promise<number> {
    return this.prisma.project.count();
  }

  async countProjectsByClientId(clientId: string): Promise<number> {
    return this.prisma.project.count({
      where: { clientId },
    });
  }

  async getProjectsStatusStats() {
    return this.prisma.project.groupBy({
      by: ['status'],
      _count: {
        status: true,
      },
    });
  }

  async getProjectsStatusStatsByClientId(clientId: string) {
    return this.prisma.project.groupBy({
      by: ['status'],
      where: { clientId },
      _count: {
        status: true,
      },
    });
  }
}
