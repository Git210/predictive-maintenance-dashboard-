import { Brain, BarChart3, Target, Lightbulb } from 'lucide-react';
import { MachineStatus } from '../types';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';

interface MLInsightsProps {
  machines: MachineStatus[];
}

export default function MLInsights({ machines }: MLInsightsProps) {
  // Radar data from selected machine components
  const radarData = machines.map((m) => ({
    name: m.name.replace('JCB ', ''),
    health: m.healthScore,
    rul: Math.min(100, (m.rul / 5000) * 100),
  }));

  // Failure probability data
  const failureData = machines.map((m) => {
    const failureProb = Math.max(0, Math.min(100, 100 - m.healthScore + Math.random() * 10));
    return {
      name: m.name.replace('JCB ', '').split(' ')[0],
      probability: Number(failureProb.toFixed(1)),
      color:
        failureProb > 60
          ? '#ef4444'
          : failureProb > 30
          ? '#f59e0b'
          : '#22c55e',
    };
  });

  // AI Recommendations
  const recommendations = [
    {
      machine: 'JCB 205T Telehandler',
      priority: 'critical',
      action: 'Schedule immediate hydraulic seal replacement',
      confidence: 94,
      savings: '₹35,000',
      reason: 'ML model detected progressive pressure drop pattern matching historical failure signature',
    },
    {
      machine: 'JCB 220X Excavator',
      priority: 'warning',
      action: 'Bearing inspection recommended within 72 hours',
      confidence: 87,
      savings: '₹18,000',
      reason: 'Vibration frequency spectrum shows early-stage bearing degradation (BPFO fault frequency)',
    },
    {
      machine: 'JCB 305 Excavator',
      priority: 'warning',
      action: 'Coolant system flush and thermostat check',
      confidence: 78,
      savings: '₹12,000',
      reason: 'Temperature trending algorithm predicts cooling efficiency drop below threshold in ~200 hours',
    },
    {
      machine: 'JCB 3CX Backhoe',
      priority: 'info',
      action: 'Optimal next service window: Feb 15-20',
      confidence: 92,
      savings: '₹5,000',
      reason: 'Predictive scheduling based on usage patterns and component wear rates',
    },
  ];

  const priorityColors = {
    critical: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', badge: 'bg-red-500' },
    warning: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400', badge: 'bg-yellow-500' },
    info: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', badge: 'bg-blue-500' },
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-white flex items-center gap-2">
        <Brain className="w-5 h-5 text-purple-400" />
        AI / ML Insights & Predictions
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Failure Probability Chart */}
        <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-5">
          <h4 className="text-sm font-medium text-gray-300 flex items-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-red-400" />
            Failure Probability (Next 30 Days)
          </h4>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={failureData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#6B7280', fontSize: 10 }} />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fill: '#D1D5DB', fontSize: 11 }}
                width={80}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#fff',
                }}
                formatter={(value: any) => [`${value}%`, 'Failure Probability']}
              />
              <Bar dataKey="probability" radius={[0, 4, 4, 0]} barSize={20}>
                {failureData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Fleet Health Radar */}
        <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-5">
          <h4 className="text-sm font-medium text-gray-300 flex items-center gap-2 mb-4">
            <Target className="w-4 h-4 text-cyan-400" />
            Fleet Health Comparison
          </h4>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#374151" />
              <PolarAngleAxis dataKey="name" tick={{ fill: '#9CA3AF', fontSize: 10 }} />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={{ fill: '#6B7280', fontSize: 9 }}
              />
              <Radar
                name="Health Score"
                dataKey="health"
                stroke="#f59e0b"
                fill="#f59e0b"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Radar
                name="RUL %"
                dataKey="rul"
                stroke="#06b6d4"
                fill="#06b6d4"
                fillOpacity={0.1}
                strokeWidth={2}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#fff',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-5">
        <h4 className="text-sm font-medium text-gray-300 flex items-center gap-2 mb-4">
          <Lightbulb className="w-4 h-4 text-yellow-400" />
          AI-Generated Maintenance Recommendations
        </h4>

        <div className="space-y-3">
          {recommendations.map((rec, idx) => {
            const colors = priorityColors[rec.priority as keyof typeof priorityColors];
            return (
              <div
                key={idx}
                className={`${colors.bg} border ${colors.border} rounded-lg p-4`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`${colors.badge} text-[9px] font-bold text-white px-1.5 py-0.5 rounded uppercase`}
                      >
                        {rec.priority}
                      </span>
                      <span className="text-xs text-gray-400">{rec.machine}</span>
                    </div>
                    <p className="text-sm font-medium text-white mb-1">{rec.action}</p>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      <Brain className="w-3 h-3 inline mr-1 text-purple-400" />
                      {rec.reason}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xs text-gray-400 mb-1">
                      Confidence:{' '}
                      <span className="font-bold text-white">{rec.confidence}%</span>
                    </div>
                    <div className="text-xs text-green-400 font-medium">
                      Est. Savings: {rec.savings}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
