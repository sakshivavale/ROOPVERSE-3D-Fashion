import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="border-b border-purple-900/40 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-xl font-bold tracking-wide text-transparent"
        >
          ROOPVERSE
        </Link>

        <div className="flex items-center gap-4 text-sm">
          {user ? (
            <>
              <Link
                to="/profile"
                className="text-slate-200 transition hover:text-pink-300"
              >
                {user.name}
              </Link>
              <button
                onClick={logout}
                className="rounded-lg border border-pink-500/40 px-3 py-1.5 text-pink-300 transition hover:bg-pink-500/10"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-slate-300 transition hover:text-white"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-3.5 py-1.5 font-medium text-white transition hover:opacity-90"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
