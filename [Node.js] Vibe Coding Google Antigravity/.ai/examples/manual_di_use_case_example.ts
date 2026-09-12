import { z } from 'zod';

// 1. Define Input Validation Schema (Strict Boundary Validation)
export const CreateUserSchema = z.object({
  email: z.string().email('Invalid email address'),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
});

export type CreateUserDTO = z.infer<typeof CreateUserSchema>;

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
}

// 2. Define Dependency Contracts (Interfaces) instead of concrete imports
export interface UserRepository {
  save(user: Omit<User, 'id' | 'createdAt'>): Promise<User>;
  existsByEmail(email: string): Promise<boolean>;
}

export interface EmailService {
  sendWelcomeEmail(email: string, name: string): Promise<void>;
}

export interface SystemLogger {
  info(message: string): void;
  error(message: string, error?: unknown): void;
}

// 3. Golden Standard Factory Function with Dependency Injection
export function createCreateUserUseCase(
  repo: UserRepository,
  emailService: EmailService,
  logger: SystemLogger
) {
  return {
    async execute(input: CreateUserDTO): Promise<User> {
      // Step A: Parse Inputs through runtime Zod Guard
      const validatedData = CreateUserSchema.parse(input);

      logger.info(`Starting user creation process for: ${validatedData.email}`);

      // Step B: Business Logic Checks
      const alreadyExists = await repo.existsByEmail(validatedData.email);
      if (alreadyExists) {
        logger.error(`User creation failed: Email ${validatedData.email} is already registered.`);
        throw new Error('An account with this email already exists.');
      }

      // Step C: Execute Operation on Injected Repository
      const newUser = await repo.save({
        email: validatedData.email,
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
      });

      // Step D: Trigger Side-Effects via Injected Email Service
      try {
        await emailService.sendWelcomeEmail(newUser.email, newUser.firstName);
        logger.info(`Welcome email successfully queued for ${newUser.email}`);
      } catch (err) {
        logger.error('Failed to send welcome email, but user was created successfully.', err);
      }

      return newUser;
    },
  };
}