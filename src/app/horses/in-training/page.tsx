'use client';

import { useTheme } from '@/context/ThemeContext';
import SectionHeader from '@/components/ui/SectionHeader';
import HorseCard from '@/components/ui/HorseCard';
import CrossLinkBanner from '@/components/ui/CrossLinkBanner';
import horsesData from '@/data/horses.json';

export default function InTrainingPage() {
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
            Young Horses in Training
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: theme.textMuted }}
          >
            Our promising young horses currently in professional training programs,
            developing their skills for future competition success.
          </p>
        </div>
      </section>

      {/* Horses Grid */}
      <section className="py-16" style={{ backgroundColor: theme.background }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {horsesData.youngHorsesInTraining.map((horse) => (
              <div
                key={horse.id}
                className="rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
                style={{
                  backgroundColor: theme.cardBg,
                  border: `1px solid ${theme.cardBorder}`,
                }}
              >
                {/* Image */}
                <div
                  className="aspect-[4/3]"
                  style={{ backgroundColor: theme.backgroundAlt }}
                >
                  <div className="flex items-center justify-center h-full">
                    <p style={{ color: theme.textMuted }}>Image Placeholder</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3
                    className="text-lg font-semibold mb-1"
                    style={{ color: theme.text }}
                  >
                    {horse.name}
                  </h3>
                  <p className="text-sm mb-3" style={{ color: theme.accent }}>
                    {horse.discipline} • {horse.currentLevel}
                  </p>
                  <div className="space-y-1 text-sm" style={{ color: theme.textMuted }}>
                    <p>
                      <span className="font-medium">Sire:</span> {horse.sire}
                    </p>
                    <p>
                      <span className="font-medium">Dam:</span> {horse.dam}
                    </p>
                    <p>
                      <span className="font-medium">Trainer:</span> {horse.trainer}
                    </p>
                    <p>
                      {horse.gender} • {horse.color} • {horse.height}
                    </p>
                  </div>
                  <p
                    className="mt-4 text-sm leading-relaxed"
                    style={{ color: theme.textMuted }}
                  >
                    {horse.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Philosophy */}
      <section className="py-16" style={{ backgroundColor: theme.backgroundAlt }}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-2xl md:text-3xl font-serif font-bold mb-6"
            style={{ color: theme.text }}
          >
            Our Training Philosophy
          </h2>
          <p className="text-lg mb-4" style={{ color: theme.textMuted }}>
            We believe in developing each horse at their own pace, building a
            solid foundation of trust, balance, and understanding. Our young
            horses work with experienced professionals who prioritize correct
            training and mental wellbeing.
          </p>
          <p className="text-lg" style={{ color: theme.textMuted }}>
            These horses represent the future of our breeding program and are
            being prepared for successful careers in their chosen disciplines.
          </p>
        </div>
      </section>

      {/* Cross-links */}
      <CrossLinkBanner />
    </div>
  );
}
