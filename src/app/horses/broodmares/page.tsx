'use client';

import { useTheme } from '@/context/ThemeContext';
import SectionHeader from '@/components/ui/SectionHeader';
import HorseCard from '@/components/ui/HorseCard';
import CrossLinkBanner from '@/components/ui/CrossLinkBanner';
import horsesData from '@/data/horses.json';

export default function BroodmaresPage() {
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
            Our Broodmares
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: theme.textMuted }}
          >
            The foundation of our breeding program. Each mare has been carefully
            selected for her bloodlines, conformation, and proven ability to
            produce quality offspring.
          </p>
        </div>
      </section>

      {/* Broodmares Grid */}
      <section className="py-16" style={{ backgroundColor: theme.background }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {horsesData.broodmares.map((mare) => (
              <HorseCard
                key={mare.id}
                id={mare.id}
                name={mare.name}
                image={mare.images[0]}
                subtitle={`${mare.color} • ${mare.birthYear}`}
                details={[
                  `Sire: ${mare.sire}`,
                  `Height: ${mare.height}`,
                  `Offspring: ${mare.offspring.length}`,
                ]}
                href={`/horses/broodmares/${mare.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Our Mares */}
      <section className="py-16" style={{ backgroundColor: theme.backgroundAlt }}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-2xl md:text-3xl font-serif font-bold mb-6"
            style={{ color: theme.text }}
          >
            Our Breeding Philosophy
          </h2>
          <p className="text-lg mb-4" style={{ color: theme.textMuted }}>
            We believe that exceptional horses come from exceptional mares. Our
            broodmare band represents some of the finest bloodlines in sport horse
            breeding, combining proven performance genetics with outstanding
            temperaments.
          </p>
          <p className="text-lg" style={{ color: theme.textMuted }}>
            Each mare is selected not only for her pedigree but also for her
            individual qualities - movement, conformation, and most importantly,
            her ability to pass on these traits to her offspring.
          </p>
        </div>
      </section>

      {/* Cross-links */}
      <CrossLinkBanner />
    </div>
  );
}
