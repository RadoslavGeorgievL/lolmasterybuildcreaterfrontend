import { authHeader } from './authHeader';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/users';

export async function registerUser(userData) {
  const res = await fetch(`${API_BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || 'Failed to register user');
  }
  return res.json();
}

export async function authenticateUser({ email, password }) {
  const res = await fetch(`${API_BASE}/authenticate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Invalid credentials');
  }
  return res.json();  
}

export async function getUserById(userId) {
  const res = await fetch(`${API_BASE}/${userId}`, {
    headers: {
      'Accept': 'application/json',
      ...authHeader(),
    },
  });
  if (!res.ok) throw new Error(`User ${userId} not found`);
  return res.json();
}


export async function deleteUserById(userId) {
  const res = await fetch(`${API_BASE}/${userId}`, {
    method: 'DELETE',
    headers: authHeader(),
  });
  if (!res.ok) throw new Error(`Failed to delete user ${userId}`);
}
export async function updateUserById(userId, updateData) {
  const res = await fetch(`${API_BASE}/${userId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...authHeader(),
    },
    body: JSON.stringify(updateData),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Failed to update user');
  }

  return res.json();
}

