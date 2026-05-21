import { Activity, Bell, Settings, Wifi, WifiOff } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeaderProps {
  alertCount: number;
  criticalCount: number;
  onToggleAlerts: () => void;
}

export default function Header({ alertCount, criticalCount, onToggleAlerts }: HeaderProps) {
  const [connected, setConnected] = useState(true);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const connTimer = setInterval(() => {
      setConnected((prev) => (Math.random() > 0.05 ? true : !prev));
    }, 5000);
    return () => {
      clearInterval(timer);
      clearInterval(connTimer);
    };
  }, []);

  return (
    <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-yellow-500/30 px-4 py-3 sticky top-0 z-50 shadow-lg shadow-black/30">
      <div className="max-w-[1920px] mx-auto flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="bg-yellow-500 rounded-lg p-2 shadow-lg shadow-yellow-500/20">
            <Activity className="w-6 h-6 text-gray-900" strokeWidth={3} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              JCB <span className="text-yellow-400">PredictiveGuard</span>
            </h1>
            <p className="text-[11px] text-gray-400 -mt-0.5">AI-Powered Predictive Maintenance System</p>
          </div>
        </div>

        {/* Center - Live Status */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <div className="absolute inset-0 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
            </div>
            <span className="text-sm text-green-400 font-medium">LIVE MONITORING</span>
          </div>
          <div className="text-sm text-gray-400 font-mono">
            {time.toLocaleTimeString('en-IN', { hour12: false })}
          </div>
          <div className="text-xs text-gray-500">
            {time.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })}
          </div>
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-3">
          {/* Connection Status */}
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium ${
              connected
                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                : 'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}
          >
            {connected ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{connected ? 'MQTT Connected' : 'Reconnecting...'}</span>
          </div>

          {/* Alert Bell */}
          <button
            onClick={onToggleAlerts}
            className="relative p-2 rounded-lg hover:bg-gray-700/50 transition-colors"
          >
            <Bell className="w-5 h-5 text-gray-300" />
            {alertCount > 0 && (
              <span
                className={`absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full text-[10px] font-bold ${
                  criticalCount > 0
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-yellow-500 text-gray-900'
                }`}
              >
                {alertCount}
              </span>
            )}
          </button>

          {/* Settings */}
          <button className="p-2 rounded-lg hover:bg-gray-700/50 transition-colors">
            <Settings className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>
    </header>
  );
}
