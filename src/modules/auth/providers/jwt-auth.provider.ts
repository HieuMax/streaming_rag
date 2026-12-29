import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from "@nestjs/authentication";
import { Repository } from "typeorm";
import { User } from "../../users/entities/user.entity.js";

declare module '@nestjs/authentication' {
    interface AuthenticationTypes {
        user: User;
        refreshTokens: false;
    }
}

/** Reads `Authorization: Bearer <token>` and loads the user on every request. */
@Injectable()
export class JwtAuth extends JwtBearerProvider<User> {
    constructor(
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
        registry: AuthenticationRegistry,
    ) {
        super()
        registry.registerProvider(this)
    }

    validate({ sub }: JwtClaims) {
        return sub ? this.usersRepository.findOneBy({ id: sub }) : null
    }
}
