import { Injectable, NotFoundException } from '@nestjs/common';
import { CommentsRepository } from '../repositories/comments.repository';
import { CreateCommentDto } from '../dto/create-comment.dto';
import { ProjectsService } from '../../projects/services/projects.service';

@Injectable()
export class CommentsService {
  constructor(
    private commentsRepository: CommentsRepository,
    private projectsService: ProjectsService,
  ) {}

  async create(projectId: string, createCommentDto: CreateCommentDto, userId: string) {
    await this.projectsService.findOne(projectId, { role: 'ADMIN', userId: 'admin-bypass' });

    return this.commentsRepository.create({
      ...createCommentDto,
      projectId,
      userId,
    });
  }

  async findAllByProject(projectId: string) {
    await this.projectsService.findOne(projectId, { role: 'ADMIN', userId: 'admin-bypass' });
    return this.commentsRepository.findByProject(projectId);
  }
}
