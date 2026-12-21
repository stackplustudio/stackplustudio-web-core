import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';
import { HealthModule } from './health/health.module';

const MIN_SECRET_LENGTH = 32;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateConfig,
    }),

    // Default global rate limiter: 100 requests per minute per IP.
    // Auth endpoints override the 'default' throttler with stricter limits.
    ThrottlerModule.forRoot([
      {
        name: 'default',
        ttl: 60_000,
        limit: 100,
      },
    ]),

    AuthModule,
    UsersModule,
    PrismaModule,
    HealthModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}

export function validateConfig(
  config: Record<string, unknown>,
): Record<string, unknown> {
  if (config.NODE_ENV === 'test') {
    return config;
  }

  const required = ['JWT_SECRET', 'JWT_REFRESH_SECRET', 'DATABASE_URL'];
  const missing = required.filter((key) => {
    const val = config[key];
    return typeof val !== 'string' || val.trim().length === 0;
  });

  if (missing.length > 0) {
    throw new Error(
      `[AppModule] Missing required environment variables: ${missing.join(', ')}.\n` +
        'Copy .env.example to .env and set all required values before starting the server.',
    );
  }

  const jwtSecret = String(config.JWT_SECRET);
  const jwtRefreshSecret = String(config.JWT_REFRESH_SECRET);

  if (jwtSecret.length < MIN_SECRET_LENGTH) {
    throw new Error(
      `[AppModule] JWT_SECRET must be at least ${MIN_SECRET_LENGTH} characters long.`,
    );
  }

  if (jwtRefreshSecret.length < MIN_SECRET_LENGTH) {
    throw new Error(
      `[AppModule] JWT_REFRESH_SECRET must be at least ${MIN_SECRET_LENGTH} characters long.`,
    );
  }

  if (jwtSecret === jwtRefreshSecret) {
    throw new Error(
      '[AppModule] JWT_SECRET and JWT_REFRESH_SECRET must be distinct values.',
    );
  }

  if (config.NODE_ENV === 'production') {
    if (
      jwtSecret.includes('REPLACE_WITH') ||
      jwtRefreshSecret.includes('REPLACE_WITH')
    ) {
      throw new Error(
        '[AppModule] Placeholder JWT secrets are not allowed in production.',
      );
    }
  }

  const dbUrl = String(config.DATABASE_URL);
  try {
    const parsed = new URL(dbUrl);
    if (!['postgres:', 'postgresql:'].includes(parsed.protocol)) {
      throw new Error('unsupported protocol');
    }
  } catch {
    // Never log the raw DATABASE_URL value to avoid leaking credentials
    throw new Error(
      '[AppModule] DATABASE_URL is not a valid PostgreSQL connection URL.',
    );
  }

  return config;
}
