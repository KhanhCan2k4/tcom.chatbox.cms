import type { AllowedSettingType } from "../api/setting-api";

/**
 * cast a string into its natural type
 * @param value
 * @returns AllowedSettingType
 */
export function castValue(value: string): AllowedSettingType {
  if (value.toLowerCase() === "true") return true;
  if (value.toLowerCase() === "false") return false;
  if (!isNaN(Number(value)) && value.trim() !== "") {
    return Number(value);
  }

  return value;
}
