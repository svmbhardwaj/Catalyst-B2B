"use client";

import { useState, useCallback } from "react";

/**
 * Hook that copies text to the clipboard and provides feedback state.
 *
 * @example
 * ```tsx
 * const { copy, copied } = useCopyToClipboard();
 *
 * return (
 *   <button onClick={() => copy("text to copy")}>
 *     {copied ? "Copied!" : "Copy"}
 *   </button>
 * );
 * ```
 */
export function useCopyToClipboard(resetDelay: number = 2000) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setError(null);
        setTimeout(() => setCopied(false), resetDelay);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to copy to clipboard"
        );
        setCopied(false);
      }
    },
    [resetDelay]
  );

  return { copy, copied, error };
}
