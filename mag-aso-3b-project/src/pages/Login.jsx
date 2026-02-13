import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

export default function Login({ setUser }) {
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ name: userName || 'Explorer' });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#050a09] flex flex-col">
      <div className="flex-1 flex items-center justify-center p-6 border-t-4 border-emerald-600">
        <div className="bg-[#0a1110] p-12 rounded-[48px] shadow-2xl w-full max-w-sm border border-white/5 text-center">
          <h1 className="text-3xl font-black text-white uppercase tracking-tighter italic mb-8">Climbers</h1>
          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="text-[10px] font-bold text-emerald-700 uppercase ml-4 mb-1 block tracking-widest">Username</label>
              <input 
                type="text" placeholder="Enter Name..." required 
                className="w-full bg-[#050a09] border border-white/5 p-4 rounded-2xl text-white px-6 focus:ring-1 ring-emerald-500 outline-none font-bold"
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-emerald-700 uppercase ml-4 mb-1 block tracking-widest">Passkey</label>
              <input 
                type="password" placeholder="••••••••" required 
                className="w-full bg-[#050a09] border border-white/5 p-4 rounded-2xl text-white px-6 focus:ring-1 ring-emerald-500 outline-none"
              />
            </div>
            <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-lg mt-4">
              Initialize Session
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}