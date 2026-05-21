export interface SensorReading {
  timestamp: number;
  temperature: number;
  vibration: number;
  hydraulicPressure: number;
  oilLevel: number;
  rpm: number;
  bearingTemp: number;
  coolantTemp: number;
  fuelConsumption: number;
}

export interface MachineStatus {
  id: string;
  name: string;
  model: string;
  location: string;
  operatingHours: number;
  lastService: string;
  nextService: string;
  status: 'healthy' | 'warning' | 'critical' | 'offline';
  healthScore: number;
  rul: number; // Remaining Useful Life in hours
  sensors: SensorReading;
  sensorHistory: SensorReading[];
  alerts: Alert[];
  components: ComponentHealth[];
}

export interface Alert {
  id: string;
  machineId: string;
  machineName: string;
  type: 'info' | 'warning' | 'critical';
  title: string;
  message: string;
  timestamp: number;
  acknowledged: boolean;
  sensor: string;
  value: number;
  threshold: number;
}

export interface ComponentHealth {
  name: string;
  health: number;
  status: 'good' | 'fair' | 'poor' | 'critical';
  lastInspection: string;
  predictedFailure: string;
  rul: number;
}

export interface MaintenanceRecord {
  id: string;
  machineId: string;
  machineName: string;
  type: 'preventive' | 'corrective' | 'predictive';
  description: string;
  date: string;
  cost: number;
  downtime: number;
  technician: string;
  status: 'scheduled' | 'in-progress' | 'completed';
}

export interface FleetStats {
  totalMachines: number;
  healthyMachines: number;
  warningMachines: number;
  criticalMachines: number;
  offlineMachines: number;
  avgHealthScore: number;
  totalAlerts: number;
  criticalAlerts: number;
  predictedFailures: number;
  costSavings: number;
  uptimePercent: number;
  mtbf: number; // Mean Time Between Failures
}
