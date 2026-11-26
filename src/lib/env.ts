/**
 * Public environment, validated lazily.
 *
 * Validation happens the first time a value is read (i.e. on the first API
 * request), not when the module is imported. Importing at build time must not
 * fail, because Next prerenders pages while `NEXT_PUBLIC_*` variables may not
 * be configured yet. Set the variable in Vercel (Project Settings ->
 * Environment Variables) so it is also inlined into the client bundle.
 */
export function getBackendApiUrl(): string {
  // NEXT_PUBLIC_* values must be referenced statically so Next can inline them.
  const value = process.env.NEXT_PUBLIC_BACKEND_API_URL;

  if (!value || !value.trim()) {
    throw new Error(
      "Missing environment variable NEXT_PUBLIC_BACKEND_API_URL. Add it to .env or to your hosting provider's environment variables (see README).",
    );
  }

  return value;
}
