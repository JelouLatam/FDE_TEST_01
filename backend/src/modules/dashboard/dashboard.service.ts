import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Role } from '@prisma/client';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getStats(user: { userId: string; role: string }) {
    if (user.role === Role.ADMIN) {
      return this.getAdminStats();
    }
    return this.getClientStats(user.userId);
  }

  private async getAdminStats() {
    const totalProjects = await this.prisma.project.count();
    const projectsByStatus = await this.prisma.project.groupBy({
      by: ['status'],
      _count: {
        status: true,
      },
    });

    return {
      role: 'ADMIN',
      totalProjects,
      projectsByStatus,
    };
  }

  private async getClientStats(userId: string) {
    const totalProjects = await this.prisma.project.count({
      where: { clientId: userId },
    });

    // Provide a simple breakdown for the client too
    const projectsByStatus = await this.prisma.project.groupBy({
      by: ['status'],
      where: { clientId: userId },
      _count: {
        status: true,
      },
    });

    return {
      role: 'CLIENT',
      totalProjects,
      projectsByStatus,
    };
  }
}
