import {
  AlertTriangle,
  DollarSign,
  Heart,
  ShieldAlert,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { FleetStats } from '../types';

interface FleetOverviewProps {
  stats: FleetStats;
}

export default function FleetOverview({ stats }: FleetOverviewProps) {
  const cards = [
    {
      label: 'Fleet Health',
      value: `${stats.avgHealthScore}%`,
      icon: Heart,
      color: stats.avgHealthScore >= 75 ? 'green' : stats.avgHealthScore >= 50 ? 'yellow' : 'red',
      sub: `${stats.healthyMachines}/${stats.totalMachines} healthy`,
    },
    {
      label: 'Active Alerts',
      value: stats.totalAlerts,
      icon: AlertTriangle,
      color: stats.criticalAlerts > 0 ? 'red' : stats.totalAlerts > 0 ? 'yellow' : 'green',
      sub: `${stats.criticalAlerts} critical`,
    },
    {
      label: 'Predicted Failures',
      value: stats.predictedFailures,
      icon: ShieldAlert,
      color: stats.predictedFailures > 2 ? 'red' : stats.predictedFailures > 0 ? 'orange' : 'green',
      sub: 'Next 30 days',
    },
    {
      label: 'Uptime',
      value: `${stats.uptimePercent}%`,
      icon: TrendingUp,
      color: 'blue',
      sub: `MTBF: ${stats.mtbf}h`,
    },
    {
      label: 'Cost Savings',
      value: `₹${(stats.costSavings / 1000).toFixed(0)}K`,
      icon: DollarSign,
      color: 'emerald',
      sub: 'vs reactive maintenance',
    },
    {
      label: 'Machines Online',
      value: `${stats.totalMachines - stats.offlineMachines}/${stats.totalMachines}`,
      icon: Zap,
      color: 'cyan',
      sub: `${stats.offlineMachines} offline`,
    },
  ];

  const colorMap: Record<string, { bg: string; text: string; icon: string; border: string }> = {
    green: {
      bg: 'bg-green-500/10',
      text: 'text-green-400',
      icon: 'bg-green-500/20 text-green-400',
      border: 'border-green-500/20',
    },
    yellow: {
      bg: 'bg-yellow-500/10',
      text: 'text-yellow-400',
      icon: 'bg-yellow-500/20 text-yellow-400',
      border: 'border-yellow-500/20',
    },
    red: {
      bg: 'bg-red-500/10',
      text: 'text-red-400',
      icon: 'bg-red-500/20 text-red-400',
      border: 'border-red-500/20',
    },
    orange: {
      bg: 'bg-orange-500/10',
      text: 'text-orange-400',
      icon: 'bg-orange-500/20 text-orange-400',
      border: 'border-orange-500/20',
    },
    blue: {
      bg: 'bg-blue-500/10',
      text: 'text-blue-400',
      icon: 'bg-blue-500/20 text-blue-400',
      border: 'border-blue-500/20',
    },
    emerald: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-400',
      icon: 'bg-emerald-500/20 text-emerald-400',
      border: 'border-emerald-500/20',
    },
    cyan: {
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-400',
      icon: 'bg-cyan-500/20 text-cyan-400',
      border: 'border-cyan-500/20',
    },
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((card) => {
        const colors = colorMap[card.color] || colorMap.green;
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`${colors.bg} border ${colors.border} rounded-xl p-4 backdrop-blur-sm`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                {card.label}
              </span>
              <div className={`${colors.icon} p-1.5 rounded-lg`}>
                <Icon className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className={`text-2xl font-bold ${colors.text}`}>{card.value}</div>
            <div className="text-[11px] text-gray-500 mt-1">{card.sub}</div>
          </div>
        );
      })}
    </div>
  );
}
