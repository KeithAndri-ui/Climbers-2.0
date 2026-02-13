export default function MapView() {
  return (
    <div className="relative w-full h-[500px] bg-gray-900 rounded-2xl border-2 border-gray-700 overflow-hidden group">
      {/* Grid Pattern Placeholder */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      
      {/* Center UI Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center animate-pulse">
          <div className="w-4 h-4 bg-emerald-500 rounded-full shadow-[0_0_15px_#10b981]"></div>
        </div>
        <div className="text-center px-6">
          <h3 className="text-xl font-bold">Crag Locator</h3>
          <p className="text-gray-400 text-sm max-w-xs mx-auto">
            Ready to integrate Leaflet or Google Maps. Use coordinates to pin your favorite climbing spots.
          </p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-500 px-6 py-2 rounded-full text-sm font-bold transition">
          Enable Location
        </button>
      </div>

      {/* Mock Map UI Elements */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <button className="bg-gray-800 p-2 rounded border border-gray-600">+</button>
        <button className="bg-gray-800 p-2 rounded border border-gray-600">-</button>
      </div>
    </div>
  );
}