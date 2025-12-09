'use client';

import { useTheme } from '@/context/ThemeContext';
import SectionHeader from '@/components/ui/SectionHeader';
import CrossLinkBanner from '@/components/ui/CrossLinkBanner';
import horsesData from '@/data/horses.json';
import { Award, User, Target } from 'lucide-react';

export default function PerformanceTeamPage() {
  const { theme } = useTheme();

  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <section
        className="py-20 relative"
        style={{ backgroundColor: theme.backgroundDark }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
            style={{ color: theme.textLight }}
          >
            Our Performance Team
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: theme.textMuted }}
          >
            Meet our competition horses representing Byron Equestrian at national
            and international level. These horses are not for sale.
          </p>
        </div>
      </section>

      {/* Performance Horses */}
      <section className="py-16" style={{ backgroundColor: theme.background }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {horsesData.performanceTeam.map((horse, index) => (
              <div
                key={horse.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div
                  className={`aspect-[4/3] rounded-lg overflow-hidden ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                  style={{ backgroundColor: theme.backgroundAlt }}
                >
                  <div className="flex items-center justify-center h-full">
                    <p style={{ color: theme.textMuted }}>Image Placeholder</p>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
                    style={{
                      backgroundColor: theme.accentLight,
                      color: theme.accent,
                    }}
                  >
                    {horse.discipline}
                  </span>
                  <h2
                    className="text-2xl md:text-3xl font-serif font-bold mb-2"
                    style={{ color: theme.text }}
                  >
                    {horse.name}
                  </h2>
                  <div
                    className="h-1 w-16 mb-4"
                    style={{ backgroundColor: theme.accent }}
                  />

                  {/* Quick Info */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" style={{ color: theme.accent }} />
                      <span className="text-sm" style={{ color: theme.textMuted }}>
                        Rider: {horse.rider}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Target className="h-4 w-4" style={{ color: theme.accent }} />
                      <span className="text-sm" style={{ color: theme.textMuted }}>
                        Level: {horse.currentLevel}
                      </span>
                    </div>
                  </div>

                  <p
                    className="mb-6 leading-relaxed"
                    style={{ color: theme.textMuted }}
                  >
                    {horse.description}
                  </p>

                  {/* Details */}
                  <div
                    className="p-4 rounded-lg mb-6"
                    style={{ backgroundColor: theme.backgroundAlt }}
                  >
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span style={{ color: theme.textMuted }}>Sire: </span>
                        <span style={{ color: theme.text }}>{horse.sire}</span>
                      </div>
                      <div>
                        <span style={{ color: theme.textMuted }}>Dam: </span>
                        <span style={{ color: theme.text }}>{horse.dam}</span>
                      </div>
                      <div>
                        <span style={{ color: theme.textMuted }}>Born: </span>
                        <span style={{ color: theme.text }}>{horse.birthYear}</span>
                      </div>
                      <div>
                        <span style={{ color: theme.textMuted }}>Height: </span>
                        <span style={{ color: theme.text }}>{horse.height}</span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h3
                      className="text-sm font-semibold uppercase tracking-wider mb-3"
                      style={{ color: theme.accent }}
                    >
                      Achievements
                    </h3>
                    <div className="space-y-2">
                      {horse.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <Award className="h-4 w-4" style={{ color: theme.accent }} />
                          <span className="text-sm" style={{ color: theme.textMuted }}>
                            {achievement}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-12" style={{ backgroundColor: theme.backgroundAlt }}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p
            className="text-sm italic"
            style={{ color: theme.textMuted }}
          >
            Our performance horses are not available for sale. They represent
            the pinnacle of our breeding program and continue to compete under
            the Byron Equestrian banner.
          </p>
        </div>
      </section>

      {/* Cross-links */}
      <CrossLinkBanner />
    </div>
  );
}
