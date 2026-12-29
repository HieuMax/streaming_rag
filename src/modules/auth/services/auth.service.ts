import { Injectable } from "@nestjs/common";
import { PasswordHasher, TokenService } from "@nestjs/authentication";
import { BaseService } from "../../base/base.service.js";
import { Repository } from "typeorm";
import { User } from "../../users/entities/user.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { AuthDto } from "../dto/auth.dto.js";

@Injectable()
export class AuthService extends BaseService<User>{
    constructor(
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
        private readonly passwordHasher: PasswordHasher,
        private readonly tokens: TokenService,
    ) {
        super(usersRepository)
    }

    /** The access token, or null when the email or the password is wrong. */
    async login(auth: AuthDto) {
        // passwordHash is `select: false` on the entity, so ask for it explicitly
        const user = await this.usersRepository.findOne({
            where: { email: auth.email },
            select: { id: true, email: true, role: true, passwordHash: true },
        })

        // Always verify, even with no user: verify() then checks a dummy hash,
        // so an unknown email takes as long as a wrong password
        const valid = await this.passwordHasher.verify(auth.password, user?.passwordHash)
        if (!valid || !user) {
            return null
        }

        return this.tokens.issue(user.id, { method: 'password' })
    }
}
