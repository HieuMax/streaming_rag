import { Injectable } from "@nestjs/common";
import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from "@nestjs/authentication";
import { isUserRole } from "../../users/entities/user.entity.js";
import type { AuthUser } from "../interfaces/auth-user.interface.js";
import { TokenRevocationService } from "../services/token-revocation.service.js";

declare module '@nestjs/authentication' {
    interface AuthenticationTypes {
        user: AuthUser;
        refreshTokens: false;
    }
}

@Injectable()
export class JwtAuth extends JwtBearerProvider<AuthUser> {
    constructor(
        private readonly tokenRevocation: TokenRevocationService,
        registry: AuthenticationRegistry,
    ) {
        super()
        registry.registerProvider(this)
    }

    validate({ sub, role, iat }: JwtClaims): AuthUser | null {
        if (!sub || !isUserRole(role)) {
            return null
        }
        if (this.tokenRevocation.isTokenRevoked(sub, iat)) {
            return null
        }
        return { id: sub, role }
    }
}
