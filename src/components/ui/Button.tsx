"use client";

import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { ButtonVariant, ButtonSize } from "@/types";

// ─── Variant Styles ───────────────────────────────────

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-editorial-charcoal text-editorial-warm hover:bg-editorial-stone focus-visible:ring-editorial-muted-blue disabled:bg-editorial-clay disabled:text-editorial-stone",
  secondary:
    "bg-editorial-clay text-editorial-charcoal hover:bg-editorial-beige focus-visible:ring-editorial-muted-blue disabled:bg-editorial-cream disabled:text-editorial-stone",
  outline:
    "border border-editorial-clay bg-transparent text-editorial-charcoal hover:bg-editorial-ivory hover:border-editorial-stone focus-visible:ring-editorial-muted-blue disabled:border-editorial-clay disabled:text-editorial-stone",
  ghost:
    "text-editorial-stone hover:text-editorial-charcoal hover:bg-editorial-ivory focus-visible:ring-editorial-muted-blue disabled:text-editorial-clay",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-2 text-sm",
  md: "px-7 py-2.5 text-sm",
  lg: "px-9 py-3 text-base",
};

// ─── Props ────────────────────────────────────────────

type ButtonAsButton = ButtonHTMLAttributes<HTMLButtonElement> & {
  as?: "button";
  href?: never;
};

type ButtonAsLink = AnchorHTMLAttributes<HTMLAnchorElement> & {
  as: "link";
  href: string;
};

type ButtonBaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export type ButtonProps = ButtonBaseProps & (ButtonAsButton | ButtonAsLink);

// ─── Component ────────────────────────────────────────

/**
 * Polymorphic button component that renders as either a `<button>` or an `<a>` tag.
 *
 * - Use `as="link"` + `href` to render an anchor styled as a button.
 * - Accepts all native HTML attributes for both elements via discriminated union.
 */
const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (props, ref) => {
    const {
      variant = "primary",
      size = "md",
      className,
      children,
      as = "button",
      ...rest
    } = props;

    const baseStyles =
      "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-editorial-warm disabled:cursor-not-allowed active:scale-[0.98]";

    const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

    if (as === "link") {
      const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...anchorRest}
        >
          {children}
        </a>
      );
    }

    const { ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        className={classes}
        {...buttonRest}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
