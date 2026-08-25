import { User, Role } from './types';
import { INITIAL_USERS } from './store';

export const SEED_CREDENTIALS: Record<string, { password: string; user: User }> = {
  'admin@pep.edu': { password: 'admin123', user: INITIAL_USERS[0] },
  'teacher@pep.edu': { password: 'teacher123', user: INITIAL_USERS[1] },
  'parent@pep.edu': { password: 'parent123', user: INITIAL_USERS[2] },
  'guest@pep.edu': {
    password: 'guest123',
    user: {
      id: 'u-guest-001',
      name: 'Guest Visitor',
      email: 'guest@pep.edu',
      role: 'PARENT',
      active: true,
      childId: 'st-101',
      childName: 'Aarav Sharma',
    },
  },
};

export const REGISTERED_CREDENTIALS: Record<string, { password: string; user: User }> = {};

/**
 * Validates credentials and returns JWT token string
 */
export function authenticateUser(email: string, pass: string): { success: boolean; token?: string; user?: User; error?: string } {
  const normalizedEmail = email.toLowerCase().trim();
  const match = SEED_CREDENTIALS[normalizedEmail] || REGISTERED_CREDENTIALS[normalizedEmail];

  if (!match || match.password !== pass) {
    return { success: false, error: 'Invalid email address or password.' };
  }

  const payload = {
    sub: match.user.id,
    email: match.user.email,
    role: match.user.role,
    name: match.user.name,
    iat: Date.now(),
  };

  // Base64 JSON token payload
  const token = `pep_jwt_${btoa(JSON.stringify(payload))}`;
  return { success: true, token, user: match.user };
}

/**
 * Registers a new user and returns JWT token + User object
 */
export function registerUser(
  name: string,
  email: string,
  pass: string,
  role: Role,
  phone?: string,
  className?: string
): { success: boolean; token?: string; user?: User; error?: string } {
  const normalizedEmail = email.toLowerCase().trim();

  if (SEED_CREDENTIALS[normalizedEmail] || REGISTERED_CREDENTIALS[normalizedEmail]) {
    return { success: false, error: 'An account with this email address already exists.' };
  }

  const newUserId = `u-reg-${Date.now()}`;
  const newUser: User = {
    id: newUserId,
    name,
    email: normalizedEmail,
    role,
    phone,
    active: true,
    ...(role === 'PARENT' ? { childId: 'st-101', childName: 'Aarav Sharma' } : {}),
    ...(role === 'TEACHER' ? { assignedClassIds: ['class-10a', 'class-10b'] } : {}),
    ...(role === 'ADMIN' ? { assignedClassIds: ['class-10a', 'class-10b', 'class-11a'] } : {}),
  };

  REGISTERED_CREDENTIALS[normalizedEmail] = {
    password: pass,
    user: newUser,
  };

  const payload = {
    sub: newUser.id,
    email: newUser.email,
    role: newUser.role,
    name: newUser.name,
    iat: Date.now(),
  };

  const token = `pep_jwt_${btoa(JSON.stringify(payload))}`;
  return { success: true, token, user: newUser };
}

/**
 * Decodes JWT token payload
 */
export function parseToken(token: string): { role: Role; email: string; name: string } | null {
  try {
    if (!token.startsWith('pep_jwt_')) return null;
    const raw = atob(token.replace('pep_jwt_', ''));
    return JSON.parse(raw);
  } catch (err) {
    return null;
  }
}

