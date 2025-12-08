import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { Comment } from '@prisma/client';

@Injectable()
export class CommentsRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: { content: string; projectId: string; userId: string }): Promise<Comment> {
    return this.prisma.comment.create({
      data,
    });
  }

  async findByProject(projectId: string): Promise<Comment[]> {
    return this.prisma.comment.findMany({
      where: { projectId },
      include: {
        user: {
          select: { name: true, role: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
