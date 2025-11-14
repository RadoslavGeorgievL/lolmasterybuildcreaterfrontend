import Cookies from 'js-cookie';

const COLORS = ['primary', 'secondary', 'accent', 'info', 'success', 'warning', 'error'];

export function getUserIdentity() {
  const username = Cookies.get('user');
  if (!username) return null;

  const existing = sessionStorage.getItem('user_identity');
  if (existing) return JSON.parse(existing);

  const identity = {
    username,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  };

  sessionStorage.setItem('user_identity', JSON.stringify(identity));
  return identity;
}
