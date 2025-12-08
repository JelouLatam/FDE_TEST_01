import { Test, TestingModule } from '@nestjs/testing';
import { ProjectsService } from './projects.service';
import { PrismaService } from '../../../prisma/prisma.service';
import { ProjectsRepository } from '../repositories/projects.repository';
import { NotFoundException } from '@nestjs/common';

describe('ProjectsService', () => {
  let service: ProjectsService;
  let repository: ProjectsRepository;

  const mockRepository = {
    create: jest.fn(),
    findAllForAdmin: jest.fn(),
    findAllByClientId: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  const mockPrismaService = {}; 

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProjectsService,
        { provide: ProjectsRepository, useValue: mockRepository },
         { provide: PrismaService, useValue: mockPrismaService }, 
      ],
    }).compile();

    service = module.get<ProjectsService>(ProjectsService);
    repository = module.get<ProjectsRepository>(ProjectsRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a project', async () => {
      const dto = { name: 'New Project', description: 'Desc', clientId: 'client-id' };
      const userId = 'admin-id';
      const expectedProject = { id: '1', ...dto, createdById: userId };

      mockRepository.create.mockResolvedValue(expectedProject);

      const result = await service.create(dto, userId);
      expect(result).toEqual(expectedProject);
      expect(mockRepository.create).toHaveBeenCalledWith({
        ...dto,
        createdById: userId,
      });
    });
  });

  describe('findAll', () => {
    it('should return paginated projects for ADMIN', async () => {
      const projects = [{ id: '1', name: 'P1' }];
      mockRepository.findAllForAdmin.mockResolvedValue({ projects, total: 1 });

      const result = await service.findAll({ role: 'ADMIN', userId: 'admin' }, 1, 10);
      expect(result).toEqual({
        data: projects,
        meta: { total: 1, page: 1, last_page: 1 }
      });
      expect(mockRepository.findAllForAdmin).toHaveBeenCalledWith({ skip: 0, take: 10 });
    });

    it('should return paginated assigned projects for CLIENT', async () => {
        const projects = [{ id: '1', name: 'P1' }];
        mockRepository.findAllByClientId.mockResolvedValue({ projects, total: 1 });
  
        const result = await service.findAll({ role: 'CLIENT', userId: 'client-1' }, 1, 10);
        expect(result).toEqual({
          data: projects,
          meta: { total: 1, page: 1, last_page: 1 }
        });
        expect(mockRepository.findAllByClientId).toHaveBeenCalledWith('client-1', { skip: 0, take: 10 });
      });
  });

  describe('findOne', () => {
      it('should return a project if found', async () => {
          const project = { id: '1', name: 'P1', clientId: 'c1' };
          mockRepository.findOne.mockResolvedValue(project);

          const result = await service.findOne('1', { role: 'ADMIN', userId: 'a1' });
          expect(result).toEqual(project);
      });

      it('should throw NotFoundException if not found', async () => {
        mockRepository.findOne.mockResolvedValue(null);
        await expect(service.findOne('999', { role: 'ADMIN', userId: 'a1' })).rejects.toThrow(NotFoundException);
      });
  });

  describe('update', () => {
      it('should update a project', async () => {
          const updateDto = { name: 'Updated' };
          const updatedProject = { id: '1', name: 'Updated' };
          mockRepository.update.mockResolvedValue(updatedProject);

          const result = await service.update('1', updateDto);
          expect(result).toEqual(updatedProject);
      });
  });

  describe('remove', () => {
      it('should delete a project', async () => {
          const deletedProject = { id: '1', name: 'Deleted' };
          mockRepository.delete.mockResolvedValue(deletedProject);

          const result = await service.remove('1');
          expect(result).toEqual(deletedProject);
      });
  });
});
