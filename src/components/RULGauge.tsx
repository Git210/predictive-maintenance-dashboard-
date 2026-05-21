import { MachineStatus } from '../types';
import { Timer, TrendingDown, Calendar } from 'lucide-react';

interface RULGaugeProps {
  machine: MachineStatus;
}

export default function RULGauge({ machine }: RULGaugeProps) {
  const maxRUL = 5000;
  const percentage = Math.min(100, (machine.rul / maxRUL) * 100);

  const getColor = (pct: number) => {
    if (pct >= 60) return { stroke: '#22c55e', text: 'text-green-400', label: 'Good' };
    if (pct >= 30) return { stroke: '#f59e0b', text: 'text-yellow-400', label: 'Monitor' };
    if (pct >= 10) return { stroke: '#f97316', text: 'text-orange-400', label: 'Schedule Service' };
    return { stroke: '#ef4444', text: 'text-red-400', label: 'Urgent Service!' };
  };

  const color = getColor(percentage);

  // SVG Arc path
  const radius = 70;
  const circumference = Math.PI * radius; // Half circle
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-5">
      <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
        <Timer className="w-5 h-5 text-yellow-400" />
        Remaining Useful Life
      </h3>

      <div className="flex flex-col items-center">
        {/* Gauge */}
        <div className="relative w-48 h-28 mb-2">
          <svg viewBox="0 0 200 110" className="w-full h-full">
            {/* Background arc */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#374151"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Colored arc */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke={color.stroke}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${circumference}`}
              strokeDashoffset={offset}
              style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
            />
            {/* Value text */}
            <text
              x="100"
              y="80"
              textAnchor="middle"
              className="text-3xl font-bold"
              fill="white"
              fontSize="28"
              fontWeight="bold"
            >
              {machine.rul}
            </text>
            <text
              x="100"
              y="98"
              textAnchor="middle"
              fill="#9CA3AF"
              fontSize="11"
            >
              hours remaining
            </text>
          </svg>
        </div>

        <div
          className={`${color.text} text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-1`}
        >
          <TrendingDown className="w-4 h-4" />
          {color.label}
        </div>

        {/* Stats */}
        <div className="w-full grid grid-cols-2 gap-3">
          <div className="bg-gray-900/50 rounded-lg p-3 text-center">
            <div className="text-[10px] text-gray-500 uppercase mb-1">Operating Hours</div>
            <div className="text-lg font-bold text-white">{machine.operatingHours.toFixed(0)}</div>
          </div>
          <div className="bg-gray-900/50 rounded-lg p-3 text-center">
            <div className="text-[10px] text-gray-500 uppercase mb-1">Next Service</div>
            <div className="text-sm font-bold text-yellow-400 flex items-center justify-center gap-1">
              <Calendar className="w-3 h-3" />
              {machine.nextService}
            </div>
          </div>
          <div className="bg-gray-900/50 rounded-lg p-3 text-center">
            <div className="text-[10px] text-gray-500 uppercase mb-1">Health Score</div>
            <div className={`text-lg font-bold ${color.text}`}>{machine.healthScore}%</div>
          </div>
          <div className="bg-gray-900/50 rounded-lg p-3 text-center">
            <div className="text-[10px] text-gray-500 uppercase mb-1">Last Service</div>
            <div className="text-sm font-bold text-gray-300">{machine.lastService}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
