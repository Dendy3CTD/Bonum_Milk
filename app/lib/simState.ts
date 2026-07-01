export type AlertLevel = "ok" | "warn" | "alert";
export type UnsealStatus = "pending" | "approved" | "rejected" | "completed";

export interface UnsealRequest {
  requestedAt: string;
  requestedBy: "driver";
  status: UnsealStatus;
}

export interface Seal {
  id: number;
  code: string;
  broken: boolean;
  breakTime: string | null;
  breakKm: number | null;
  openedByDispatcher: boolean;
}

export interface Incident {
  id: number;
  time: string;
  type: "seal" | "temperature" | "shock" | "gps" | "battery" | "leak" | "system";
  message: string;
  severity: "warning" | "critical" | "info";
}

export interface TempSensor {
  id: number;
  label: string;
  status: "ok" | "error" | "offline";
}

export interface SimState {
  temperatureNow: number;
  temperatureRising: boolean;
  seals: Seal[];
  milkVolume: number;
  milkLeakDetected: boolean;
  shockDetected: boolean;
  shockG: number;
  gpsLost: boolean;
  batteryLow: boolean;
  batteryLevel: number;
  alertLevel: AlertLevel;
  alertMessage: string;
  unsealRequest: UnsealRequest | null;
  unsealApprovedAt: string | null;
  lastStmUpdate: string | null;
  stmOnline: boolean;
  incidents: Incident[];
  tempSensors: TempSensor[];
  powerOk: boolean;
  // Keep legacy fields for backward compatibility
  seal1Broken: boolean;
  seal1BreakTime: string | null;
  seal1BreakKm: number | null;
  seal1OpenedByDispatcher: boolean;
  seal2Broken: boolean;
  seal2BreakTime: string | null;
  seal2BreakKm: number | null;
}

export const DEFAULT_SEALS: Seal[] = [
  { id: 1, code: "0x4A2F", broken: false, breakTime: null, breakKm: null, openedByDispatcher: false },
  { id: 2, code: "0x8B3C", broken: false, breakTime: null, breakKm: null, openedByDispatcher: false },
  { id: 3, code: "0xC7E1", broken: false, breakTime: null, breakKm: null, openedByDispatcher: false },
  { id: 4, code: "0xF2A9", broken: false, breakTime: null, breakKm: null, openedByDispatcher: false },
  { id: 5, code: "0x3D8B", broken: false, breakTime: null, breakKm: null, openedByDispatcher: false },
];

export const DEFAULT_TEMP_SENSORS: TempSensor[] = [
  { id: 1, label: "Секция 1", status: "ok" },
  { id: 2, label: "Секция 2", status: "ok" },
  { id: 3, label: "Секция 3", status: "ok" },
  { id: 4, label: "Секция 4", status: "ok" },
];

export const DEFAULT_STATE: SimState = {
  temperatureNow: 3.1,
  temperatureRising: false,
  seals: DEFAULT_SEALS,
  milkVolume: 5000,
  milkLeakDetected: false,
  shockDetected: false,
  shockG: 0,
  gpsLost: false,
  batteryLow: false,
  batteryLevel: 87,
  alertLevel: "ok",
  alertMessage: "",
  unsealRequest: null,
  unsealApprovedAt: null,
  lastStmUpdate: null,
  stmOnline: false,
  incidents: [],
  tempSensors: DEFAULT_TEMP_SENSORS,
  powerOk: true,
  // Legacy
  seal1Broken: false,
  seal1BreakTime: null,
  seal1BreakKm: null,
  seal1OpenedByDispatcher: false,
  seal2Broken: false,
  seal2BreakTime: null,
  seal2BreakKm: null,
};
