import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // --- 1. Define the Test Admin User ---
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@portal.com';
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'securepassword123';
  const salt = await bcrypt.genSalt();
  const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, salt);

  // Check if an Admin already exists to prevent duplication
  const existingAdmin = await prisma.user.findUnique({
    where: { email: ADMIN_EMAIL },
  });

  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        email: ADMIN_EMAIL,
        name: 'Portal Admin',
        passwordHash: hashedPassword,
        role: 'Admin', // Ensure this matches your Prisma Role enum
        // No clientId needed for Admin
      },
    });
    console.log(`Admin user created: ${ADMIN_EMAIL}`);
  } else {
    console.log(`Admin user already exists: ${ADMIN_EMAIL}`);
  }
 
  // --- 2. Create a Test Client User (Optional, but good for testing Client Dashboard later) ---
  const CLIENT_EMAIL = 'client@portal.com';
  const CLIENT_PASSWORD = 'clientpassword';
  const clientHashedPassword = await bcrypt.hash(CLIENT_PASSWORD, salt);

  const existingClient = await prisma.user.findUnique({
    where: { email: CLIENT_EMAIL },
  });

  if (!existingClient) {
     await prisma.user.create({
      data: {
        email: CLIENT_EMAIL,
        name: 'Test Client Contact',
        passwordHash: clientHashedPassword,
        role: 'Client',
      },
    });
    console.log(`Test Client user created: ${CLIENT_EMAIL}`);
  }


  console.log('Database seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });