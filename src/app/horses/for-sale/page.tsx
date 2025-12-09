'use client';

import { useTheme } from '@/context/ThemeContext';
import SectionHeader from '@/components/ui/SectionHeader';
import HorseCard from '@/components/ui/HorseCard';
import CrossLinkBanner from '@/components/ui/CrossLinkBanner';
import horsesData from '@/data/horses.json';

export default function ForSalePage() {
  const { theme } = useTheme();

  const allForSale = [
    ...horsesData.foals.map((h) => ({ ...h, type: 'foal' as const })),
    ...horsesData.youngHorsesForSale.map((h) => ({ ...h, type: 'young' as const })),
  ];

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
            Horses for Sale
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: theme.textMuted }}
          >
            Discover our exceptional foals and young horses available for purchase.
            Each horse is bred for quality, temperament, and athletic potential.
          </p>
        </div>
      </section>

      {/* Foals Section */}
      <section className="py-16" style={{ backgroundColor: theme.background }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Foals"
            subtitle="Our latest arrivals - future stars in the making"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {horsesData.foals.map((foal) => (
              <HorseCard
                key={foal.id}
                id={foal.id}
                name={foal.name}
                image={foal.images[0]}
                subtitle={`${foal.gender} • ${foal.color} • ${foal.birthYear}`}
                details={[
                  `Sire: ${foal.sire}`,
                  `Dam: ${foal.dam}`,
                  `Expected Height: ${foal.height}`,
                  foal.price,
                ]}
                href={`/horses/for-sale/${foal.id}`}
                badge={foal.status}
                badgeColor={foal.status === 'Available' ? 'success' : 'warning'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Young Horses Section */}
      <section className="py-16" style={{ backgroundColor: theme.backgroundAlt }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Young Horses"
            subtitle="Started and developing horses ready for their new homes"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {horsesData.youngHorsesForSale.map((horse) => (
              <HorseCard
                key={horse.id}
                id={horse.id}
                name={horse.name}
                image={horse.images[0]}
                subtitle={`${horse.gender} • ${horse.color} • ${horse.birthYear}`}
                details={[
                  `${horse.discipline} - ${horse.level}`,
                  `Height: ${horse.height}`,
                  horse.price,
                ]}
                href={`/horses/for-sale/${horse.id}`}
                badge={horse.status}
                badgeColor={horse.status === 'Available' ? 'success' : 'warning'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16" style={{ backgroundColor: theme.backgroundDark }}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-2xl md:text-3xl font-serif font-bold mb-4"
            style={{ color: theme.textLight }}
          >
            Interested in one of our horses?
          </h2>
          <p className="mb-6" style={{ color: theme.textMuted }}>
            Contact us to arrange a viewing or to discuss your requirements.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 rounded font-medium transition-colors"
            style={{
              backgroundColor: theme.buttonPrimary,
              color: theme.textLight,
            }}
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* Cross-links */}
      <CrossLinkBanner />
    </div>
  );
}
