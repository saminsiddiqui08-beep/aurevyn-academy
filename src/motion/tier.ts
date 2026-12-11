export type MotionTier = "full" | "lite" | "static";

export type TierSignals = {
  reducedMotion: boolean;
  saveData?: boolean;
  deviceMemory?: number;
  hardwareConcurrency?: number;
  webgl: boolean;
  frameMs?: number;
};

export function pickTier(signals: TierSignals): MotionTier {
  if (signals.reducedMotion) return "static";
  if (signals.saveData) return "lite";
  if (signals.deviceMemory !== undefined && signals.deviceMemory <= 4) return "lite";
  if (signals.hardwareConcurrency !== undefined && signals.hardwareConcurrency <= 4) return "lite";
  if (!signals.webgl) return "lite";
  if (signals.frameMs !== undefined && signals.frameMs > 22) return "lite";
  return "full";
}
