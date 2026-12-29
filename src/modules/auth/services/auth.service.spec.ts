import { PasswordHasher, TokenService } from '@nestjs/authentication';
import { Repository } from 'typeorm';
import { User, UserRole } from '../../users/entities/user.entity.js';
import { AuthService } from './auth.service.js';

describe('AuthService.login', () => {
  // Low cost so the test doesn't spend ~0.3 s per hash
  const passwordHasher = new PasswordHasher({ logN: 10 });
  const tokens = { issue: vi.fn() };
  const findOne = vi.fn();
  let service: AuthService;
  let user: User;

  beforeEach(async () => {
    vi.clearAllMocks();
    user = {
      id: 'user-1',
      email: 'agent@example.com',
      role: UserRole.AGENT,
      passwordHash: await passwordHasher.hash('correct-password'),
    };
    tokens.issue.mockResolvedValue({ accessToken: 'token', expiresIn: 3600 });
    service = new AuthService(
      { findOne } as unknown as Repository<User>,
      passwordHasher,
      tokens as unknown as TokenService,
    );
  });

  it('issues a token for the right email and password', async () => {
    findOne.mockResolvedValue(user);

    await expect(
      service.login({ email: user.email, password: 'correct-password' }),
    ).resolves.toEqual({ accessToken: 'token', expiresIn: 3600 });
    expect(findOne).toHaveBeenCalledWith(
      expect.objectContaining({ where: { email: user.email } }),
    );
    expect(tokens.issue).toHaveBeenCalledWith('user-1', {
      method: 'password',
      claims: { role: UserRole.AGENT },
    });
  });

  it('returns null for a wrong password', async () => {
    findOne.mockResolvedValue(user);

    await expect(
      service.login({ email: user.email, password: 'wrong-password' }),
    ).resolves.toBeNull();
    expect(tokens.issue).not.toHaveBeenCalled();
  });

  it('returns null for an unknown email, still checking a hash', async () => {
    findOne.mockResolvedValue(null);
    const verify = vi.spyOn(passwordHasher, 'verify');

    await expect(
      service.login({ email: 'nobody@example.com', password: 'whatever' }),
    ).resolves.toBeNull();
    expect(verify).toHaveBeenCalledWith('whatever', undefined);
    expect(tokens.issue).not.toHaveBeenCalled();
  });
});
