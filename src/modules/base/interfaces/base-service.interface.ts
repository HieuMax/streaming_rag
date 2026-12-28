import { DeepPartial, FindManyOptions } from "typeorm";

export interface IBaseService<T> {
    findAll(options?: FindManyOptions<T>): Promise<T[]>;
    findById(id: string): Promise<T | null>;
    create(data: DeepPartial<T>): Promise<T> 
    update(id: string, data: DeepPartial<T>): Promise<T | null>;
    remove(id: string): Promise<boolean>;
}