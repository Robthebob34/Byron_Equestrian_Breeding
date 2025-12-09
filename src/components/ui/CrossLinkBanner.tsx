'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { GraduationCap, Hammer } from 'lucide-react';

export default function CrossLinkBanner() {
  const { theme, siteConfig } = useTheme();

  return (
    <section className="py-16" style={{ backgroundColor: theme.backgroundAlt }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href={siteConfig.ridingSchoolUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center p-8 rounded-lg border-2 transition-all duration-300 group"
            style={{
              borderColor: theme.accent,
              backgroundColor: theme.cardBg,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = theme.accent;
              e.currentTarget.style.borderColor = theme.accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = theme.cardBg;
              e.currentTarget.style.borderColor = theme.accent;
            }}
          >
            <div
              className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center mr-6 transition-colors"
              style={{ backgroundColor: theme.accentLight }}
            >
              <GraduationCap className="h-8 w-8" style={{ color: theme.accent }} />
            </div>
            <div>
              <h3
                className="text-xl font-semibold mb-1 transition-colors group-hover:text-white"
                style={{ color: theme.text }}
              >
                Looking for lessons?
              </h3>
              <p
                className="transition-colors group-hover:text-white/80"
                style={{ color: theme.textMuted }}
              >
                Visit our Riding School website →
              </p>
            </div>
          </a>

          <a
            href={siteConfig.constructionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center p-8 rounded-lg border-2 transition-all duration-300 group"
            style={{
              borderColor: theme.accent,
              backgroundColor: theme.cardBg,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = theme.accent;
              e.currentTarget.style.borderColor = theme.accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = theme.cardBg;
              e.currentTarget.style.borderColor = theme.accent;
            }}
          >
            <div
              className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center mr-6 transition-colors"
              style={{ backgroundColor: theme.accentLight }}
            >
              <Hammer className="h-8 w-8" style={{ color: theme.accent }} />
            </div>
            <div>
              <h3
                className="text-xl font-semibold mb-1 transition-colors group-hover:text-white"
                style={{ color: theme.text }}
              >
                Need a facility built?
              </h3>
              <p
                className="transition-colors group-hover:text-white/80"
                style={{ color: theme.textMuted }}
              >
                Visit our Construction website →
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
