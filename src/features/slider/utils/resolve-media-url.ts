const backendUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;

/** Resolve relative media paths returned by the backend against its host. */
export function resolveMediaUrl(mediaUrl: string | null | undefined): string {
  const value = (mediaUrl ?? "").trim();
  if (!value || value.startsWith("data:") || value.startsWith("blob:")) {
    return value;
  }

  try {
    const baseUrl = backendUrl
      ? `${new URL(backendUrl).origin}/`
      : window.location.origin;
    return new URL(value, baseUrl).toString();
  } catch {
    return value;
  }
}

/**
 * Candidate URLs for a slider media file, best guess first. Laravel stores
 * uploads under `/storage/`, so when the API returns a bare relative path we
 * also try that location (the image component falls through the list on error).
 */
export function resolveMediaCandidates(
  mediaUrl: string | null | undefined,
): string[] {
  const value = (mediaUrl ?? "").trim();
  if (!value) return [];

  const primary = resolveMediaUrl(value);
  const isAbsolute = /^(https?:|data:|blob:|\/\/)/i.test(value);
  if (isAbsolute) return [primary];

  const relative = value.replace(/^\/+/, "");
  const candidates = [primary];

  if (!relative.startsWith("storage/")) {
    candidates.push(resolveMediaUrl(`storage/${relative}`));
  }

  return Array.from(new Set(candidates));
}
