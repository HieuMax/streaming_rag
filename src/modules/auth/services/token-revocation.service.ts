import { Injectable } from "@nestjs/common";
import { nowInSeconds } from "../../../libs/utils/index.js";

@Injectable()
export class TokenRevocationService {
    /** TODO: Replace when init Redis */
    private readonly revokedAtByUserId = new Map<string, number>()

    /** @param accessTokenLifetimeMs JWT_TTL in ms: how long a revocation record must be kept */
    constructor(private readonly accessTokenLifetimeMs: number) {}

    /** Rejects every token this user holds right now. Call it when a user is deleted, locked or changes role. */
    revokeAllTokensOfUser(userId: string): void {
        this.removeExpiredRecords()
        this.revokedAtByUserId.set(userId, nowInSeconds())
    }

    /** True when the token was issued at or before its user's revocation. */
    isTokenRevoked(userId: string, tokenIssuedAt: number | undefined): boolean {
        const revokedAt = this.revokedAtByUserId.get(userId)
        if (revokedAt === undefined) {
            return false
        }
        // No `iat` in the token: we can't tell whether it predates the revocation, so reject it
        if (tokenIssuedAt === undefined) {
            return true
        }
        return tokenIssuedAt <= revokedAt
    }

    /** Drops records whose tokens have all expired by now. */
    private removeExpiredRecords(): void {
        const accessTokenLifetimeSeconds = this.accessTokenLifetimeMs / 1000
        // Tokens issued before this moment have expired already
        const oldestValidIssuedAt = nowInSeconds() - accessTokenLifetimeSeconds

        for (const [userId, revokedAt] of this.revokedAtByUserId) {
            if (revokedAt < oldestValidIssuedAt) {
                this.revokedAtByUserId.delete(userId)
            }
        }
    }
}
