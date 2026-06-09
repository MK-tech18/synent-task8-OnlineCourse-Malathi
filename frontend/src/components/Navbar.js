import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  const homeTo = '/';

  const handleLogout = () => {
    logout();
    navigate('/courses');
  };

  return (
    <nav className="glass border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          to={homeTo}
          className="text-xl font-extrabold text-white tracking-tighter hover:text-blue-400 transition"
        >
          COURSE<span className="text-blue-500">PLANNER</span>
        </Link>

        <div className="flex items-center gap-6 text-sm font-semibold">
          <Link
            to="/courses"
            className="text-gray-300 hover:text-white transition"
          >
            Courses
          </Link>
          {token ? (
            <>
              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  className="text-blue-400 hover:text-blue-300 transition"
                >
                  Admin Panel
                </Link>
              )}
              <Link
                to="/dashboard"
                className="text-gray-300 hover:text-white transition"
              >
                Dashboard
              </Link>
              <div className="h-4 w-px bg-white/10 hidden sm:block"></div>
              <span className="text-blue-400 hidden sm:inline">
                {user?.firstName || user?.email}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="text-red-400 hover:text-red-300 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-300 hover:text-white transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-500 transition shadow-lg shadow-blue-500/20"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
