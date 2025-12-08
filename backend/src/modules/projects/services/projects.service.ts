
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { CreateProjectDto } from '../dto/create-project.dto';
import { ProjectsRepository } from '../repositories/projects.repository';

@Injectable()
export class ProjectsService {
  constructor(private readonly projectsRepository: ProjectsRepository) {}

  async create(createProjectDto: CreateProjectDto, creatorId: string) {
    return this.projectsRepository.create({
      ...createProjectDto,
      createdById: creatorId,
    });
  }

  async findAll(user: { role: string; userId: string }) {
    if (user.role === 'ADMIN') {
      return this.projectsRepository.findAllForAdmin();
    }
    return this.projectsRepository.findAllByClientId(user.userId);
  }

  async findOne(id: string, user: { role: string; userId: string }) {
    const project = await this.projectsRepository.findOne(id);

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (user.role === 'CLIENT' && project.clientId !== user.userId) {
      throw new ForbiddenException('You do not have access to this project');
    }

    return project;
  }

  async update(id: string, updateProjectDto: any) {
    return this.projectsRepository.update(id, updateProjectDto);
  }

  async remove(id: string) {
    return this.projectsRepository.delete(id);
  }
}