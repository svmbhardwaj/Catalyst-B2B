"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

// ─── Types ────────────────────────────────────────────

export interface UseRedirectAfterSubmitOptions {
  /** URL of the API endpoint to POST form data to */
  endpoint?: string;
  /** Route path to navigate to on successful submission */
  successRoute?: string;
}

export type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success" }
  | { status: "error"; message: string };

export interface UseRedirectAfterSubmitReturn {
  /** Submit form data — fires the fetch and redirects on success */
  submitAndRedirect: (data: Record<string, unknown>) => Promise<void>;
  /** Current submission lifecycle status */
  state: SubmitState;
  /** Reset submission state back to idle */
  reset: () => void;
  /** True while the request is in-flight */
  isPending: boolean;
}

// ─── Hook ─────────────────────────────────────────────

/**
 * Custom hook that submits form data to an API endpoint and
 * programmatically redirects to a success page using Next.js `useRouter`.
 *
 * @example
 * ```tsx
 * const { submitAndRedirect, state, isPending } = useRedirectAfterSubmit();
 *
 * const handleSubmit = async (formData) => {
 *   await submitAndRedirect(formData);
 * };
 *
 * if (state.status === "success") {
 *   // Redirect has already been called
 *   return <p>Redirecting...</p>;
 * }
 * ```
 */
export function useRedirectAfterSubmit(
  options: UseRedirectAfterSubmitOptions = {}
): UseRedirectAfterSubmitReturn {
  const { endpoint = "/api/lead", successRoute = "/success" } = options;
  const router = useRouter();
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  const submitAndRedirect = useCallback(
    async (data: Record<string, unknown>) => {
      setState({ status: "loading" });

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          setState({ status: "success" });
          // Programmatic redirect to the success page
          router.push(successRoute);
        } else {
          const body = await response.json().catch(() => null);
          setState({
            status: "error",
            message:
              body?.message ?? `Request failed with status ${response.status}`,
          });
        }
      } catch (err) {
        setState({
          status: "error",
          message:
            err instanceof Error
              ? err.message
              : "Network error. Please check your connection.",
        });
      }
    },
    [endpoint, successRoute, router]
  );

  const reset = useCallback(() => {
    setState({ status: "idle" });
  }, []);

  return {
    submitAndRedirect,
    state,
    reset,
    isPending: state.status === "loading",
  };
}
