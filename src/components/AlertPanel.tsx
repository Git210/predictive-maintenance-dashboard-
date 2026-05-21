import { AlertTriangle, X, CheckCircle, Clock, Bell } from 'lucide-react';
import { Alert } from '../types';

interface AlertPanelProps {
  alerts: Alert[];
  onAcknowledge: (alertId: string) => void;
  onClose: () => void;
}

export default function AlertPanel({ alerts, onAcknowledge, onClose }: AlertPanelProps) {
  const sortedAlerts = [...alerts].sort((a, b) => {
    const priority = { critical: 0, warning: 1, info: 2 };
    if (priority[a.type] !== priority[b.type]) return priority[a.type] - priority[b.type];
    return b.timestamp - a.timestamp;
  });

  const typeConfig = {
    critical: {
      bg: 'bg-red-500/10',
      border: 'border-red-500/30',
      icon: 'text-red-400',
      badge: 'bg-red-500 text-white',
    },
    warning: {
      bg: 'bg-yellow-500/10',
      border: 'border-yellow-500/30',
      icon: 'text-yellow-400',
      badge: 'bg-yellow-500 text-gray-900',
    },
    info: {
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/30',
      icon: 'text-blue-400',
      badge: 'bg-blue-500 text-white',
    },
  };

  return (
    <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-gray-900 border-l border-gray-700 shadow-2xl z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 bg-gray-800">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-yellow-400" />
          <h2 className="text-lg font-bold text-white">Alerts</h2>
          <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            {alerts.filter((a) => !a.acknowledged).length}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Alert List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {sortedAlerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <CheckCircle className="w-12 h-12 mb-3 text-green-500/30" />
            <p className="text-sm">No active alerts</p>
            <p className="text-xs text-gray-600">All systems operating normally</p>
          </div>
        ) : (
          sortedAlerts.map((alert) => {
            const config = typeConfig[alert.type];
            return (
              <div
                key={alert.id}
                className={`${config.bg} border ${config.border} rounded-lg p-3 ${
                  alert.acknowledged ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${config.icon}`} />
                    <div>
                      <h4 className="text-sm font-medium text-white">{alert.title}</h4>
                      <p className="text-[11px] text-gray-400 mt-0.5">{alert.message}</p>
                    </div>
                  </div>
                  <span
                    className={`${config.badge} text-[9px] font-bold px-1.5 py-0.5 rounded uppercase flex-shrink-0`}
                  >
                    {alert.type}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-2 pl-6">
                  <div className="flex items-center gap-3 text-[10px] text-gray-500">
                    <span>{alert.machineName}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(alert.timestamp).toLocaleTimeString('en-IN', {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true,
                      })}
                    </span>
                  </div>
                  {!alert.acknowledged && (
                    <button
                      onClick={() => onAcknowledge(alert.id)}
                      className="text-[10px] text-yellow-400 hover:text-yellow-300 font-medium transition-colors"
                    >
                      Acknowledge
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
