import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

export enum UserRole {
    AGENT = 'agent',
    MANAGER = 'manager'
}

export const isUserRole = (value: unknown): value is UserRole =>
    Object.values(UserRole).includes(value as UserRole)

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column({ type: 'text', unique: true })
    email: string

    @Column({ name: 'password_hash', type: 'text', select: false })
    passwordHash: string

    @Column({ type: "enum", enum: UserRole, enumName: "user_role" })
    role: UserRole
}
