import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthenticationModule } from '@nestjs/authentication';
import { User } from '../users/entities/user.entity.js';
import { AuthService } from './services/auth.service.js';
import { AuthController } from './controllers/auth.controller.js';
import { JwtAuth } from './providers/jwt-auth.provider.js';
import { env } from '../../env.js';

@Module({
    imports: [
        // Registers a global guard: every route needs a bearer token unless it is @Public()
        AuthenticationModule.forRoot({
            accessToken: { key: env.JWT_SECRET, ttl: env.JWT_TTL },
            // Basic login: access token only, no refresh-token store
            refreshToken: false,
        }),
        TypeOrmModule.forFeature([User]),
    ],
    controllers: [AuthController],
    providers: [AuthService, JwtAuth],
})
export class AuthModule {}
