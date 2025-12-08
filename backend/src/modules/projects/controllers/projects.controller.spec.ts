import { Test, TestingModule } from '@nestjs/testing';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from '../services/projects.service';

describe('ProjectsController', () => {
  let controller: ProjectsController;
  let projectsService: ProjectsService;

  const mockProjectsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProjectsController],
      providers: [
        { provide: ProjectsService, useValue: mockProjectsService },
      ],
    }).compile();

    controller = module.get<ProjectsController>(ProjectsController);
    projectsService = module.get<ProjectsService>(ProjectsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a project', async () => {
      const dto = { name: 'Test', description: 'desc', clientId: 'c1' };
      const req = { user: { id: 'u1' } };
      mockProjectsService.create.mockResolvedValue({ id: 'p1', ...dto });

      const result = await controller.create(dto, req);
      expect(projectsService.create).toHaveBeenCalledWith(dto, 'u1');
      expect(result).toEqual({ id: 'p1', ...dto });
    });
  });

  describe('findAll', () => {
    it('should return projects', async () => {
      const req = { user: { id: 'u1', role: 'CLIENT' } };
      const expectedResult = { data: [], meta: { total: 0, page: 1, last_page: 0 } };
      mockProjectsService.findAll.mockResolvedValue(expectedResult);

      await controller.findAll(req, 1, 10);
      expect(projectsService.findAll).toHaveBeenCalledWith({ id: 'u1', role: 'CLIENT', userId: 'u1' }, 1, 10);
    });
  });

  describe('findOne', () => {
    it('should return a project', async () => {
      const req = { user: { id: 'u1', role: 'CLIENT' } };
      mockProjectsService.findOne.mockResolvedValue({ id: 'p1' });

      await controller.findOne('p1', req);
      expect(projectsService.findOne).toHaveBeenCalledWith('p1', { id: 'u1', role: 'CLIENT', userId: 'u1' });
    });
  });

  describe('update', () => {
    it('should update a project', async () => {
      const dto = { name: 'Updated' };
      mockProjectsService.update.mockResolvedValue({ id: 'p1', ...dto });

      await controller.update('p1', dto);
      expect(projectsService.update).toHaveBeenCalledWith('p1', dto);
    });
  });

  describe('remove', () => {
    it('should remove a project', async () => {
      mockProjectsService.remove.mockResolvedValue({ id: 'p1' });

      await controller.remove('p1');
      expect(projectsService.remove).toHaveBeenCalledWith('p1');
    });
  });
});
