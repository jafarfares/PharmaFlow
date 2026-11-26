import type { Governorate } from "@/features/governorate/types/get-all-governorates";

export function isGovernorateVisible(visible: Governorate["visible"]): boolean {
  return visible === true || visible === 1 || visible === "1" || visible === "true";
}
