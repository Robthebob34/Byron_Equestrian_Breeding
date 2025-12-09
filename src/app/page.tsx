'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from '@/context/ThemeContext';
import Button from '@/components/ui/Button';
import SectionHeader from '@/components/ui/SectionHeader';
import HorseCard from '@/components/ui/HorseCard';
import CrossLinkBanner from '@/components/ui/CrossLinkBanner';
import horsesData from '@/data/horses.json';
import { ChevronRight, Award, Heart, Star } from 'lucide-react';

export default function Home() {
  const { theme, siteConfig } = useTheme();

  // Get featured horses for homepage
  const featuredFoals = horsesData.foals.slice(0, 3);
  const featuredStallion = horsesData.stallions[0];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/images/hero.jpeg)',
            backgroundColor: theme.backgroundDark,
          }}
        >
          <div
            className="absolute inset-0"
            style={{ backgroundColor: theme.heroOverlay }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6"
            style={{ color: theme.textLight }}
          >
            Excellence in
            <span className="block" style={{ color: theme.accent }}>
              Equestrian Breeding
            </span>
          </h1>
          <p
            className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
            style={{ color: theme.textLight, opacity: 0.9 }}
          >
            Discover exceptional sport horses bred for performance, temperament, and beauty.
            From promising foals to proven champions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/horses/for-sale" size="lg">
              View Horses for Sale
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight
            className="h-8 w-8 rotate-90"
            style={{ color: theme.accent }}
          />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20" style={{ backgroundColor: theme.background }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-3xl md:text-4xl font-serif font-bold mb-6"
                style={{ color: theme.text }}
              >
                Welcome to {siteConfig.name}
              </h2>
              <div
                className="h-1 w-20 mb-6"
                style={{ backgroundColor: theme.accent }}
              />
              <p className="text-lg mb-4" style={{ color: theme.textMuted }}>
                Nestled in the beautiful Byron Bay hinterland, our breeding program
                focuses on producing exceptional sport horses with outstanding
                temperaments, correct conformation, and natural athletic ability.
              </p>
              <p className="text-lg mb-6" style={{ color: theme.textMuted }}>
                With carefully selected bloodlines and a commitment to excellence,
                we breed horses that excel in dressage, show jumping, and eventing
                at all levels.
              </p>
              <Button href="/about" variant="secondary">
                Learn More About Us
              </Button>
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="/images/equine_center.webp"
                alt="Byron Equestrian facilities"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Foals Section */}
      <section className="py-20" style={{ backgroundColor: theme.backgroundAlt }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Foals & Young Horses"
            subtitle="Discover our latest arrivals and young prospects available for purchase"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredFoals.map((foal) => (
              <HorseCard
                key={foal.id}
                id={foal.id}
                name={foal.name}
                image={foal.images[0]}
                subtitle={`${foal.gender} • ${foal.color}`}
                details={[
                  `Sire: ${foal.sire}`,
                  `Dam: ${foal.dam}`,
                  foal.price,
                ]}
                href={`/horses/for-sale/${foal.id}`}
                badge={foal.status}
                badgeColor={foal.status === 'Available' ? 'success' : 'warning'}
              />
            ))}
          </div>
          <div className="text-center mt-10">
            <Button href="/horses/for-sale" variant="outline">
              View All Horses for Sale
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Stallion Section */}
      <section className="py-20" style={{ backgroundColor: theme.backgroundDark }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden order-2 lg:order-1">
              <Image
                src={featuredStallion.images[0]}
                alt={featuredStallion.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p
                className="text-sm uppercase tracking-wider mb-2"
                style={{ color: theme.accent }}
              >
                Featured Stallion
              </p>
              <h2
                className="text-3xl md:text-4xl font-serif font-bold mb-4"
                style={{ color: theme.textLight }}
              >
                {featuredStallion.name}
              </h2>
              <div
                className="h-1 w-20 mb-6"
                style={{ backgroundColor: theme.accent }}
              />
              <p className="text-lg mb-6" style={{ color: theme.textMuted }}>
                {featuredStallion.description}
              </p>
              <div className="space-y-3 mb-8">
                {featuredStallion.achievements.slice(0, 3).map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Award className="h-5 w-5" style={{ color: theme.accent }} />
                    <span style={{ color: theme.textLight }}>{achievement}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href={`/horses/stallions/${featuredStallion.id}`}>
                  View Full Profile
                </Button>
                <Button href="/contact" variant="outline">
                  Enquire About Breeding
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20" style={{ backgroundColor: theme.background }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Why Choose Byron Equestrian"
            subtitle="Our commitment to excellence sets us apart"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              className="text-center p-8 rounded-lg"
              style={{ backgroundColor: theme.backgroundAlt }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ backgroundColor: theme.accentLight }}
              >
                <Star className="h-8 w-8" style={{ color: theme.accent }} />
              </div>
              <h3
                className="text-xl font-semibold mb-4"
                style={{ color: theme.text }}
              >
                Quality Bloodlines
              </h3>
              <p style={{ color: theme.textMuted }}>
                Carefully selected genetics from proven performance lines,
                ensuring athletic ability and trainability.
              </p>
            </div>
            <div
              className="text-center p-8 rounded-lg"
              style={{ backgroundColor: theme.backgroundAlt }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ backgroundColor: theme.accentLight }}
              >
                <Heart className="h-8 w-8" style={{ color: theme.accent }} />
              </div>
              <h3
                className="text-xl font-semibold mb-4"
                style={{ color: theme.text }}
              >
                Exceptional Care
              </h3>
              <p style={{ color: theme.textMuted }}>
                Our horses receive the highest standard of care, nutrition,
                and handling from birth.
              </p>
            </div>
            <div
              className="text-center p-8 rounded-lg"
              style={{ backgroundColor: theme.backgroundAlt }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ backgroundColor: theme.accentLight }}
              >
                <Award className="h-8 w-8" style={{ color: theme.accent }} />
              </div>
              <h3
                className="text-xl font-semibold mb-4"
                style={{ color: theme.text }}
              >
                Proven Results
              </h3>
              <p style={{ color: theme.textMuted }}>
                Our horses compete successfully at national and international
                levels across multiple disciplines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-links Banner */}
      <CrossLinkBanner />

      {/* CTA Section */}
      <section
        className="py-20 relative"
        style={{ backgroundColor: theme.backgroundDark }}
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-3xl md:text-4xl font-serif font-bold mb-6"
            style={{ color: theme.textLight }}
          >
            Find Your Perfect Partner
          </h2>
          <p
            className="text-lg mb-8 max-w-2xl mx-auto"
            style={{ color: theme.textMuted }}
          >
            Whether you&apos;re looking for a future champion or a quality breeding
            prospect, we&apos;re here to help you find the perfect horse.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/horses/for-sale" size="lg">
              Browse Available Horses
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
