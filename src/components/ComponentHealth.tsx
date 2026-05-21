import { Shield, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { ComponentHealth as ComponentHealthType } from '../types';

interface ComponentHealthProps {
  components: ComponentHealthType[];
  machineName: string;
}

export default function ComponentHealthView({ components, machineName }: ComponentHealthProps) {
  const statusIcons = {
    good: <CheckCircle className="w-4 h-4 text-green-400" />,
    fair: <AlertCircle className="w-4 h-4 text-yellow-400" />,
    poor: <AlertCircle className="w-4 h-4 text-orange-400" />,
    critical: <XCircle className="w-4 h-4 text-red-400" />,
  };

  const statusColors = {
    good: { bar: 'bg-green-500', text: 'text-green-400', bg: 'bg-green-500/10' },
    fair: { bar: 'bg-yellow-500', text: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    poor: { bar: 'bg-orange-500', text: 'text-orange-400', bg: 'bg-orange-500/10' },
    critical: { bar: 'bg-red-500', text: 'text-red-400', bg: 'bg-red-500/10' },
  };

  return (
    <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-5">
      <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-yellow-400" />
        Component Health — {machineName}
      </h3>

      <div className="space-y-3">
        {components.map((comp) => {
          const colors = statusColors[comp.status];
          return (
            <div
              key={comp.name}
              className={`${colors.bg} border border-gray-700/30 rounded-lg p-3`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {statusIcons[comp.status]}
                  <span className="text-sm font-medium text-white">{comp.name}</span>
                </div>
                <span className={`text-sm font-bold ${colors.text}`}>{comp.health}%</span>
              </div>

              <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden mb-2">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${colors.bar}`}
                  style={{ width: `${comp.health}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-gray-500">
                <span>Last: {comp.lastInspection}</span>
                <span>
                  Predicted Failure:{' '}
                  <span className={comp.rul < 500 ? 'text-red-400 font-medium' : ''}>
                    {comp.predictedFailure}
                  </span>
                </span>
                <span>RUL: {comp.rul}h</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
