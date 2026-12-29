import { DeepPartial, FindManyOptions, FindOptionsWhere, Repository } from "typeorm";
import { IBaseService } from "./interfaces/base-service.interface.js";
import { IBase } from "./interfaces/base.interface.js";
import { Injectable } from "@nestjs/common";

@Injectable()
export abstract class BaseService <T extends IBase> implements IBaseService<T> {
    constructor(private readonly repo: Repository<T>) {}
    async findAll(options?: FindManyOptions<T>): Promise<T[]> {
        return this.repo.find(options);
    }
    async findById(id: string): Promise<T | null> {
        return await this.repo.findOneBy({ id } as FindOptionsWhere<T>)
    }
    
    create(data: DeepPartial<T>): Promise<T> {
        return this.repo.save(this.repo.create(data));
    }

    async update(id: string, data: DeepPartial<T>): Promise<T | null> {
        const preloadedEntity = await this.repo.preload({
            id,
            ...data,
        } as DeepPartial<T>);

        if (!preloadedEntity) {
            return null
        }

        return this.repo.save(preloadedEntity);
    }

    async remove(id: string): Promise<boolean> {
        const entity = await this.findById(id);
        if (!entity) {
            return false
        }
        await this.repo.remove(entity);
        return true
    }
}