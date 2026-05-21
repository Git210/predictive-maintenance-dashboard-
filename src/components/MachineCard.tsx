import { MapPin, Clock, Thermometer, Activity, Gauge, Droplets } from 'lucide-react';
import { MachineStatus } from '../types';

interface MachineCardProps {
  machine: MachineStatus;
  isSelected: boolean;
  onClick: () => void;
}

export default function MachineCard({ machine, isSelected, onClick }: MachineCardProps) {
  const statusConfig = {
    healthy: {
      bg: 'bg-green-500/10',
      border: 'border-green-500/30',
      dot: 'bg-green-400',
      text: 'text-green-400',
      label: 'Healthy',
    },
    warning: {
      bg: 'bg-yellow-500/10',
      border: 'border-yellow-500/30',
      dot: 'bg-yellow-400',
      text: 'text-yellow-400',
      label: 'Warning',
    },
    critical: {
      bg: 'bg-red-500/10',
      border: 'border-red-500/30',
      dot: 'bg-red-400',
      text: 'text-red-400',
      label: 'Critical',
    },
    offline: {
      bg: 'bg-gray-500/10',
      border: 'border-gray-500/30',
      dot: 'bg-gray-400',
      text: 'text-gray-400',
      label: 'Offline',
    },
  };

  const config = statusConfig[machine.status];

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 55) return 'text-yellow-400';
    if (score >= 20) return 'text-red-400';
    return 'text-gray-400';
  };

  const getHealthBarColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 55) return 'bg-yellow-500';
    if (score >= 20) return 'bg-red-500';
    return 'bg-gray-500';
  };

  return (
    <div
      onClick={onClick}
      className={`rounded-xl border cursor-pointer transition-all duration-300 overflow-hidden ${
        isSelected
          ? 'border-yellow-500 bg-yellow-500/5 shadow-lg shadow-yellow-500/10 scale-[1.02]'
          : `${config.border} bg-gray-800/50 hover:bg-gray-800/80 hover:shadow-md`
      }`}
    >
      {/* Header */}
      <div className="p-4 pb-3">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-sm font-bold text-white">{machine.name}</h3>
            <p className="text-[11px] text-gray-500 font-mono">{machine.id}</p>
          </div>
          <div
            className={`flex items-center gap-1.5 px-2 py-1 rounded-full ${config.bg} ${config.text} text-[10px] font-bold uppercase`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${config.dot} ${machine.status === 'critical' ? 'animate-pulse' : ''}`} />
            {config.label}
          </div>
        </div>

        <div className="flex items-center gap-1 text-[11px] text-gray-500 mb-3">
          <MapPin className="w-3 h-3" />
          {machine.location}
        </div>

        {/* Health Score Bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] text-gray-400">Health Score</span>
            <span className={`text-sm font-bold ${getHealthColor(machine.healthScore)}`}>
              {machine.healthScore}%
            </span>
          </div>
          <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${getHealthBarColor(machine.healthScore)}`}
              style={{ width: `${machine.healthScore}%` }}
            />
          </div>
        </div>

        {/* Quick Sensors */}
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-1.5 text-[11px]">
            <Thermometer className={`w-3 h-3 ${machine.sensors.temperature > 95 ? 'text-red-400' : 'text-blue-400'}`} />
            <span className="text-gray-400">Temp:</span>
            <span className={`font-medium ${machine.sensors.temperature > 95 ? 'text-red-400' : 'text-gray-200'}`}>
              {machine.sensors.temperature.toFixed(1)}°C
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px]">
            <Activity className={`w-3 h-3 ${machine.sensors.vibration > 4.5 ? 'text-red-400' : 'text-green-400'}`} />
            <span className="text-gray-400">Vib:</span>
            <span className={`font-medium ${machine.sensors.vibration > 4.5 ? 'text-red-400' : 'text-gray-200'}`}>
              {machine.sensors.vibration.toFixed(2)}mm/s
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px]">
            <Gauge className={`w-3 h-3 ${machine.sensors.hydraulicPressure < 180 ? 'text-red-400' : 'text-cyan-400'}`} />
            <span className="text-gray-400">Hyd:</span>
            <span className={`font-medium ${machine.sensors.hydraulicPressure < 180 ? 'text-red-400' : 'text-gray-200'}`}>
              {machine.sensors.hydraulicPressure.toFixed(0)}bar
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px]">
            <Droplets className={`w-3 h-3 ${machine.sensors.oilLevel < 50 ? 'text-red-400' : 'text-amber-400'}`} />
            <span className="text-gray-400">Oil:</span>
            <span className={`font-medium ${machine.sensors.oilLevel < 50 ? 'text-red-400' : 'text-gray-200'}`}>
              {machine.sensors.oilLevel.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-2 bg-gray-900/50 border-t border-gray-700/50 flex items-center justify-between">
        <div className="flex items-center gap-1 text-[10px] text-gray-500">
          <Clock className="w-3 h-3" />
          {machine.operatingHours.toFixed(0)}h
        </div>
        <div className="text-[10px]">
          <span className="text-gray-500">RUL: </span>
          <span className={`font-bold ${machine.rul < 500 ? 'text-red-400' : machine.rul < 1500 ? 'text-yellow-400' : 'text-green-400'}`}>
            {machine.rul}h
          </span>
        </div>
        {machine.alerts.filter((a) => !a.acknowledged).length > 0 && (
          <div className="flex items-center gap-1 text-[10px] text-red-400 font-medium">
            ⚠ {machine.alerts.filter((a) => !a.acknowledged).length} alerts
          </div>
        )}
      </div>
    </div>
  );
}
