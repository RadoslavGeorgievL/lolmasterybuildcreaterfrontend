import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Cookies from 'js-cookie';
import { deleteUserById } from '../apis/userApi';

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const username = Cookies.get('user');
  const isLoggedIn = Boolean(username);

  const baseLinks = [
  { to: '/', label: 'Home' },
  { to: '/builds', label: 'Builds' },
  { to: '/stream', label: 'Stream' },
  { to: '/buildcreator', label: 'Build Creator' },
];

  const guestLinks = [
    { to: '/login', label: 'Login' },
    { to: '/register', label: 'Register' },
  ];

  const handleLogout = () => {
    Cookies.remove('token');
    Cookies.remove('role');
    Cookies.remove('user');
    Cookies.remove('userId');
    navigate('/login');
  };

  const handleDelete = async () => {
    const userId = Cookies.get('userId');
    if (!userId) return alert('User ID not found.');

    const confirmed = confirm('Are you sure you want to delete your account?');
    if (!confirmed) return;

    try {
      await deleteUserById(userId);
      Cookies.remove('token');
      Cookies.remove('role');
      Cookies.remove('user');
      Cookies.remove('userId');
      navigate('/register');
    } catch (err) {
      alert(err.message || 'Failed to delete account.');
    }
  };

  return (
    <nav className="navbar bg-base-100 shadow-md px-4">
      <div className="navbar-start">
        <button className="btn btn-ghost lg:hidden" onClick={() => setOpen(o => !o)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <Link to="/" className="btn btn-ghost text-xl font-bold">
          LoL Mastery Build Hub
        </Link>
      </div>

      <div className={`${open ? 'block' : 'hidden'} navbar-center lg:block`}>
        <ul className="menu menu-horizontal px-1">
          {baseLinks.map(({ to, label }) => (
            <li key={to}>
              <Link to={to}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="navbar-end">
        {!isLoggedIn ? (
          guestLinks.map(({ to, label }) => (
            <Link key={to} to={to} className="btn btn-ghost">
              {label}
            </Link>
          ))
        ) : (
          <div className="flex items-center space-x-4 relative">
            <div className="relative">
              <div
                className="avatar avatar-placeholder cursor-pointer"
                onClick={() => setDropdownOpen(d => !d)}
              >
                <div className="bg-neutral text-neutral-content w-10 h-10 rounded-full flex items-center justify-center text-xl leading-none">
                  {username.charAt(0).toUpperCase()}
                </div>
              </div>

              {dropdownOpen && (
                <ul className="absolute right-0 top-14 z-10 menu p-2 shadow bg-base-100 rounded-box w-52">
                  <li>
                          <Link to="/editprofile" className="text-blue-600">Edit Profile</Link>

                  </li>
                  <li>
                    <button onClick={handleDelete} className="text-red-600">Delete Account</button>
                  </li>
                </ul>
              )}
            </div>

            <button
              onClick={handleLogout}
              className="btn btn-outline btn-error btn-sm"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
