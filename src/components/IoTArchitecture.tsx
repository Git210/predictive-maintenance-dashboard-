import { Cpu, Wifi, Cloud, Brain, Monitor, ArrowRight, Radio } from 'lucide-react';

export default function IoTArchitecture() {
  const layers = [
    {
      title: 'Sensor Layer',
      subtitle: 'ESP32 + IoT Sensors',
      icon: Radio,
      color: 'from-green-500 to-emerald-600',
      borderColor: 'border-green-500/30',
      items: ['Vibration (ADXL345)', 'Temperature (DS18B20)', 'Pressure (MPX5700)', 'Oil Level (HC-SR04)', 'RPM (Hall Effect)'],
    },
    {
      title: 'Edge Processing',
      subtitle: 'ESP32 Microcontroller',
      icon: Cpu,
      color: 'from-blue-500 to-cyan-600',
      borderColor: 'border-blue-500/30',
      items: ['Data Filtering', 'Local Averaging', 'Threshold Detection', 'MQTT Publishing'],
    },
    {
      title: 'Communication',
      subtitle: 'MQTT Protocol',
      icon: Wifi,
      color: 'from-purple-500 to-violet-600',
      borderColor: 'border-purple-500/30',
      items: ['MQTT Broker (Mosquitto)', 'Topic: jcb/{id}/sensors', 'QoS Level 1', 'TLS Encryption'],
    },
    {
      title: 'Cloud Backend',
      subtitle: 'FastAPI + ML Pipeline',
      icon: Cloud,
      color: 'from-orange-500 to-amber-600',
      borderColor: 'border-orange-500/30',
      items: ['FastAPI REST API', 'Data Ingestion', 'Feature Engineering', 'Model Inference'],
    },
    {
      title: 'ML Engine',
      subtitle: 'Scikit-learn + TensorFlow',
      icon: Brain,
      color: 'from-pink-500 to-rose-600',
      borderColor: 'border-pink-500/30',
      items: ['Random Forest (RUL)', 'LSTM (Anomaly)', 'Isolation Forest', 'XGBoost (Classification)'],
    },
    {
      title: 'Dashboard',
      subtitle: 'React + Recharts',
      icon: Monitor,
      color: 'from-yellow-500 to-amber-500',
      borderColor: 'border-yellow-500/30',
      items: ['Real-time Charts', 'Alert Management', 'Fleet Overview', 'Predictive Insights'],
    },
  ];

  return (
    <div className="bg-gray-800/60 border border-gray-700/50 rounded-xl p-5">
      <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-2">
        <Cpu className="w-5 h-5 text-yellow-400" />
        System Architecture
      </h3>
      <p className="text-xs text-gray-500 mb-5">
        End-to-end IoT + AI pipeline for predictive maintenance
      </p>

      {/* Architecture Flow */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {layers.map((layer, idx) => {
          const Icon = layer.icon;
          return (
            <div key={layer.title} className="relative">
              <div
                className={`border ${layer.borderColor} rounded-xl p-3 bg-gray-900/50 h-full`}
              >
                <div
                  className={`bg-gradient-to-br ${layer.color} w-8 h-8 rounded-lg flex items-center justify-center mb-2`}
                >
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <h4 className="text-xs font-bold text-white mb-0.5">{layer.title}</h4>
                <p className="text-[9px] text-gray-500 mb-2">{layer.subtitle}</p>
                <ul className="space-y-1">
                  {layer.items.map((item) => (
                    <li
                      key={item}
                      className="text-[9px] text-gray-400 flex items-start gap-1"
                    >
                      <span className="text-gray-600 mt-0.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              {idx < layers.length - 1 && (
                <div className="hidden lg:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                  <ArrowRight className="w-3 h-3 text-gray-600" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Tech Stack Summary */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
        {[
          { label: 'Backend', tech: 'Python / FastAPI', color: 'text-green-400' },
          { label: 'ML Models', tech: '4 Algorithms Active', color: 'text-purple-400' },
          { label: 'IoT Protocol', tech: 'MQTT + ESP32', color: 'text-blue-400' },
          { label: 'Update Rate', tech: '2s Real-time', color: 'text-yellow-400' },
        ].map((item) => (
          <div key={item.label} className="bg-gray-900/50 rounded-lg px-3 py-2 text-center">
            <div className="text-[10px] text-gray-500 uppercase">{item.label}</div>
            <div className={`text-xs font-bold ${item.color}`}>{item.tech}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
