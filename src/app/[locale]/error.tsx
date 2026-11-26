"use client";

import Error from "@/components/shared/error/Error";

type SharedErrorProps = {
  /** Explicit message, used when a page renders this component itself. */
  message?: string;
  /** Provided by Next.js when this file acts as the route error boundary. */
  error?: globalThis.Error & { digest?: string };
};

/**
 * The single error screen of the app. It is both Next's route error boundary
 * (`error.tsx`) and the component pages render when a query fails.
 */
export default function StaffError({ message, error }: SharedErrorProps) {
  return <Error message={message ?? error?.message ?? ""} />;
}
