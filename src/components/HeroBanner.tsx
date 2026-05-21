import { Activity, Brain, Shield, Zap } from 'lucide-react';

export default function HeroBanner() {
  return (
    <div className="relative rounded-2xl overflow-hidden mb-6 border border-yellow-500/20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-yellow-950/20 to-gray-900" />
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(234, 179, 8, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 30%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 60% 80%, rgba(168, 85, 247, 0.08) 0%, transparent 50%)
            `,
          }}
        />
      </div>
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Decorative elements */}
      <div className="absolute top-4 right-8 text-yellow-500/10 text-[120px] font-black leading-none select-none">
        JCB
      </div>

      {/* Content */}
      <div className="relative px-6 py-8 md:px-8 md:py-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-yellow-500 rounded-md p-1">
              <Activity className="w-4 h-4 text-gray-900" strokeWidth={3} />
            </div>
            <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider">
              AI + IoT Predictive Maintenance
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
            JCB <span className="text-yellow-400">PredictiveGuard</span> System
          </h1>
          <p className="text-sm text-gray-400 mb-5 leading-relaxed max-w-xl">
            Real-time IoT sensor monitoring with machine learning predictions. Prevents unexpected
            breakdowns, reduces maintenance costs by up to 40%, and extends machine lifespan through
            intelligent anomaly detection.
          </p>

          <div className="flex flex-wrap gap-4">
            {[
              {
                icon: Brain,
                title: 'ML Predictions',
                desc: '4 Active Models',
                color: 'text-purple-400',
              },
              {
                icon: Zap,
                title: 'Real-time Data',
                desc: '2s Refresh Rate',
                color: 'text-cyan-400',
              },
              {
                icon: Shield,
                title: 'Fault Detection',
                desc: '94% Accuracy',
                color: 'text-green-400',
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="flex items-center gap-2 bg-gray-900/50 border border-gray-700/50 rounded-lg px-3 py-2"
              >
                <feat.icon className={`w-4 h-4 ${feat.color}`} />
                <div>
                  <div className="text-xs font-medium text-white">{feat.title}</div>
                  <div className="text-[10px] text-gray-500">{feat.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mini sensor visualization */}
        <div className="hidden lg:block absolute right-8 bottom-6">
          <div className="grid grid-cols-2 gap-2 opacity-60">
            {[
              { label: 'TEMP', value: '82.3°C', status: 'ok' },
              { label: 'VIB', value: '2.5mm/s', status: 'ok' },
              { label: 'HYD', value: '210bar', status: 'ok' },
              { label: 'OIL', value: '85%', status: 'ok' },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-gray-900/80 border border-gray-700/50 rounded px-2 py-1 text-center"
              >
                <div className="text-[8px] text-gray-500 font-mono">{s.label}</div>
                <div className="text-[11px] text-green-400 font-mono font-bold">{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
