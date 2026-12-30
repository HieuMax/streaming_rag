import { Injectable } from "@nestjs/common";
import { AccessTokenResult, PasswordHasher, TokenService } from "@nestjs/authentication";
import { BaseService } from "../../base/base.service.js";
import { Repository } from "typeorm";
import { User, UserRole } from "../../users/entities/user.entity.js";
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

    async login(auth: AuthDto): Promise<AccessTokenResult | null> {
        const user = await this.usersRepository.findOne({
            where: { email: auth.email },
            select: { id: true, email: true, role: true, passwordHash: true },
        })

        // Security: Keep the response time the same whether the user is found or not found
        const valid = await this.passwordHasher.verify(auth.password, user?.passwordHash)
        if (!valid || !user) {
            return null
        }

        return this.tokens.issue(user.id, { method: 'password', claims: { role: user.role } })
    }

    // Add verify email later
    async register(auth: AuthDto): Promise<User|null> {
        const existedEmail = await this.usersRepository.findOne({
            where: { email: auth.email },
            select: { id: true, email: true }
        })
        if (existedEmail) {
            return null
        }
        const hash = await this.passwordHasher.hash(auth.password)
        const user = new User()
        user.email = auth.email
        user.passwordHash = hash
        user.role = UserRole.AGENT
        return this.create(user)
    }
}
