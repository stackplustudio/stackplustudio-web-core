import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    PassportModule,
    JwtModule.register({
      // Dalam production, secret ini HARUS dari .env
      secret: process.env.JWT_SECRET || 'super-secret-key-cahyodev', 
      signOptions: { expiresIn: '15m' }, // Access Token umur pendek (15 menit)
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}