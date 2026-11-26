/**
 * Validated public environment. Fails fast with a readable message instead of
 * letting every request fail silently when the API URL is missing.
 */
function required(name: string, value: string | undefined): string {
  if (!value || !value.trim()) {
    throw new Error(
      `Missing environment variable ${name}. Add it to .env (see README).`,
    );
  }
  return value;
}

export const env = {
  // NEXT_PUBLIC_* values must be referenced statically so Next can inline them.
  backendApiUrl: required(
    "NEXT_PUBLIC_BACKEND_API_URL",
    process.env.NEXT_PUBLIC_BACKEND_API_URL,
  ),
};
