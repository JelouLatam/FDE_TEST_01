import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service'; 
import { CreateProjectDto } from '../dto/create-project.dto';
import { Project } from '@prisma/client';

@Injectable()
export class ProjectsRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateProjectDto & { createdById: string }): Promise<Project> {
    return this.prisma.project.create({
      data: {
        ...data,
        status: 'ACTIVE', 
      },
    });
  }

  async findAllForAdmin(): Promise<Project[]> {
    return this.prisma.project.findMany({
      include: {
        client: {
          select: { name: true, email: true },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async findAllByClientId(clientId: string): Promise<Project[]> {
    return this.prisma.project.findMany({
      where: { clientId },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async findOne(id: string): Promise<Project | null> {
    return this.prisma.project.findUnique({
      where: { id },
      include: {
        comments: {
          include: { user: { select: { name: true } } }, 
          orderBy: { createdAt: 'desc' }
        }, 
      },
    });
  }

  async update(id: string, data: any): Promise<Project> {
    return this.prisma.project.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<Project> {
    return this.prisma.project.delete({
      where: { id },
    });
  }
}