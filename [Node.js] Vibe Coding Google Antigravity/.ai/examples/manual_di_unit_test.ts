import { describe, it, expect, beforeEach } from 'vitest';
import { createCreateUserUseCase, UserRepository, EmailService, SystemLogger, User } from './manual_di_use_case_example';

describe('use-case: createUser (Manual Dependency Injection Standard)', () => {
  // In-memory mock databases/trackers for completely decoupled testing
  let inMemoryDb: User[];
  let emailSentTo: string | null;
  let logMessages: string[];

  // Pure Fake implementations satisfying contracts without external libraries
  const fakeRepo: UserRepository = {
    async save(user) {
      const createdUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        ...user,
        createdAt: new Date(),
      };
      inMemoryDb.push(createdUser);
      return createdUser;
    },
    async existsByEmail(email) {
      return inMemoryDb.some((u) => u.email === email);
    },
  };

  const fakeEmailService: EmailService = {
    async sendWelcomeEmail(email) {
      emailSentTo = email;
    },
  };

  const fakeLogger: SystemLogger = {
    info(msg) { logMessages.push(msg); },
    error(msg) { logMessages.push(`ERROR: ${msg}`); },
  };

  beforeEach(() => {
    inMemoryDb = [];
    emailSentTo = null;
    logMessages = [];
  });

  it('should successfully create a new user and trigger a welcome email', async () => {
    const useCase = createCreateUserUseCase(fakeRepo, fakeEmailService, fakeLogger);

    const payload = {
      email: 'alex@example.com',
      firstName: 'Alex',
      lastName: 'Pappas',
    };

    const result = await useCase.execute(payload);

    // Assert Domain Model integrity
    expect(result.id).toBeDefined();
    expect(result.email).toBe(payload.email);
    expect(inMemoryDb).toHaveLength(1);
    expect(inMemoryDb[0].id).toBe(result.id);

    // Assert side effects are called
    expect(emailSentTo).toBe(payload.email);
    expect(logMessages).toContain('Starting user creation process for: alex@example.com');
  });

  it('should throw validation error if email schema is incorrect', async () => {
    const useCase = createCreateUserUseCase(fakeRepo, fakeEmailService, fakeLogger);

    const invalidPayload = {
      email: 'not-an-email',
      firstName: 'Alex',
      lastName: 'Pappas',
    };

    await expect(useCase.execute(invalidPayload)).rejects.toThrow();
    expect(inMemoryDb).toHaveLength(0);
    expect(emailSentTo).toBeNull();
  });
});