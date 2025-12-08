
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

  async findAll(user: { role: string; userId: string }, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const take = limit;
    
    let result;

    if (user.role === 'ADMIN') {
      result = await this.projectsRepository.findAllForAdmin({ skip, take });
    } else {
      result = await this.projectsRepository.findAllByClientId(user.userId, { skip, take });
    }

    return {
      data: result.projects,
      meta: {
        total: result.total,
        page,
        last_page: Math.ceil(result.total / limit),
      },
    };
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