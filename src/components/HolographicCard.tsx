'use client';

import { ReactNode } from 'react';

interface HolographicCardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  animated?: boolean;
}

export default function HolographicCard({
  children,
  className = '',
  glow = true,
  animated = true,
}: HolographicCardProps) {
  return (
    <div
      className={`
        holographic-border
        ${glow ? 'card-glow-border' : ''}
        ${animated ? 'hover-lift transition-smooth' : ''}
        ${className}
      `}
    >
      <div className="relative p-6">
        {children}
      </div>
    </div>
  );
}

export function NeuralCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`neural-background glass-card rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
}

export function GradientMeshCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`gradient-mesh glass-card rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
}
