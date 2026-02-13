export default function Dashboard() {
  return (
    <div className="animate-in fade-in duration-700">
      <h2 className="text-6xl font-black mb-8 leading-tight tracking-tighter text-white">
        TRAILS <span className="text-emerald-500">&</span> PEAKS
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="bg-[#0f1a18] p-8 rounded-[32px] border border-white/5 shadow-2xl">
            <h3 className="text-emerald-500 text-sm font-bold uppercase tracking-[0.2em] mb-4 italic">Adventure Log</h3>
            <p className="text-gray-400 leading-relaxed italic border-l-2 border-emerald-900 pl-4">
              "The best view comes after the hardest climb and the fastest descent."
            </p>
          </div>
          <button className="bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 px-8 py-4 rounded-2xl font-bold uppercase text-xs tracking-widest hover:bg-emerald-600 hover:text-white transition-all">
            + Log New Expedition
          </button>
        </div>
        
        <div className="relative flex justify-center">
          <div className="absolute inset-0 bg-emerald-500/10 blur-[100px] rounded-full"></div>
          <div className="w-80 h-80 rounded-full border-[12px] border-[#0f1a18] shadow-2xl overflow-hidden relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=600&q=80" 
              alt="Mountain Bike" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
            />
          </div>
          <div className="absolute -bottom-4 bg-emerald-600 text-white px-6 py-2 rounded-full font-black text-xs shadow-xl z-20">
            MTB / ENDURO
          </div>
        </div>
      </div>
    </div>
  );
}