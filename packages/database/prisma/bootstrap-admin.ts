import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const MIN_PASSWORD_LENGTH = 12;

function validatePasswordStrength(password: string): void {
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new Error(
      `BOOTSTRAP_ADMIN_PASSWORD must be at least ${MIN_PASSWORD_LENGTH} characters long.`,
    );
  }
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  if (!hasLower || !hasUpper || !hasDigit || !hasSymbol) {
    throw new Error(
      'BOOTSTRAP_ADMIN_PASSWORD must include uppercase, lowercase, number, and symbol characters.',
    );
  }
}

async function main() {
  if (process.env.ALLOW_ADMIN_BOOTSTRAP !== 'true') {
    throw new Error(
      'Set ALLOW_ADMIN_BOOTSTRAP=true explicitly to execute one-time admin bootstrap.',
    );
  }

  const email = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.BOOTSTRAP_ADMIN_PASSWORD;
  const name =
    process.env.BOOTSTRAP_ADMIN_NAME?.trim() || 'System Administrator';

  if (!email || !password) {
    throw new Error(
      'BOOTSTRAP_ADMIN_EMAIL and BOOTSTRAP_ADMIN_PASSWORD are required.',
    );
  }

  validatePasswordStrength(password);

  const existingAdminCount = await prisma.user.count({
    where: { role: 'ADMIN' },
  });

  if (existingAdminCount > 0) {
    throw new Error(
      'Bootstrap aborted: at least one ADMIN account already exists. This command is strictly for initial one-time setup.',
    );
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const admin = await prisma.user.create({
    data: {
      email,
      name,
      password: hashedPassword,
      role: 'ADMIN',
      isActive: true,
    },
    select: { id: true, email: true, role: true },
  });

  console.log(
    `One-time admin bootstrap complete: ${admin.email} (${admin.role}). Remove temporary bootstrap env vars now.`,
  );
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : 'Bootstrap failed');
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
