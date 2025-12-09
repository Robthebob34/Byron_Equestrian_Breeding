'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  external?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  external = false,
  type = 'button',
}: ButtonProps) {
  const { theme } = useTheme();

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const getStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: theme.buttonSecondary,
          color: theme.textLight,
          border: 'none',
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          color: theme.accent,
          border: `2px solid ${theme.accent}`,
        };
      default:
        return {
          backgroundColor: theme.buttonPrimary,
          color: theme.textLight,
          border: 'none',
        };
    }
  };

  const getHoverStyles = () => {
    switch (variant) {
      case 'secondary':
        return { backgroundColor: theme.buttonSecondaryHover };
      case 'outline':
        return { backgroundColor: theme.accent, color: theme.textLight };
      default:
        return { backgroundColor: theme.buttonPrimaryHover };
    }
  };

  const baseClasses = `inline-flex items-center justify-center font-medium rounded transition-all duration-200 ${sizeClasses[size]} ${className}`;

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    const hoverStyles = getHoverStyles();
    Object.assign(e.currentTarget.style, hoverStyles);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    const styles = getStyles();
    Object.assign(e.currentTarget.style, styles);
  };

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
          style={getStyles()}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={baseClasses}
        style={getStyles()}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={baseClasses}
      style={getStyles()}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  );
}
