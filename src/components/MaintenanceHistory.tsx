import { Wrench, CheckCircle2, Clock, PlayCircle, IndianRupee, ArrowDownCircle } from 'lucide-react';
import { MaintenanceRecord } from '../types';

interface MaintenanceHistoryProps {
  records: MaintenanceRecord[];
}

export default function MaintenanceHistory({ records }: MaintenanceHistoryProps) {
  const typeConfig = {
    predictive: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30', label: 'AI Predicted' },
    preventive: { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/30', label: 'Preventive' },
    corrective: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30', label: 'Corrective' },
  };

  const statusConfig = {
    completed: { icon: <CheckCircle2 className="w-4 h-4 text-green-400" />, text: 'text-green-400' },
    'in-progress': { icon: <PlayCircle className="w-4 h-4 text-yellow-400" />, text: 'text-yellow-400' },
    scheduled: { icon: <Clock className="w-4 h-4 text-blue-400" />, text: 'text-blue-400' },
  };

  const totalCost = records.reduce((sum, r) => sum + r.cost, 0);
  const predictiveSavings = records
    .filter((r) => r.type === 'predictive')
    .reduce((sum, r) => sum + r.cost * 2.5, 0);

  return (
    <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Wrench className="w-5 h-5 text-yellow-400" />
          Maintenance Records
        </h3>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-gray-400">
            Total Cost: <span className="text-white font-bold">₹{totalCost.toLocaleString()}</span>
          </span>
          <span className="text-green-400">
            AI Savings: <span className="font-bold">₹{Math.round(predictiveSavings).toLocaleString()}</span>
          </span>
        </div>
      </div>

      <div className="space-y-2">
        {records.map((record) => {
          const type = typeConfig[record.type];
          const status = statusConfig[record.status];

          return (
            <div
              key={record.id}
              className={`${type.bg} border ${type.border} rounded-lg p-3`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {status.icon}
                    <span className="text-sm font-medium text-white">{record.description}</span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-gray-500 pl-6">
                    <span>{record.machineName}</span>
                    <span>{record.date}</span>
                    <span>Tech: {record.technician}</span>
                    <span className="flex items-center gap-0.5">
                      <ArrowDownCircle className="w-3 h-3" />
                      {record.downtime}h downtime
                    </span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className={`text-[10px] font-bold ${type.text} uppercase mb-1`}>
                    {type.label}
                  </div>
                  <div className="text-sm font-bold text-white flex items-center gap-0.5">
                    <IndianRupee className="w-3 h-3" />
                    {record.cost.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
