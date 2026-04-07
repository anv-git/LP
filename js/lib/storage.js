export const STORAGE_PREFIX = "edtech_";

export const ACTIVITY_STORAGE_KEYS = {
  discursive: STORAGE_PREFIX + "discursive",
  objective: STORAGE_PREFIX + "objective",
};

export function safeParse(json, fallback) {
  try {
    return json ? JSON.parse(json) : fallback;
  } catch (e) {
    return fallback;
  }
}
