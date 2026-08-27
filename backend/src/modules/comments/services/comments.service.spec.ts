import { Test, TestingModule } from '@nestjs/testing';
import { CommentsService } from './comments.service';
import { CommentsRepository } from '../repositories/comments.repository';
import { ProjectsService } from '../../projects/services/projects.service';
import { NotFoundException } from '@nestjs/common';

describe('CommentsService', () => {
  let service: CommentsService;
  let repository: CommentsRepository;
  let projectsService: ProjectsService;

  const mockRepository = {
    create: jest.fn(),
    findByProject: jest.fn(),
  };

  const mockProjectsService = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CommentsService,
        { provide: CommentsRepository, useValue: mockRepository },
        { provide: ProjectsService, useValue: mockProjectsService },
      ],
    }).compile();

    service = module.get<CommentsService>(CommentsService);
    repository = module.get<CommentsRepository>(CommentsRepository);
    projectsService = module.get<ProjectsService>(ProjectsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a comment if project exists', async () => {
      const dto = { content: 'Nice project' };
      const projectId = 'p1';
      const userId = 'u1';
      const expectedComment = { id: 'c1', ...dto, projectId, userId };

      mockProjectsService.findOne.mockResolvedValue({ id: projectId });
      mockRepository.create.mockResolvedValue(expectedComment);

      const result = await service.create(projectId, dto, userId);
      expect(result).toEqual(expectedComment);
      expect(mockProjectsService.findOne).toHaveBeenCalledWith(projectId, expect.anything());
      expect(mockRepository.create).toHaveBeenCalledWith({
        ...dto,
        projectId,
        userId,
      });
    });

    it('should throw if project not found (propagated from ProjectsService)', async () => {
      mockProjectsService.findOne.mockRejectedValue(new NotFoundException());
      await expect(service.create('p1', { content: '' }, 'u1')).rejects.toThrow(NotFoundException);
    });
  });

  describe('findAllByProject', () => {
    it('should return comments for a project', async () => {
        const projectId = 'p1';
        const comments = [{ id: 'c1', content: 'test' }];

        mockProjectsService.findOne.mockResolvedValue({ id: projectId });
        mockRepository.findByProject.mockResolvedValue(comments);

        const result = await service.findAllByProject(projectId);
        expect(result).toEqual(comments);
        expect(mockRepository.findByProject).toHaveBeenCalledWith(projectId);
    });
  });
});
