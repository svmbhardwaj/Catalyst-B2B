"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { FiX, FiCheck, FiAlertCircle, FiInfo } from "react-icons/fi";
import type { ToastProps } from "@/types";

const typeStyles = {
  success: "border-editorial-sage/50 bg-editorial-sage/10",
  error: "border-red-400/50 bg-red-50",
  info: "border-editorial-muted-blue/50 bg-editorial-muted-blue/10",
};

const typeIcons = {
  success: FiCheck,
  error: FiAlertCircle,
  info: FiInfo,
};

const typeIconColors = {
  success: "text-editorial-sage",
  error: "text-red-500",
  info: "text-editorial-muted-blue",
};

/**
 * Toast notification with auto-dismiss and type-based styling.
 *
 * @example
 * ```tsx
 * <Toast
 *   message="Lead captured successfully!"
 *   type="success"
 *   onClose={() => setShowToast(false)}
 * />
 * ```
 */
export default function Toast({
  message,
  type = "info",
  onClose,
  duration = 4000,
}: ToastProps) {
  const [visible, setVisible] = useState(true);
  const Icon = typeIcons[type];

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onClose?.(), 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className={cn(
            "flex items-center gap-3 rounded-xl border px-4 py-3 shadow-lg",
            typeStyles[type]
          )}
          role="status"
          aria-live="polite"
        >
          <Icon className={cn("h-4 w-4 flex-shrink-0", typeIconColors[type])} aria-hidden="true" />
          <p className="flex-1 text-sm text-editorial-charcoal">{message}</p>
          {onClose && (
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                setTimeout(() => onClose(), 300);
              }}
              className="flex h-6 w-6 items-center justify-center rounded-full text-editorial-stone/60 hover:text-editorial-charcoal"
              aria-label="Dismiss notification"
            >
              <FiX className="h-3.5 w-3.5" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
