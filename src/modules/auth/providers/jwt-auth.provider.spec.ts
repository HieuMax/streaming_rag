import { AuthenticationRegistry } from '@nestjs/authentication';
import { UserRole } from '../../users/entities/user.entity.js';
import { TokenRevocationService } from '../services/token-revocation.service.js';
import { JwtAuth } from './jwt-auth.provider.js';

describe('JwtAuth.validate', () => {
  const now = () => Math.floor(Date.now() / 1000);
  let tokenRevocation: TokenRevocationService;
  let provider: JwtAuth;

  beforeEach(() => {
    vi.useRealTimers();
    tokenRevocation = new TokenRevocationService(60 * 60 * 1000);
    const registry = { registerProvider: vi.fn() } as unknown as AuthenticationRegistry;
    provider = new JwtAuth(tokenRevocation, registry);
  });

  it('builds the user from the claims', () => {
    expect(provider.validate({ sub: 'user-1', role: 'manager', iat: now() })).toEqual({
      id: 'user-1',
      role: UserRole.MANAGER,
    });
  });

  it('rejects a token without sub or with an unknown role', () => {
    expect(provider.validate({ role: 'agent', iat: now() })).toBeNull();
    expect(provider.validate({ sub: 'user-1', role: 'admin', iat: now() })).toBeNull();
    expect(provider.validate({ sub: 'user-1', iat: now() })).toBeNull();
  });

  it('rejects tokens issued up to a revocation, accepts ones issued after', () => {
    vi.useFakeTimers({ now: new Date('2026-12-29T10:00:00Z') });
    const before = now();
    tokenRevocation.revokeAllTokensOfUser('user-1');

    expect(provider.validate({ sub: 'user-1', role: 'agent', iat: before })).toBeNull();
    expect(provider.validate({ sub: 'user-2', role: 'agent', iat: before })).not.toBeNull();

    vi.advanceTimersByTime(1000);
    expect(provider.validate({ sub: 'user-1', role: 'agent', iat: now() })).not.toBeNull();
  });
});
