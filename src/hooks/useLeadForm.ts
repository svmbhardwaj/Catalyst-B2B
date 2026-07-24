"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LeadSchema, type LeadFormData } from "@/validators/lead";

export type SubmitResult =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success" }
  | { status: "error"; message: string }
  | { status: "rate_limited"; message: string };

export interface UseLeadFormReturn {
  /** react-hook-form methods (register, formState, handleSubmit, reset, setError) */
  form: ReturnType<typeof useForm<LeadFormData>>;
  /** Current submission lifecycle status */
  submitResult: SubmitResult;
  /** Submit the form to POST /api/lead (wrapped in react-hook-form's handleSubmit) */
  submit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  /** Reset form fields and submission status back to idle */
  resetForm: () => void;
  /** True while a submission is in-flight */
  isSubmitting: boolean;
}

/**
 * Headless hook for lead-capture form management.
 *
 * Returns react-hook-form methods and a `submit` callback — no UI markup.
 * Handles Zod validation, API submission, loading/success/error states,
 * and in-place field errors from the server (422 / 400).
 */
export function useLeadForm(): UseLeadFormReturn {
  const [submitResult, setSubmitResult] = useState<SubmitResult>({
    status: "idle",
  });

  const form = useForm<LeadFormData>({
    resolver: zodResolver(LeadSchema),
    defaultValues: { name: "", email: "", company: "" },
    mode: "onTouched",
  });

  const submit = useCallback(
    async (data: LeadFormData) => {
      setSubmitResult({ status: "loading" });

      try {
        const response = await fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        const body = await response.json();

        switch (response.status) {
          case 201:
          case 200: {
            setSubmitResult({ status: "success" });
            return;
          }

          case 400: {
            // Validation errors — map to form fields
            if (body.errors) {
              for (const [field, messages] of Object.entries(body.errors)) {
                if (Array.isArray(messages) && messages.length > 0) {
                  form.setError(field as keyof LeadFormData, {
                    message: messages[0] as string,
                  });
                }
              }
            }
            setSubmitResult({
              status: "error",
              message: body.message ?? "Validation failed.",
            });
            return;
          }

          case 409: {
            setSubmitResult({
              status: "error",
              message: body.message ?? "A lead with this email already exists.",
            });
            return;
          }

          case 429: {
            setSubmitResult({
              status: "rate_limited",
              message:
                body.message ??
                "Too many requests. Please wait a moment and try again.",
            });
            return;
          }

          default: {
            setSubmitResult({
              status: "error",
              message: body.message ?? "Something went wrong. Please try again.",
            });
            return;
          }
        }
      } catch (err) {
        setSubmitResult({
          status: "error",
          message:
            err instanceof Error
              ? err.message
              : "Network error. Please check your connection.",
        });
      }
    },
    [form]
  );

  const resetForm = useCallback(() => {
    form.reset({ name: "", email: "", company: "" });
    form.clearErrors();
    setSubmitResult({ status: "idle" });
  }, [form]);

  return {
    form,
    submitResult,
    submit: form.handleSubmit(submit),
    resetForm,
    isSubmitting: submitResult.status === "loading",
  };
}
