import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Memulai seeding database...');

  // 1. Buat Role Standar
  const adminRole = await prisma.role.upsert({
    where: { slug: 'super-admin' },
    update: {},
    create: { name: 'Super Admin', slug: 'super-admin' },
  });

  const userRole = await prisma.role.upsert({
    where: { slug: 'user' },
    update: {},
    create: { name: 'User', slug: 'user' },
  });

  // 2. Siapkan Password Default
  const salt = await bcrypt.genSalt(10);
  const defaultPassword = await bcrypt.hash('cahyodev23', salt);

  // 3. Injeksi Akun Admin
  const admin = await prisma.user.upsert({
    where: { email: 'cahyoadmin@gmail.com' },
    update: {},
    create: {
      email: 'cahyoadmin@gmail.com',
      password: defaultPassword,
      roleId: adminRole.id,
    },
  });
  console.log(`✅ Admin account terbuat: ${admin.email}`);

  // 4. Injeksi Akun User Standar
  const normalUser = await prisma.user.upsert({
    where: { email: 'cahyouser@gmail.com' },
    update: {},
    create: {
      email: 'cahyouser@gmail.com',
      password: defaultPassword,
      roleId: userRole.id,
    },
  });
  console.log(`✅ User account terbuat: ${normalUser.email}`);
  
  console.log('🎉 Seeding selesai!');
}

main()
  .catch((e) => {
    console.error('❌ Gagal melakukan seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
