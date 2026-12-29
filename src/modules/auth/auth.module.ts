import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthenticationModule } from '@nestjs/authentication';
import { User } from '../users/entities/user.entity.js';
import { AuthService } from './services/auth.service.js';
import { TokenRevocationService } from './services/token-revocation.service.js';
import { AuthController } from './controllers/auth.controller.js';
import { JwtAuth } from './providers/jwt-auth.provider.js';
import { env } from '../../env.js';
import { durationToMs } from '../../libs/utils/index.js';

@Module({
    imports: [
        // Registers a global guard: every route needs a bearer token unless it is @Public()
        AuthenticationModule.forRoot({
            accessToken: { key: env.JWT_SECRET, ttl: env.JWT_TTL },
            refreshToken: false,
        }),
        TypeOrmModule.forFeature([User]),
    ],
    controllers: [AuthController],
    providers: [
        AuthService,
        JwtAuth,
        {
            provide: TokenRevocationService,
            // Built by hand: its constructor takes the token lifetime, which DI cannot inject
            useFactory: () => new TokenRevocationService(durationToMs(env.JWT_TTL)),
        },
    ],
    // Call revokeAllTokensOfUser() wherever a user is deleted, locked or changes role
    exports: [TokenRevocationService],
})
export class AuthModule {}
