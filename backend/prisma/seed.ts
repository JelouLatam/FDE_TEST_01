// backend/prisma/seed.ts
import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seeding...');

  await prisma.comment.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@consulting.com',
      name: 'Admin User',
      passwordHash: adminPassword,
      role: Role.ADMIN,
    },
  });

  const clientPassword = await bcrypt.hash('client123', 10);
  const client = await prisma.user.create({
    data: {
      id: '123e4567-e89b-12d3-a456-426614174000', // Matches DTO example
      email: 'client@company.com',
      name: 'Client User',
      passwordHash: clientPassword,
      role: Role.CLIENT,
    },
  });

  await prisma.project.create({
    data: {
      name: 'Website Redesign',
      description: 'Full overhaul of the corporate website.',
      clientId: client.id,
      createdById: admin.id,
      status: 'ACTIVE',
    },
  });

  console.log('✅ Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });