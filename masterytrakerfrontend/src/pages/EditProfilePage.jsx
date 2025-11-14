// src/pages/EditProfilePage.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { getUserById, updateUserById } from '../apis/userApi';

export default function EditProfilePage() {
  const [username, setUsername] = useState('');
  const [email, setEmail]       = useState('');
  const [error, setError]       = useState(null);
  const [success, setSuccess]   = useState(false);

  const navigate = useNavigate();
  const userId = Cookies.get('userId');

  useEffect(() => {
    if (!userId) return;

    getUserById(userId)
      .then(user => {
        setUsername(user.username);
        setEmail(user.email);
      })
      .catch(() => {
        setError('Failed to load user data.');
      });
  }, [userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      const updatedUser = await updateUserById(userId, { username, email });
      Cookies.set('user', updatedUser.username); 
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200 px-4">
      <div className="card w-full max-w-sm shadow-xl bg-base-100">
        <div className="card-body">
          <h2 className="card-title justify-center text-2xl mb-2">Edit Profile</h2>

          {error && <div className="alert alert-error mb-4">{error}</div>}
          {success && <div className="alert alert-success mb-4">Profile updated!</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Username</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                className="input input-bordered w-full"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-control mt-6">
              <button type="submit" className="btn btn-primary w-full">
                Update Profile
              </button>
            </div>

            <div className="form-control mt-2">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="btn btn-ghost w-full"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
