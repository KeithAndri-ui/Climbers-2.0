import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ email, name: email.split('@')[0] });
    navigate('/dashboard');
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <form onSubmit={handleSubmit} className="p-8 bg-gray-800 rounded-lg shadow-xl w-96 border border-gray-700">
        <h2 className="text-3xl font-bold mb-6 text-emerald-400">Climber Login</h2>
        <input 
          type="email" placeholder="Email" className="w-full p-3 mb-4 bg-gray-700 rounded"
          onChange={(e) => setEmail(e.target.value)} required 
        />
        <input type="password" placeholder="Password" className="w-full p-3 mb-6 bg-gray-700 rounded" required />
        <button className="w-full bg-emerald-500 py-3 rounded font-bold hover:bg-emerald-600 transition">Log In</button>
        <p className="mt-4 text-sm text-gray-400">New here? <Link to="/signup" className="text-emerald-400 underline">Sign up</Link></p>
      </form>
    </div>
  );
}