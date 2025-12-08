import { Test, TestingModule } from '@nestjs/testing';
import { CommentsController } from './comments.controller';
import { CommentsService } from '../services/comments.service';

describe('CommentsController', () => {
  let controller: CommentsController;
  let commentsService: CommentsService;

  const mockCommentsService = {
    create: jest.fn(),
    findAllByProject: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommentsController],
      providers: [
        { provide: CommentsService, useValue: mockCommentsService },
      ],
    }).compile();

    controller = module.get<CommentsController>(CommentsController);
    commentsService = module.get<CommentsService>(CommentsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a comment', async () => {
      const dto = { content: 'Test' };
      const req = { user: { id: 'u1' } };
      mockCommentsService.create.mockResolvedValue({ id: 'c1', ...dto });

      const result = await controller.create('p1', dto, req);
      expect(commentsService.create).toHaveBeenCalledWith('p1', dto, 'u1');
      expect(result).toEqual({ id: 'c1', ...dto });
    });
  });

  describe('findAll', () => {
    it('should return comments for project', async () => {
      mockCommentsService.findAllByProject.mockResolvedValue([]);

      await controller.findAll('p1');
      expect(commentsService.findAllByProject).toHaveBeenCalledWith('p1');
    });
  });
});
