/**
 * DHAAN Auth Service — Mock Implementation
 * 
 * Replace this single file with a real API client when a backend is available.
 * Components never call this directly — they go through AuthContext.
 */

import mockUsers from '../mocks/users.json';

/**
 * Authenticate a user by username/email and password.
 * @param {string} identifier - Username or email
 * @param {string} password - Password
 * @returns {Promise<{user: object|null, error: string|null}>}
 */
export async function login(identifier, password) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const user = mockUsers.find(
    u => (u.username === identifier || u.email === identifier) && u.password === password
  );

  if (!user) {
    return { user: null, error: 'Invalid username or password. Please try again.' };
  }

  // Return user without the password
  const { password: _, ...safeUser } = user;
  return { user: safeUser, error: null };
}

/**
 * End the current session.
 * @returns {Promise<void>}
 */
export async function logout() {
  // In a real implementation, this would call the backend to invalidate the session/token
  await new Promise(resolve => setTimeout(resolve, 100));
}
