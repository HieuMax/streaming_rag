import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

export enum UserRole {
    AGENT = 'agents',
    MANAGER = 'manager'
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column({ type: 'text', unique: true })
    email: string

    @Column({ name: 'password_hash', type: 'text', select: false })
    passwordHash: string

    @Column({ type: "enum", enumName: 'user_role' })
    role: UserRole
}
