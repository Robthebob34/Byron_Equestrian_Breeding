'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from '@/context/ThemeContext';

interface HorseCardProps {
  id: string;
  name: string;
  image: string;
  subtitle?: string;
  details?: string[];
  href: string;
  badge?: string;
  badgeColor?: 'accent' | 'success' | 'warning';
}

export default function HorseCard({
  id,
  name,
  image,
  subtitle,
  details,
  href,
  badge,
  badgeColor = 'accent',
}: HorseCardProps) {
  const { theme } = useTheme();
  const [imageError, setImageError] = useState(false);

  const getBadgeStyle = () => {
    switch (badgeColor) {
      case 'success':
        return { backgroundColor: '#22c55e', color: '#ffffff' };
      case 'warning':
        return { backgroundColor: '#f59e0b', color: '#000000' };
      default:
        return { backgroundColor: theme.accent, color: theme.textLight };
    }
  };

  return (
    <Link href={href} className="group block">
      <div
        className="rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
        style={{
          backgroundColor: theme.cardBg,
          border: `1px solid ${theme.cardBorder}`,
        }}
      >
        {/* Image Container */}
        <div
          className="relative aspect-[4/3] overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: theme.backgroundAlt }}
        >
          {!imageError ? (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="text-center p-4">
              <div
                className="w-16 h-16 mx-auto mb-2 rounded-full flex items-center justify-center"
                style={{ backgroundColor: theme.accentLight }}
              >
                <svg
                  className="w-8 h-8"
                  style={{ color: theme.accent }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <p className="text-sm" style={{ color: theme.textMuted }}>
                Image Coming Soon
              </p>
            </div>
          )}
          {badge && (
            <div
              className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium"
              style={getBadgeStyle()}
            >
              {badge}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3
            className="text-lg font-semibold mb-1 transition-colors duration-200 group-hover:text-opacity-80"
            style={{ color: theme.text }}
          >
            {name}
          </h3>
          {subtitle && (
            <p className="text-sm mb-2" style={{ color: theme.accent }}>
              {subtitle}
            </p>
          )}
          {details && details.length > 0 && (
            <div className="space-y-1">
              {details.map((detail, index) => (
                <p key={index} className="text-sm" style={{ color: theme.textMuted }}>
                  {detail}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
