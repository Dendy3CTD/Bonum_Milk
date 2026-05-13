export type AlertLevel = "ok" | "warn" | "alert";

export type UnsealStatus = "pending" | "approved" | "rejected" | "completed";

export interface UnsealRequest {
  requestedAt: string;
  requestedBy: "driver";
  status: UnsealStatus;
}

export interface SimState {
  temperatureNow: number;
  temperatureRising: boolean;
  seal1Broken: boolean;
  seal1BreakTime: string | null;
  seal1BreakKm: number | null;
  seal2Broken: boolean;
  seal2BreakTime: string | null;
  seal2BreakKm: number | null;
  milkVolume: number;
  milkLeakDetected: boolean;
  shockDetected: boolean;
  shockG: number;
  gpsLost: boolean;
  batteryLow: boolean;
  batteryLevel: number;
  alertLevel: AlertLevel;
  alertMessage: string;
  // Распломбировка с двойным подтверждением (Блок B)
  unsealRequest: UnsealRequest | null;
  unsealApprovedAt: string | null;
  seal1OpenedByDispatcher: boolean;
  // Телеметрия от STM32 (Блок A)
  lastStmUpdate: string | null;
  stmOnline: boolean;
}

export const DEFAULT_STATE: SimState = {
  temperatureNow: 3.1,
  temperatureRising: false,
  seal1Broken: false,
  seal1BreakTime: null,
  seal1BreakKm: null,
  seal2Broken: false,
  seal2BreakTime: null,
  seal2BreakKm: null,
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
  seal1OpenedByDispatcher: false,
  lastStmUpdate: null,
  stmOnline: false,
};
