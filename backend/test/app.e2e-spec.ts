import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';
import cookieParser from 'cookie-parser';

describe('AppController (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let authCookie: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    
    // Exact same config as main.ts
    app.use(cookieParser());
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    
    await app.init();

    // Clean DB
    prisma = app.get(PrismaService);
    
    // Order matters due to foreign keys
    try {
        await prisma.comment.deleteMany();
        await prisma.project.deleteMany();
        await prisma.user.deleteMany();
    } catch (e) {
        console.warn('DB cleanup failed', e);
    }
  });

  afterAll(async () => {
    await app.close();
  });

  // 1. REGISTRO
  it('/auth/register (POST) - Should register a new user and return cookie', async () => {
     const response = await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: 'test@e2e.com',
        password: 'password123',
        name: 'E2E User',
        role: 'ADMIN',
      })
      .expect(201);
      
     expect(response.body).toEqual({ message: 'Registered successfully' });
     
     // Check if cookie is set
     const cookies = response.get('Set-Cookie');
     expect(cookies).toBeDefined();
     expect(cookies.some(c => c.startsWith('access_token='))).toBe(true);
  });

  // 2. LOGIN
  it('/auth/login (POST) - Should login and set cookie', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'test@e2e.com',
        password: 'password123',
      })
      .expect(201);

    expect(res.body).toEqual({ message: 'Logged in successfully' });
    
    // Capture Cookie
    const cookies = res.get('Set-Cookie');
    authCookie = cookies.find(c => c.startsWith('access_token='));
    expect(authCookie).toBeDefined();
  });

  it('Helper: Register a CLIENT user to assign projects to', async () => {
      const res = await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: 'client@e2e.com',
        password: 'password123',
        name: 'E2E Client',
        role: 'CLIENT',
      })
      .expect(201);
  });

  // 3. CREAR PROYECTO (Protegido con Cookie)
  it('/projects (POST) - Should create project using Cookie', async () => {
    // First get the Client ID
    const clientUser = await prisma.user.findUnique({ where: { email: 'client@e2e.com' } });
    
    const res = await request(app.getHttpServer())
      .post('/projects')
      .set('Cookie', [authCookie]) // Admin Cookie
      .send({
        name: 'Super E2E Project',
        description: 'Testing integration',
        clientId: clientUser.id, 
      })
      .expect(201);
      
    expect(res.body.name).toEqual('Super E2E Project');
    expect(res.body.clientId).toEqual(clientUser.id);
  });
});

