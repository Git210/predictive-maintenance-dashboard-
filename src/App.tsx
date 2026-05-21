import { useState, useEffect, useCallback, useMemo } from 'react';
import Header from './components/Header';
import Sidebar, { Page } from './components/Sidebar';
import FleetOverview from './components/FleetOverview';
import MachineCard from './components/MachineCard';
import SensorCharts from './components/SensorCharts';
import ComponentHealthView from './components/ComponentHealth';
import RULGauge from './components/RULGauge';
import AlertPanel from './components/AlertPanel';
import MaintenanceHistory from './components/MaintenanceHistory';
import MLInsights from './components/MLInsights';
import IoTArchitecture from './components/IoTArchitecture';
import HeroBanner from './components/HeroBanner';
import { MachineStatus, FleetStats } from './types';
import {
  generateMachineData,
  updateSensorData,
  generateMaintenanceRecords,
} from './data/simulator';

export default function App() {
  const [machines, setMachines] = useState<MachineStatus[]>([]);
  const [selectedMachine, setSelectedMachine] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);
  const [maintenanceRecords] = useState(generateMaintenanceRecords());

  // Initialize machines
  useEffect(() => {
    const data = generateMachineData();
    setMachines(data);
    setSelectedMachine(data[0].id);
  }, []);

  // Real-time sensor updates (every 2 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setMachines((prev) => prev.map((m) => updateSensorData(m)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Calculate fleet stats
  const fleetStats: FleetStats = useMemo(() => {
    if (machines.length === 0)
      return {
        totalMachines: 0,
        healthyMachines: 0,
        warningMachines: 0,
        criticalMachines: 0,
        offlineMachines: 0,
        avgHealthScore: 0,
        totalAlerts: 0,
        criticalAlerts: 0,
        predictedFailures: 0,
        costSavings: 0,
        uptimePercent: 0,
        mtbf: 0,
      };

    const healthy = machines.filter((m) => m.status === 'healthy').length;
    const warning = machines.filter((m) => m.status === 'warning').length;
    const critical = machines.filter((m) => m.status === 'critical').length;
    const offline = machines.filter((m) => m.status === 'offline').length;
    const avgHealth = Math.round(
      machines.reduce((sum, m) => sum + m.healthScore, 0) / machines.length
    );
    const allAlerts = machines.flatMap((m) => m.alerts.filter((a) => !a.acknowledged));
    const criticalAlerts = allAlerts.filter((a) => a.type === 'critical').length;
    const predicted = machines.filter((m) => m.rul < 1000).length;

    return {
      totalMachines: machines.length,
      healthyMachines: healthy,
      warningMachines: warning,
      criticalMachines: critical,
      offlineMachines: offline,
      avgHealthScore: avgHealth,
      totalAlerts: allAlerts.length,
      criticalAlerts,
      predictedFailures: predicted,
      costSavings: 285000,
      uptimePercent: Math.round(((machines.length - offline) / machines.length) * 100 * 0.97),
      mtbf: 1250,
    };
  }, [machines]);

  const allAlerts = useMemo(
    () => machines.flatMap((m) => m.alerts),
    [machines]
  );

  const selectedMachineData = useMemo(
    () => machines.find((m) => m.id === selectedMachine),
    [machines, selectedMachine]
  );

  const handleAcknowledgeAlert = useCallback((alertId: string) => {
    setMachines((prev) =>
      prev.map((m) => ({
        ...m,
        alerts: m.alerts.map((a) =>
          a.id === alertId ? { ...a, acknowledged: true } : a
        ),
      }))
    );
  }, []);

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Fleet Overview Stats */}
      <FleetOverview stats={fleetStats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Machine Cards - Left */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider">
            Fleet Machines ({machines.length})
          </h3>
          <div className="space-y-3 max-h-[calc(100vh-320px)] overflow-y-auto pr-1">
            {machines.map((machine) => (
              <MachineCard
                key={machine.id}
                machine={machine}
                isSelected={selectedMachine === machine.id}
                onClick={() => setSelectedMachine(machine.id)}
              />
            ))}
          </div>
        </div>

        {/* Selected Machine Details - Right */}
        <div className="lg:col-span-2 space-y-4">
          {selectedMachineData && (
            <>
              <SensorCharts machine={selectedMachineData} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <RULGauge machine={selectedMachineData} />
                <ComponentHealthView
                  components={selectedMachineData.components}
                  machineName={selectedMachineData.name}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const renderFleet = () => (
    <div className="space-y-6">
      <FleetOverview stats={fleetStats} />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {machines.map((machine) => (
          <MachineCard
            key={machine.id}
            machine={machine}
            isSelected={selectedMachine === machine.id}
            onClick={() => {
              setSelectedMachine(machine.id);
              setCurrentPage('dashboard');
            }}
          />
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      {selectedMachineData ? (
        <>
          {/* Machine selector */}
          <div className="flex items-center gap-3 flex-wrap">
            {machines.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMachine(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedMachine === m.id
                    ? 'bg-yellow-500 text-gray-900'
                    : 'bg-gray-800 text-gray-400 hover:text-white border border-gray-700'
                }`}
              >
                {m.name.replace('JCB ', '')}
              </button>
            ))}
          </div>
          <SensorCharts machine={selectedMachineData} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <RULGauge machine={selectedMachineData} />
            <ComponentHealthView
              components={selectedMachineData.components}
              machineName={selectedMachineData.name}
            />
          </div>
        </>
      ) : (
        <p className="text-gray-500">Select a machine to view analytics</p>
      )}
    </div>
  );

  const renderMLInsights = () => <MLInsights machines={machines} />;

  const renderMaintenance = () => <MaintenanceHistory records={maintenanceRecords} />;

  const renderArchitecture = () => <IoTArchitecture />;

  const pageRenderers: Record<Page, () => React.ReactNode> = {
    dashboard: renderDashboard,
    fleet: renderFleet,
    analytics: renderAnalytics,
    'ml-insights': renderMLInsights,
    maintenance: renderMaintenance,
    architecture: renderArchitecture,
  };

  const pageTitle: Record<Page, string> = {
    dashboard: 'Dashboard',
    fleet: 'Fleet Monitor',
    analytics: 'Sensor Analytics',
    'ml-insights': 'ML Insights & Predictions',
    maintenance: 'Maintenance Records',
    architecture: 'System Architecture',
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Header
        alertCount={allAlerts.filter((a) => !a.acknowledged).length}
        criticalCount={allAlerts.filter((a) => a.type === 'critical' && !a.acknowledged).length}
        onToggleAlerts={() => setShowAlerts(!showAlerts)}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-[1600px] mx-auto">
            {/* Page Title */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white">{pageTitle[currentPage]}</h2>
              <p className="text-sm text-gray-500 mt-1">
                Real-time AI-powered monitoring • Data refreshes every 2 seconds
              </p>
            </div>

            {pageRenderers[currentPage]()}
          </div>
        </main>
      </div>

      {/* Alert Panel Overlay */}
      {showAlerts && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setShowAlerts(false)}
          />
          <AlertPanel
            alerts={allAlerts}
            onAcknowledge={handleAcknowledgeAlert}
            onClose={() => setShowAlerts(false)}
          />
        </>
      )}
    </div>
  );
}
