export default function Footer() {
  return (
    <footer className="w-full py-8 bg-[#0a1110] border-t border-white/5 mt-auto">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-black uppercase tracking-widest text-gray-500">
            Expedition Tracker v2.0
          </span>
        </div>
        
        <div className="text-[10px] text-gray-600 font-medium uppercase tracking-tighter text-center">
          © 2026 Developed for the Rugged Adventurer • Toledo, Cebu
        </div>

        <div className="flex gap-6 text-gray-500 text-xs font-bold">
          <a href="#" className="hover:text-emerald-500 transition">Privacy</a>
          <a href="#" className="hover:text-emerald-500 transition">Safety Log</a>
        </div>
      </div>
    </footer>
  );
}