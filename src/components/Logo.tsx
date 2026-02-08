"use client";

import Image from "next/image";

interface LogoProps {
  variant?: "compact" | "full";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

/**
 * Equator Logo Component
 * Uses actual logo images from src/images
 * 
 * variant: "compact" shows square logo | "full" shows full text logo
 * size: sm (24px) | md (32px) | lg (44px) | xl (64px)
 */
export function Logo({ 
  variant = "compact", 
  size = "md", 
  className = "",
}: LogoProps) {
  const sizeMap = {
    sm: { compact: { w: 24, h: 24 }, full: { w: 80, h: 24 } },
    md: { compact: { w: 32, h: 32 }, full: { w: 110, h: 32 } },
    lg: { compact: { w: 44, h: 44 }, full: { w: 150, h: 44 } },
    xl: { compact: { w: 64, h: 64 }, full: { w: 220, h: 64 } },
  };

  const dimensions = sizeMap[size][variant];

  if (variant === "compact") {
    return (
      <Image
        src="/images/eq_image.jpeg"
        alt="Equator"
        width={dimensions.w}
        height={dimensions.h}
        className={`rounded-lg object-cover ${className}`}
        priority
      />
    );
  }

  return (
    <Image
      src="/images/eq_long_logo.jpeg"
      alt="Equator"
      width={dimensions.w}
      height={dimensions.h}
      className={`object-contain ${className}`}
      priority
    />
  );
}

/**
 * Logo Icon - Compact square logo with optional glow
 */
export function LogoIcon({ 
  size = "md",
  className = "",
  withGlow = false
}: { 
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  withGlow?: boolean;
}) {
  const sizeMap = {
    sm: { w: 32, h: 32 },
    md: { w: 40, h: 40 },
    lg: { w: 48, h: 48 },
    xl: { w: 64, h: 64 },
  };

  const dimensions = sizeMap[size];

  return (
    <div className={`relative ${className}`}>
      {withGlow && (
        <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary blur-lg opacity-50`} />
      )}
      <Image
        src="/images/eq_image.jpeg"
        alt="Equator"
        width={dimensions.w}
        height={dimensions.h}
        className="relative rounded-xl object-cover shadow-lg"
        priority
      />
    </div>
  );
}

/**
 * Full Logo - Long horizontal logo
 */
export function FullLogo({ 
  size = "md",
  className = ""
}: { 
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const sizeMap = {
    sm: { w: 100, h: 30 },
    md: { w: 140, h: 40 },
    lg: { w: 180, h: 52 },
    xl: { w: 240, h: 70 },
  };

  const dimensions = sizeMap[size];

  return (
    <Image
      src="/images/eq_long_logo.jpeg"
      alt="Equator"
      width={dimensions.w}
      height={dimensions.h}
      className={`object-contain ${className}`}
      priority
    />
  );
}
