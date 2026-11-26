import axios from "axios";

import { toast } from "@/components/ui/toast";

export function notifySuccess(description: string) {
  toast.add({ type: "success", description, priority: "high" });
}

export function notifyError(description: string) {
  toast.add({ type: "error", description, priority: "high" });
}

/** Pulls the most useful message out of an API error, falling back to `fallback`. */
export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const data: unknown = error.response?.data;

    if (typeof data === "string" && data.trim()) return data;

    if (data && typeof data === "object") {
      const body = data as {
        message?: unknown;
        detail?: unknown;
        errors?: Record<string, unknown>;
      };

      if (body.errors && typeof body.errors === "object") {
        for (const value of Object.values(body.errors)) {
          const first = Array.isArray(value) ? value[0] : value;
          if (typeof first === "string" && first) return first;
        }
      }

      if (typeof body.message === "string" && body.message) return body.message;
      if (typeof body.detail === "string" && body.detail) return body.detail;
    }
  }

  return fallback;
}
