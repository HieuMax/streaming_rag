import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../entities/user.entity.js";
import { BaseService } from "../../base/base.service.js";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UserService extends BaseService<User> {
    constructor(
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
    ) {
        super(usersRepository)
    }

    getMeById(id: string): Promise<User|null> {
        return this.findById(id)
    }

    async getMeByEmail(email: string): Promise<User|null> {
        return await this.usersRepository.findOne({
            where: {email},
            select: {id: true, email: true, passwordHash: false}
        })
    }
}