"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiCheck, FiLoader, FiSend } from "react-icons/fi";
import { useLeadForm, type SubmitResult } from "@/hooks/useLeadForm";
import FormField from "@/components/ui/FormField";

// ─── Props ────────────────────────────────────────────

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SuccessStateProps {
  onClose: () => void;
}

interface LeadFormContentProps {
  submit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isSubmitting: boolean;
  submitResult: SubmitResult;
  errors: Record<string, { message?: string }>;
  register: ReturnType<typeof useLeadForm>["form"]["register"];
}

// ─── Animation Variants ───────────────────────────────

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    y: 20,
    scale: 0.97,
    transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

// ─── Sub-components ───────────────────────────────────

/** Success confirmation state shown after form submission */
function SuccessState({ onClose }: SuccessStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center py-8 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-editorial-sage/20"
      >
        <FiCheck className="h-8 w-8 text-editorial-sage" />
      </motion.div>
      <h3 className="mt-5 font-serif text-2xl font-medium text-editorial-charcoal">
        Thank You!
      </h3>
      <p className="mt-2 text-sm text-editorial-stone">
        We&apos;ve received your request. Our team will reach out within 24 hours.
      </p>
      <button
        type="button"
        onClick={onClose}
        className="mt-6 rounded-full bg-editorial-charcoal px-6 py-2.5 text-sm font-medium text-editorial-warm transition-all duration-200 hover:bg-editorial-stone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editorial-muted-blue"
      >
        Close
      </button>
    </motion.div>
  );
}

/** Lead capture form with name, email, and company fields */
function LeadFormContent({
  submit,
  isSubmitting,
  submitResult,
  errors,
  register,
}: LeadFormContentProps) {
  const hasGlobalError = submitResult.status === "error" || submitResult.status === "rate_limited";

  return (
    <>
      {/* Header */}
      <div className="mb-6">
        <h2 className="font-serif text-2xl font-medium text-editorial-charcoal">
          Request a Demo
        </h2>
        <p className="mt-1.5 text-sm text-editorial-stone">
          Fill in your details and our team will get back to you within 24 hours.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={submit} noValidate className="space-y-5">
        <FormField
          label="Name"
          id="lead-name"
          type="text"
          placeholder="Jane Smith"
          error={errors.name?.message}
          disabled={isSubmitting}
          autoComplete="name"
          {...register("name")}
        />

        <FormField
          label="Email"
          id="lead-email"
          type="email"
          placeholder="jane@company.com"
          error={errors.email?.message}
          disabled={isSubmitting}
          autoComplete="email"
          {...register("email")}
        />

        <FormField
          label="Company"
          id="lead-company"
          type="text"
          placeholder="Acme Corp"
          error={errors.company?.message}
          disabled={isSubmitting}
          autoComplete="organization"
          {...register("company")}
        />

        {/* Global error banner */}
        {hasGlobalError && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl bg-red-50 px-4 py-3"
          >
            <p className="text-xs text-red-600">
              {submitResult.status === "rate_limited"
                ? submitResult.message
                : submitResult.message}
            </p>
          </motion.div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-editorial-charcoal px-6 py-3 text-sm font-medium text-editorial-warm transition-all duration-200 hover:bg-editorial-stone disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editorial-muted-blue"
        >
          {isSubmitting ? (
            <>
              <FiLoader className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting...
            </>
          ) : (
            <>
              <FiSend className="h-4 w-4" aria-hidden="true" />
              Submit Request
            </>
          )}
        </button>

        <p className="text-center text-xs text-editorial-stone/60">
          We&apos;ll never share your information. By submitting, you agree to our{" "}
          <a href="#" className="underline hover:text-editorial-charcoal">
            Privacy Policy
          </a>
          .
        </p>
      </form>
    </>
  );
}

// ─── Main Component ───────────────────────────────────

export default function LeadCaptureModal({ isOpen, onClose }: LeadCaptureModalProps) {
  const { form, submitResult, submit, resetForm, isSubmitting } = useLeadForm();
  const {
    register,
    formState: { errors },
  } = form;

  const isSuccess = submitResult.status === "success";

  // ── Keyboard & body scroll lock ──

  const handleClose = useCallback(() => {
    resetForm();
    onClose();
  }, [resetForm, onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Request a demo"
        >
          {/* Backdrop */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Modal Panel */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-lg rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-8 shadow-xl md:p-10"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-editorial-stone transition-colors hover:bg-editorial-ivory hover:text-editorial-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editorial-muted-blue"
              aria-label="Close modal"
            >
              <FiX className="h-4 w-4" />
            </button>

            {isSuccess ? (
              <SuccessState onClose={handleClose} />
            ) : (
              <LeadFormContent
                submit={submit}
                isSubmitting={isSubmitting}
                submitResult={submitResult}
                errors={errors}
                register={register}
              />
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
