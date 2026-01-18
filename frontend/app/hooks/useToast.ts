/**
 * Toast notification hook
 * @module hooks/useToast
 */

"use client";

import { useState, useCallback } from "react";

export type ToastType = "success" | "error" | "info";

export interface ToastData {
  message: string;
  type: ToastType;
}

/**
 * Hook for showing toast notifications
 *
 * @returns {{ toast: ToastData | null, showToast: (message: string, type: ToastType) => void }}
 *
 * @example
 * ```tsx
 * const { toast, showToast } = useToast();
 *
 * showToast("Vote successful!", "success");
 * ```
 */
export function useToast() {
  const [toast, setToast] = useState<ToastData | null>(null);

  const showToast = useCallback((message: string, type: ToastType) => {
    setToast({ message, type });

    // Auto-hide after 5 seconds
    setTimeout(() => {
      setToast(null);
    }, 5000);
  }, []);

  return { toast, showToast };
}
