import { Link, useLocation } from 'react-router-dom';
import Footer from './Footer';

export default function Layout({ children, user, onLogout }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path 
    ? "bg-emerald-900/40 text-emerald-400 border-r-4 border-emerald-500" 
    : "hover:bg-white/5 text-gray-400";

  return (
    <div className="min-h-screen flex flex-col bg-[#050a09] font-sans text-gray-300">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-[#0a1110] border-b border-white/5 sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-600 p-1 rounded-md shadow-[0_0_10px_rgba(16,185,129,0.2)]">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
          <span className="text-xl font-black uppercase tracking-tighter text-white italic">EXPEDITION</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-500 italic">
            Explorer: <span className="text-white">{user?.name}</span>
          </span>
          <button onClick={onLogout} className="bg-white/5 hover:bg-red-900/20 text-gray-400 hover:text-red-400 px-4 py-2 rounded-lg text-xs font-bold border border-white/10 transition-all">
            EXIT
          </button>
        </div>
      </nav>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-[#0a1110] border-r border-white/5 p-4 hidden md:block">
          <ul className="space-y-2 font-medium">
            <li><Link to="/dashboard" className={`block p-3 rounded-xl transition ${isActive('/dashboard')}`}>Dashboard</Link></li>
            <li><Link to="/users" className={`block p-3 rounded-xl transition ${isActive('/users')}`}>Users</Link></li>
            <li><Link to="/reports" className={`block p-3 rounded-xl transition ${isActive('/reports')}`}>Reports</Link></li>
            <li><Link to="/settings" className={`block p-3 rounded-xl transition ${isActive('/settings')}`}>Settings</Link></li>
          </ul>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-h-[calc(100vh-73px)]">
          <div className="flex-1 p-10 bg-[radial-gradient(circle_at_top_right,_#061a14_0%,_transparent_40%)]">
            {children}
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}