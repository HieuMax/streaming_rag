import { UserRole } from "../../users/entities/user.entity.js";

export interface AuthUser {
    id: string
    role: UserRole
}
