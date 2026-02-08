"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeClasses = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
}: ModalProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      requestAnimationFrame(() => {
        setIsAnimating(true);
      });
      document.body.style.overflow = "hidden";
    } else {
      setIsAnimating(false);
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 300);
      document.body.style.overflow = "unset";
      return () => clearTimeout(timer);
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!shouldRender) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className={`
          absolute inset-0 bg-black/70 backdrop-blur-md
          transition-opacity duration-300
          ${isAnimating ? "opacity-100" : "opacity-0"}
        `}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`
          relative w-full ${sizeClasses[size]}
          glass-card border border-border rounded-3xl
          shadow-2xl shadow-black/30
          transition-all duration-300 ease-out
          max-h-[90vh] overflow-hidden
          ${
            isAnimating
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-95 translate-y-4"
          }
        `}
      >
        {/* Decorative Gradient */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-accent-primary/5 to-transparent pointer-events-none" />

        {/* Header */}
        {title && (
          <div className="relative flex items-center justify-between px-6 py-5 border-b border-border">
            <h2 className="text-xl font-bold text-white font-display">
              {title}
            </h2>
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl text-text-muted hover:text-white hover:bg-bg-secondary transition-all duration-300 group"
            >
              <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
            </button>
          </div>
        )}

        {/* Content */}
        <div className="relative overflow-y-auto max-h-[calc(90vh-80px)] no-scrollbar">
          {!title && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2.5 rounded-xl text-text-muted hover:text-white hover:bg-bg-secondary transition-all duration-300 z-10 group"
            >
              <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
            </button>
          )}
          {children}
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-bg-secondary/80 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
