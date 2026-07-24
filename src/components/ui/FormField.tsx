"use client";

import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────

type InputAttributes = InputHTMLAttributes<HTMLInputElement>;
type TextareaAttributes = TextareaHTMLAttributes<HTMLTextAreaElement>;

interface FormFieldBaseProps {
  /** Input label displayed above the field */
  label: string;
  /** Unique ID for both the label's `htmlFor` and the input's `id` */
  id: string;
  /** Error message to display below the field */
  error?: string;
  /** Help text displayed below the field (hidden when error is shown) */
  helpText?: string;
  /** Additional wrapper className */
  className?: string;
}

type FormFieldInputProps = FormFieldBaseProps & {
  as?: "input";
} & InputAttributes;

type FormFieldTextareaProps = FormFieldBaseProps & {
  as: "textarea";
} & TextareaAttributes;

type FormFieldProps = FormFieldInputProps | FormFieldTextareaProps;

// ─── Component ────────────────────────────────────────

/**
 * Reusable form field with label, input/textarea, error, and help text.
 *
 * @example
 * ```tsx
 * <FormField
 *   label="Email"
 *   id="email"
 *   type="email"
 *   placeholder="you@company.com"
 *   error={errors.email?.message}
 *   {...register("email")}
 * />
 * ```
 */
export const FormField = forwardRef<HTMLInputElement | HTMLTextAreaElement, FormFieldProps>(
  (props, ref) => {
    const { label, id, error, helpText, className, as = "input", ...rest } = props;
    const hasError = Boolean(error);

    const inputClasses = cn(
      "w-full rounded-xl border px-4 py-2.5 text-sm text-editorial-charcoal",
      "placeholder:text-editorial-stone/50",
      "transition-all duration-200",
      "focus:outline-none focus:ring-1",
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-400"
        : "border-editorial-clay/60 focus:border-editorial-muted-blue focus:ring-editorial-muted-blue",
      "disabled:cursor-not-allowed disabled:opacity-60 disabled:bg-editorial-ivory"
    );

    return (
      <div className={cn("space-y-1.5", className)}>
        <label
          htmlFor={id}
          className="block text-sm font-medium text-editorial-charcoal"
        >
          {label}
        </label>

        {as === "textarea" ? (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            id={id}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${id}-error` : helpText ? `${id}-help` : undefined}
            className={cn(inputClasses, "min-h-[100px] resize-y")}
            {...(rest as TextareaAttributes)}
          />
        ) : (
          <input
            ref={ref as React.Ref<HTMLInputElement>}
            id={id}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${id}-error` : helpText ? `${id}-help` : undefined}
            className={inputClasses}
            {...(rest as InputAttributes)}
          />
        )}

        {/* Error message */}
        {hasError && (
          <p id={`${id}-error`} className="text-xs text-red-500" role="alert">
            {error}
          </p>
        )}

        {/* Help text (only when no error) */}
        {!hasError && helpText && (
          <p id={`${id}-help`} className="text-xs text-editorial-stone/60">
            {helpText}
          </p>
        )}
      </div>
    );
  }
);

FormField.displayName = "FormField";

export default FormField;
