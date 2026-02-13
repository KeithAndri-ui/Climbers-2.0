import { Link } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-8">
        <Link to="/dashboard" className="text-xl font-black italic tracking-tighter text-emerald-400">
          CRAG_TRACKER
        </Link>
        <div className="hidden md:flex gap-6 text-sm font-medium text-gray-300">
          <Link to="/dashboard" className="hover:text-white transition">My Log</Link>
          <button className="hover:text-white transition">Explore Crags</button>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-bold leading-none">{user.name}</p>
          <span className="text-xs text-emerald-500">Pro Climber</span>
        </div>
        <button 
          onClick={onLogout}
          className="bg-gray-700 hover:bg-red-900/40 text-gray-300 px-4 py-2 rounded-lg text-sm transition border border-gray-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}