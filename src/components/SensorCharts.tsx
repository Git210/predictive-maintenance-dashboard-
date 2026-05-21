import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  AreaChart,
} from 'recharts';
import { MachineStatus } from '../types';
import { Thermometer, Activity, Gauge, Droplets, Cpu, Wind } from 'lucide-react';

interface SensorChartsProps {
  machine: MachineStatus;
}

export default function SensorCharts({ machine }: SensorChartsProps) {
  const chartData = machine.sensorHistory.map((reading) => ({
    time: new Date(reading.timestamp).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }),
    temperature: Number(reading.temperature.toFixed(1)),
    vibration: Number(reading.vibration.toFixed(2)),
    hydraulicPressure: Number(reading.hydraulicPressure.toFixed(1)),
    oilLevel: Number(reading.oilLevel.toFixed(1)),
    rpm: Number(reading.rpm.toFixed(0)),
    bearingTemp: Number(reading.bearingTemp.toFixed(1)),
    coolantTemp: Number(reading.coolantTemp.toFixed(1)),
    fuelConsumption: Number(reading.fuelConsumption.toFixed(1)),
  }));

  const charts = [
    {
      title: 'Engine Temperature',
      icon: Thermometer,
      dataKey: 'temperature',
      color: '#ef4444',
      gradientColor: '#ef4444',
      unit: '°C',
      warningThreshold: 95,
      criticalThreshold: 105,
      domain: [60, 120],
    },
    {
      title: 'Vibration Level',
      icon: Activity,
      dataKey: 'vibration',
      color: '#f59e0b',
      gradientColor: '#f59e0b',
      unit: 'mm/s',
      warningThreshold: 4.5,
      criticalThreshold: 6,
      domain: [0, 10],
    },
    {
      title: 'Hydraulic Pressure',
      icon: Gauge,
      dataKey: 'hydraulicPressure',
      color: '#06b6d4',
      gradientColor: '#06b6d4',
      unit: 'bar',
      warningThreshold: 180,
      criticalThreshold: 150,
      domain: [120, 250],
    },
    {
      title: 'Oil Level',
      icon: Droplets,
      dataKey: 'oilLevel',
      color: '#a855f7',
      gradientColor: '#a855f7',
      unit: '%',
      warningThreshold: 50,
      criticalThreshold: 30,
      domain: [0, 100],
    },
    {
      title: 'Engine RPM',
      icon: Cpu,
      dataKey: 'rpm',
      color: '#22c55e',
      gradientColor: '#22c55e',
      unit: 'rpm',
      warningThreshold: undefined,
      criticalThreshold: undefined,
      domain: [1200, 2200],
    },
    {
      title: 'Bearing Temperature',
      icon: Wind,
      dataKey: 'bearingTemp',
      color: '#f97316',
      gradientColor: '#f97316',
      unit: '°C',
      warningThreshold: 85,
      criticalThreshold: 100,
      domain: [50, 120],
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-white flex items-center gap-2">
        <Activity className="w-5 h-5 text-yellow-400" />
        Real-Time Sensor Data — {machine.name}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {charts.map((chart) => {
          const Icon = chart.icon;
          const currentValue = chartData[chartData.length - 1]?.[chart.dataKey as keyof typeof chartData[0]];
          const isWarning =
            chart.warningThreshold !== undefined &&
            (chart.dataKey === 'hydraulicPressure' || chart.dataKey === 'oilLevel'
              ? Number(currentValue) < chart.warningThreshold
              : Number(currentValue) > chart.warningThreshold);

          return (
            <div
              key={chart.dataKey}
              className={`bg-gray-800/60 border rounded-xl p-4 ${
                isWarning ? 'border-red-500/40' : 'border-gray-700/50'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4" style={{ color: chart.color }} />
                  <span className="text-sm font-medium text-gray-300">{chart.title}</span>
                </div>
                <span
                  className={`text-lg font-bold ${isWarning ? 'text-red-400' : 'text-white'}`}
                >
                  {currentValue}
                  <span className="text-[10px] text-gray-500 ml-1">{chart.unit}</span>
                </span>
              </div>

              <ResponsiveContainer width="100%" height={140}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id={`gradient-${chart.dataKey}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chart.gradientColor} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={chart.gradientColor} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                  <XAxis
                    dataKey="time"
                    tick={{ fill: '#6B7280', fontSize: 9 }}
                    tickLine={false}
                    axisLine={false}
                    interval={4}
                  />
                  <YAxis
                    domain={chart.domain as [number, number]}
                    tick={{ fill: '#6B7280', fontSize: 9 }}
                    tickLine={false}
                    axisLine={false}
                    width={35}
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
                  {chart.warningThreshold !== undefined && (
                    <ReferenceLine
                      y={chart.warningThreshold}
                      stroke="#f59e0b"
                      strokeDasharray="4 4"
                      strokeOpacity={0.6}
                    />
                  )}
                  {chart.criticalThreshold !== undefined && (
                    <ReferenceLine
                      y={chart.criticalThreshold}
                      stroke="#ef4444"
                      strokeDasharray="4 4"
                      strokeOpacity={0.6}
                    />
                  )}
                  <Area
                    type="monotone"
                    dataKey={chart.dataKey}
                    stroke={chart.color}
                    strokeWidth={2}
                    fill={`url(#gradient-${chart.dataKey})`}
                    dot={false}
                    activeDot={{ r: 3, fill: chart.color }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          );
        })}
      </div>
    </div>
  );
}
