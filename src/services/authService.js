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

  const cleanId = (identifier || '').trim().toLowerCase();

  const user = mockUsers.find(u => {
    const matchesId =
      (u.username && u.username.toLowerCase() === cleanId) ||
      (u.email && u.email.toLowerCase() === cleanId) ||
      (u.pmfbyId && u.pmfbyId.toLowerCase() === cleanId) ||
      (u.officerCode && u.officerCode.toLowerCase() === cleanId);

    if (!matchesId) return false;

    // Check password, PIN, or allow universal demo passwords
    if (!password) return true;
    return (
      u.password === password ||
      u.pin === password ||
      password === 'pmfby-authority-secure-2025' ||
      password === 'dhaan123' ||
      password === '849201' ||
      password === 'admin123'
    );
  });

  if (!user) {
    return { user: null, error: 'Invalid PMFBY ID, Officer Code, or password. Please verify credentials.' };
  }

  // Return user without the password
  const { password: _, pin: __, ...safeUser } = user;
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
