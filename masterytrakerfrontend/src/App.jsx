import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar     from './components/NavBar';
import BuildsPage from './pages/BuildsPage'
import Home       from './pages/Home';
import Register   from './pages/RegisterPage';
import Login      from './pages/LoginPage';
import Profile    from './pages/ProfilePage';
import AdminPage  from './pages/AdminPage';
import EditProfilePage from './pages/EditProfilePage';
import BuildCreator from './pages/BuildCreator';
import BuildDetailPage from './pages/BuildDetailPage';
import Stream from './pages/Stream';
import AdminRoute from './components/AdminRoute';


export default function App() {
  useEffect(() => {
document.documentElement.setAttribute('data-theme', 'night');
  }, []);

  return (
    <>
      <NavBar />
      <main className="pt-16">
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/build/:id" element={<BuildDetailPage />} />
          <Route path="/editprofile" element={<EditProfilePage />} />
          <Route path="/builds"         element={<BuildsPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/stream"    element={<Stream />} />
          <Route path="/profile"  element={<Profile />} />
          <Route path="/buildcreator"  element={<BuildCreator />} />

          <Route
            path="/admin"
            element={
               //<AdminRoute>
                <AdminPage />
              // </AdminRoute>
            }
          />
        </Routes>
      </main>
    </>
  );
}
