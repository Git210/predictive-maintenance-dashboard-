import { SensorReading, MachineStatus, Alert, ComponentHealth, MaintenanceRecord } from '../types';

// Simulate realistic sensor data with anomaly injection
function generateSensorReading(
  baseTemp: number,
  baseVibration: number,
  basePressure: number,
  anomalyFactor: number = 0
): SensorReading {
  const now = Date.now();
  const noise = () => (Math.random() - 0.5) * 2;
  const anomaly = anomalyFactor > 0 ? anomalyFactor * (0.5 + Math.random() * 0.5) : 0;

  return {
    timestamp: now,
    temperature: baseTemp + noise() * 5 + anomaly * 15,
    vibration: baseVibration + noise() * 0.5 + anomaly * 3,
    hydraulicPressure: basePressure + noise() * 10 + anomaly * -20,
    oilLevel: Math.max(20, 85 + noise() * 5 - anomaly * 25),
    rpm: 1800 + noise() * 100 + anomaly * -200,
    bearingTemp: baseTemp - 10 + noise() * 3 + anomaly * 20,
    coolantTemp: 75 + noise() * 5 + anomaly * 10,
    fuelConsumption: 12 + noise() * 2 + anomaly * 5,
  };
}

function generateComponentHealth(anomalyFactor: number): ComponentHealth[] {
  const components = [
    { name: 'Engine', baseHealth: 92 },
    { name: 'Hydraulic System', baseHealth: 88 },
    { name: 'Bearings', baseHealth: 85 },
    { name: 'Transmission', baseHealth: 90 },
    { name: 'Cooling System', baseHealth: 87 },
    { name: 'Fuel System', baseHealth: 94 },
    { name: 'Electrical System', baseHealth: 91 },
    { name: 'Boom & Arm', baseHealth: 89 },
  ];

  return components.map((comp) => {
    const health = Math.max(5, Math.min(100, comp.baseHealth - anomalyFactor * (20 + Math.random() * 30)));
    const status: ComponentHealth['status'] =
      health >= 80 ? 'good' : health >= 60 ? 'fair' : health >= 30 ? 'poor' : 'critical';

    const daysToFailure = Math.max(1, Math.round((health / 100) * 365));
    const failureDate = new Date();
    failureDate.setDate(failureDate.getDate() + daysToFailure);

    const inspectionDate = new Date();
    inspectionDate.setDate(inspectionDate.getDate() - Math.round(Math.random() * 30));

    return {
      name: comp.name,
      health: Math.round(health),
      status,
      lastInspection: inspectionDate.toISOString().split('T')[0],
      predictedFailure: failureDate.toISOString().split('T')[0],
      rul: daysToFailure * 8, // Convert to operating hours
    };
  });
}

function generateAlerts(machine: Partial<MachineStatus>, sensors: SensorReading): Alert[] {
  const alerts: Alert[] = [];
  const now = Date.now();

  if (sensors.temperature > 95) {
    alerts.push({
      id: `alert-${machine.id}-temp-${now}`,
      machineId: machine.id!,
      machineName: machine.name!,
      type: sensors.temperature > 105 ? 'critical' : 'warning',
      title: sensors.temperature > 105 ? 'Engine Overheating!' : 'High Temperature Warning',
      message: `Engine temperature at ${sensors.temperature.toFixed(1)}°C exceeds ${sensors.temperature > 105 ? 'critical' : 'warning'} threshold`,
      timestamp: now - Math.random() * 3600000,
      acknowledged: false,
      sensor: 'temperature',
      value: sensors.temperature,
      threshold: sensors.temperature > 105 ? 105 : 95,
    });
  }

  if (sensors.vibration > 4.5) {
    alerts.push({
      id: `alert-${machine.id}-vib-${now}`,
      machineId: machine.id!,
      machineName: machine.name!,
      type: sensors.vibration > 6 ? 'critical' : 'warning',
      title: sensors.vibration > 6 ? 'Extreme Vibration Detected!' : 'Abnormal Vibration',
      message: `Vibration level at ${sensors.vibration.toFixed(2)} mm/s exceeds safe operating range`,
      timestamp: now - Math.random() * 3600000,
      acknowledged: false,
      sensor: 'vibration',
      value: sensors.vibration,
      threshold: sensors.vibration > 6 ? 6 : 4.5,
    });
  }

  if (sensors.hydraulicPressure < 180) {
    alerts.push({
      id: `alert-${machine.id}-hyd-${now}`,
      machineId: machine.id!,
      machineName: machine.name!,
      type: sensors.hydraulicPressure < 150 ? 'critical' : 'warning',
      title: sensors.hydraulicPressure < 150 ? 'Hydraulic System Failure Risk!' : 'Low Hydraulic Pressure',
      message: `Hydraulic pressure dropped to ${sensors.hydraulicPressure.toFixed(1)} bar`,
      timestamp: now - Math.random() * 3600000,
      acknowledged: false,
      sensor: 'hydraulicPressure',
      value: sensors.hydraulicPressure,
      threshold: sensors.hydraulicPressure < 150 ? 150 : 180,
    });
  }

  if (sensors.oilLevel < 50) {
    alerts.push({
      id: `alert-${machine.id}-oil-${now}`,
      machineId: machine.id!,
      machineName: machine.name!,
      type: sensors.oilLevel < 30 ? 'critical' : 'warning',
      title: sensors.oilLevel < 30 ? 'Critical Oil Level!' : 'Low Oil Level Warning',
      message: `Oil level at ${sensors.oilLevel.toFixed(1)}% - immediate attention required`,
      timestamp: now - Math.random() * 3600000,
      acknowledged: false,
      sensor: 'oilLevel',
      value: sensors.oilLevel,
      threshold: sensors.oilLevel < 30 ? 30 : 50,
    });
  }

  if (sensors.bearingTemp > 85) {
    alerts.push({
      id: `alert-${machine.id}-bear-${now}`,
      machineId: machine.id!,
      machineName: machine.name!,
      type: sensors.bearingTemp > 100 ? 'critical' : 'warning',
      title: 'Bearing Temperature High',
      message: `Bearing temperature at ${sensors.bearingTemp.toFixed(1)}°C indicates potential bearing wear`,
      timestamp: now - Math.random() * 3600000,
      acknowledged: false,
      sensor: 'bearingTemp',
      value: sensors.bearingTemp,
      threshold: sensors.bearingTemp > 100 ? 100 : 85,
    });
  }

  return alerts;
}

// Calculate health score using weighted sensor analysis (simulating ML model)
function calculateHealthScore(sensors: SensorReading): number {
  let score = 100;

  // Temperature impact (weight: 25%)
  if (sensors.temperature > 85) score -= ((sensors.temperature - 85) / 30) * 25;
  // Vibration impact (weight: 25%)
  if (sensors.vibration > 3) score -= ((sensors.vibration - 3) / 5) * 25;
  // Hydraulic pressure impact (weight: 20%)
  if (sensors.hydraulicPressure < 200) score -= ((200 - sensors.hydraulicPressure) / 60) * 20;
  // Oil level impact (weight: 15%)
  if (sensors.oilLevel < 70) score -= ((70 - sensors.oilLevel) / 50) * 15;
  // Bearing temp impact (weight: 15%)
  if (sensors.bearingTemp > 75) score -= ((sensors.bearingTemp - 75) / 35) * 15;

  return Math.max(0, Math.min(100, Math.round(score)));
}

// Calculate Remaining Useful Life (simulating ML prediction)
function calculateRUL(healthScore: number, operatingHours: number): number {
  const baseRUL = 5000; // Base hours until maintenance
  const degradationRate = (100 - healthScore) / 100;
  const ageFactor = Math.min(1, operatingHours / 10000);
  const rul = baseRUL * (1 - degradationRate * 0.8) * (1 - ageFactor * 0.3);
  return Math.max(10, Math.round(rul));
}

const machineConfigs = [
  {
    id: 'JCB-3CX-001',
    name: 'JCB 3CX Backhoe',
    model: '3CX Super',
    location: 'Mumbai Highway Project',
    operatingHours: 4520,
    anomalyFactor: 0,
    baseTemp: 82,
    baseVibration: 2.5,
    basePressure: 210,
  },
  {
    id: 'JCB-220X-002',
    name: 'JCB 220X Excavator',
    model: '220X LC',
    location: 'Delhi Metro Site',
    operatingHours: 6800,
    anomalyFactor: 0.6,
    baseTemp: 88,
    baseVibration: 3.8,
    basePressure: 195,
  },
  {
    id: 'JCB-455ZX-003',
    name: 'JCB 455ZX Loader',
    model: '455ZX',
    location: 'Bangalore IT Park',
    operatingHours: 3200,
    anomalyFactor: 0.15,
    baseTemp: 80,
    baseVibration: 2.8,
    basePressure: 215,
  },
  {
    id: 'JCB-205T-004',
    name: 'JCB 205T Telehandler',
    model: '205T',
    location: 'Chennai Port',
    operatingHours: 8900,
    anomalyFactor: 0.9,
    baseTemp: 95,
    baseVibration: 5.2,
    basePressure: 175,
  },
  {
    id: 'JCB-110-005',
    name: 'JCB 110 Compactor',
    model: 'VM110',
    location: 'Pune Expressway',
    operatingHours: 2100,
    anomalyFactor: 0,
    baseTemp: 78,
    baseVibration: 2.2,
    basePressure: 220,
  },
  {
    id: 'JCB-305-006',
    name: 'JCB 305 Excavator',
    model: 'JS305',
    location: 'Hyderabad Flyover',
    operatingHours: 5500,
    anomalyFactor: 0.35,
    baseTemp: 85,
    baseVibration: 3.2,
    basePressure: 205,
  },
];

export function generateMachineData(): MachineStatus[] {
  return machineConfigs.map((config) => {
    const sensors = generateSensorReading(
      config.baseTemp,
      config.baseVibration,
      config.basePressure,
      config.anomalyFactor
    );

    const healthScore = calculateHealthScore(sensors);
    const rul = calculateRUL(healthScore, config.operatingHours);
    const alerts = generateAlerts(config, sensors);
    const components = generateComponentHealth(config.anomalyFactor);

    const status: MachineStatus['status'] =
      healthScore >= 80
        ? 'healthy'
        : healthScore >= 55
        ? 'warning'
        : healthScore >= 20
        ? 'critical'
        : 'offline';

    // Generate historical sensor data (last 24 readings)
    const history: SensorReading[] = [];
    for (let i = 23; i >= 0; i--) {
      const historicalReading = generateSensorReading(
        config.baseTemp,
        config.baseVibration,
        config.basePressure,
        config.anomalyFactor * (0.7 + (24 - i) * 0.013)
      );
      historicalReading.timestamp = Date.now() - i * 3600000;
      history.push(historicalReading);
    }
    history.push(sensors);

    const lastServiceDate = new Date();
    lastServiceDate.setDate(lastServiceDate.getDate() - Math.round(30 + Math.random() * 60));
    const nextServiceDate = new Date();
    nextServiceDate.setDate(nextServiceDate.getDate() + Math.round(rul / 8));

    return {
      id: config.id,
      name: config.name,
      model: config.model,
      location: config.location,
      operatingHours: config.operatingHours + Math.round(Math.random() * 10),
      lastService: lastServiceDate.toISOString().split('T')[0],
      nextService: nextServiceDate.toISOString().split('T')[0],
      status,
      healthScore,
      rul,
      sensors,
      sensorHistory: history,
      alerts,
      components,
    };
  });
}

export function updateSensorData(machine: MachineStatus): MachineStatus {
  const config = machineConfigs.find((c) => c.id === machine.id);
  if (!config) return machine;

  // Add slight time-based drift to anomaly factor
  const timeDrift = Math.sin(Date.now() / 30000) * 0.1;
  const currentAnomaly = Math.max(0, config.anomalyFactor + timeDrift);

  const newSensors = generateSensorReading(
    config.baseTemp,
    config.baseVibration,
    config.basePressure,
    currentAnomaly
  );

  const healthScore = calculateHealthScore(newSensors);
  const rul = calculateRUL(healthScore, machine.operatingHours);
  const newAlerts = generateAlerts(machine, newSensors);

  const status: MachineStatus['status'] =
    healthScore >= 80
      ? 'healthy'
      : healthScore >= 55
      ? 'warning'
      : healthScore >= 20
      ? 'critical'
      : 'offline';

  const updatedHistory = [...machine.sensorHistory.slice(-24), newSensors];

  return {
    ...machine,
    sensors: newSensors,
    sensorHistory: updatedHistory,
    healthScore,
    rul,
    status,
    alerts: [...newAlerts, ...machine.alerts.filter((a) => a.acknowledged)].slice(0, 20),
    operatingHours: machine.operatingHours + 0.05,
  };
}

export function generateMaintenanceRecords(): MaintenanceRecord[] {
  return [
    {
      id: 'MR-001',
      machineId: 'JCB-220X-002',
      machineName: 'JCB 220X Excavator',
      type: 'predictive',
      description: 'Bearing replacement predicted by AI model - vibration anomaly detected 48hrs before failure',
      date: '2025-01-15',
      cost: 12500,
      downtime: 4,
      technician: 'Rajesh Kumar',
      status: 'completed',
    },
    {
      id: 'MR-002',
      machineId: 'JCB-205T-004',
      machineName: 'JCB 205T Telehandler',
      type: 'predictive',
      description: 'Hydraulic seal replacement - pressure drop pattern identified by ML algorithm',
      date: '2025-01-22',
      cost: 8200,
      downtime: 6,
      technician: 'Amit Singh',
      status: 'scheduled',
    },
    {
      id: 'MR-003',
      machineId: 'JCB-3CX-001',
      machineName: 'JCB 3CX Backhoe',
      type: 'preventive',
      description: 'Routine 500-hour service - oil change, filter replacement, general inspection',
      date: '2025-01-10',
      cost: 5500,
      downtime: 3,
      technician: 'Suresh Patel',
      status: 'completed',
    },
    {
      id: 'MR-004',
      machineId: 'JCB-305-006',
      machineName: 'JCB 305 Excavator',
      type: 'corrective',
      description: 'Emergency engine repair - coolant leak caused overheating',
      date: '2024-12-28',
      cost: 45000,
      downtime: 18,
      technician: 'Vikram Sharma',
      status: 'completed',
    },
    {
      id: 'MR-005',
      machineId: 'JCB-455ZX-003',
      machineName: 'JCB 455ZX Loader',
      type: 'predictive',
      description: 'Transmission fluid change - degradation pattern detected via sensor analysis',
      date: '2025-02-01',
      cost: 7800,
      downtime: 2,
      technician: 'Pradeep Joshi',
      status: 'scheduled',
    },
    {
      id: 'MR-006',
      machineId: 'JCB-205T-004',
      machineName: 'JCB 205T Telehandler',
      type: 'predictive',
      description: 'Engine cooling system overhaul - thermal pattern analysis indicates imminent failure',
      date: '2025-02-05',
      cost: 22000,
      downtime: 8,
      technician: 'Rajesh Kumar',
      status: 'in-progress',
    },
  ];
}
