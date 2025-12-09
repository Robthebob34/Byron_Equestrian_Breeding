'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  const { theme } = useTheme();

  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h2
        className="text-3xl md:text-4xl font-serif font-bold mb-4"
        style={{ color: light ? theme.textLight : theme.text }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-lg max-w-2xl mx-auto"
          style={{ color: light ? theme.textMuted : theme.textMuted }}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-20 ${centered ? 'mx-auto' : ''}`}
        style={{ backgroundColor: theme.accent }}
      />
    </div>
  );
}
