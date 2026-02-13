export default function ClimbCard({ climb }) {
  // Logic to determine color based on grade difficulty
  const isHard = climb.grade.includes('12') || climb.grade.includes('13');

  return (
    <div className="group bg-gray-800 p-4 rounded-xl border border-gray-700 hover:border-emerald-500 transition-all duration-300 shadow-lg">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-bold text-lg group-hover:text-emerald-400 transition-colors">
          {climb.name}
        </h4>
        <span className={`text-xs px-2 py-1 rounded font-mono ${isHard ? 'bg-red-900/30 text-red-400' : 'bg-emerald-900/30 text-emerald-400'}`}>
          {climb.grade}
        </span>
      </div>
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span>Sent on {new Date(climb.date).toLocaleDateString()}</span>
      </div>
    </div>
  );
}