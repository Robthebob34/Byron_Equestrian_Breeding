'use client';

import { useTheme } from '@/context/ThemeContext';
import SectionHeader from '@/components/ui/SectionHeader';
import HorseCard from '@/components/ui/HorseCard';
import CrossLinkBanner from '@/components/ui/CrossLinkBanner';
import horsesData from '@/data/horses.json';

export default function StallionsPage() {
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
            Our Stallions
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: theme.textMuted }}
          >
            Proven sires with exceptional bloodlines, performance records, and
            the ability to consistently produce quality offspring.
          </p>
        </div>
      </section>

      {/* Stallions Grid */}
      <section className="py-16" style={{ backgroundColor: theme.background }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {horsesData.stallions.map((stallion) => (
              <HorseCard
                key={stallion.id}
                id={stallion.id}
                name={stallion.name}
                image={stallion.images[0]}
                subtitle={`${stallion.color} • ${stallion.height}`}
                details={[
                  `Sire: ${stallion.sire}`,
                  `Stud Fee: ${stallion.studFee}`,
                  `${stallion.achievements[0]}`,
                ]}
                href={`/horses/stallions/${stallion.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Breeding Services */}
      <section className="py-16" style={{ backgroundColor: theme.backgroundAlt }}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-2xl md:text-3xl font-serif font-bold mb-6"
            style={{ color: theme.text }}
          >
            Breeding Services
          </h2>
          <p className="text-lg mb-6" style={{ color: theme.textMuted }}>
            We offer both live cover and artificial insemination services.
            Contact us to discuss your mare and breeding goals.
          </p>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
          >
            <div
              className="p-6 rounded-lg"
              style={{ backgroundColor: theme.cardBg, border: `1px solid ${theme.cardBorder}` }}
            >
              <h3 className="font-semibold mb-2" style={{ color: theme.text }}>
                Live Cover
              </h3>
              <p className="text-sm" style={{ color: theme.textMuted }}>
                Natural breeding at our facility with mare care available.
              </p>
            </div>
            <div
              className="p-6 rounded-lg"
              style={{ backgroundColor: theme.cardBg, border: `1px solid ${theme.cardBorder}` }}
            >
              <h3 className="font-semibold mb-2" style={{ color: theme.text }}>
                Fresh Semen
              </h3>
              <p className="text-sm" style={{ color: theme.textMuted }}>
                Collected and shipped same-day for local insemination.
              </p>
            </div>
            <div
              className="p-6 rounded-lg"
              style={{ backgroundColor: theme.cardBg, border: `1px solid ${theme.cardBorder}` }}
            >
              <h3 className="font-semibold mb-2" style={{ color: theme.text }}>
                Frozen Semen
              </h3>
              <p className="text-sm" style={{ color: theme.textMuted }}>
                Available for domestic and international shipment.
              </p>
            </div>
          </div>
          <a
            href="/contact"
            className="inline-block mt-8 px-8 py-3 rounded font-medium transition-colors"
            style={{
              backgroundColor: theme.buttonPrimary,
              color: theme.textLight,
            }}
          >
            Enquire About Breeding
          </a>
        </div>
      </section>

      {/* Cross-links */}
      <CrossLinkBanner />
    </div>
  );
}
