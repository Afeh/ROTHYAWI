"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, X } from "lucide-react";
import { useEffect } from "react";
import { EASE } from "@/lib/animations";

export interface ToastState {
  open: boolean;
  tone: "success" | "error";
  title: string;
  message: string;
}

export function Toast({
  toast,
  onClose,
  duration = 6000,
}: {
  toast: ToastState;
  onClose: () => void;
  duration?: number;
}) {
  useEffect(() => {
    if (!toast.open) return;
    const timer = window.setTimeout(onClose, duration);
    return () => window.clearTimeout(timer);
  }, [toast.open, onClose, duration]);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-5 z-[120] flex justify-center px-4"
      aria-live="polite"
      role="status"
    >
      <AnimatePresence>
        {toast.open && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-[2px] bg-green-dark px-4 py-3.5 text-white shadow-[0_16px_40px_-16px_rgba(0,0,0,0.5)] ring-1 ring-white/15"
          >
            {toast.tone === "success" ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{toast.title}</p>
              <p className="mt-0.5 text-sm text-white/85">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="rounded-[2px] p-1 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
