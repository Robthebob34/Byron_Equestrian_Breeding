'use client';

import { useTheme } from '@/context/ThemeContext';
import Button from '@/components/ui/Button';
import CrossLinkBanner from '@/components/ui/CrossLinkBanner';
import { Award, Heart, Target, Users } from 'lucide-react';

export default function AboutPage() {
  const { theme, siteConfig } = useTheme();

  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <section
        className="py-24 relative"
        style={{ backgroundColor: theme.backgroundDark }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
            style={{ color: theme.textLight }}
          >
            About {siteConfig.name}
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: theme.textMuted }}
          >
            A passion for excellence in equestrian breeding
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20" style={{ backgroundColor: theme.background }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-3xl font-serif font-bold mb-6"
                style={{ color: theme.text }}
              >
                Our Story
              </h2>
              <div
                className="h-1 w-20 mb-6"
                style={{ backgroundColor: theme.accent }}
              />
              <p className="text-lg mb-4" style={{ color: theme.textMuted }}>
                Byron Equestrian was founded with a simple vision: to breed
                exceptional sport horses that combine athletic ability,
                trainability, and outstanding temperaments.
              </p>
              <p className="text-lg mb-4" style={{ color: theme.textMuted }}>
                Located in the beautiful Byron Bay hinterland, our facility
                provides the ideal environment for raising quality horses. With
                rolling pastures, modern facilities, and a dedicated team, we
                ensure every horse receives the best possible start in life.
              </p>
              <p className="text-lg" style={{ color: theme.textMuted }}>
                Our breeding program draws on proven European bloodlines,
                carefully selected for their performance records and ability to
                produce successful offspring across dressage, show jumping, and
                eventing.
              </p>
            </div>
            <div
              className="aspect-[4/3] rounded-lg overflow-hidden"
              style={{ backgroundColor: theme.backgroundAlt }}
            >
              <div className="flex items-center justify-center h-full">
                <p style={{ color: theme.textMuted }}>Facility Image Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ backgroundColor: theme.backgroundAlt }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-serif font-bold mb-4"
              style={{ color: theme.text }}
            >
              Our Values
            </h2>
            <div
              className="h-1 w-20 mx-auto"
              style={{ backgroundColor: theme.accent }}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: theme.accentLight }}
              >
                <Award className="h-8 w-8" style={{ color: theme.accent }} />
              </div>
              <h3
                className="text-lg font-semibold mb-2"
                style={{ color: theme.text }}
              >
                Excellence
              </h3>
              <p className="text-sm" style={{ color: theme.textMuted }}>
                We strive for excellence in every aspect of our breeding program,
                from bloodline selection to foal development.
              </p>
            </div>
            <div className="text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: theme.accentLight }}
              >
                <Heart className="h-8 w-8" style={{ color: theme.accent }} />
              </div>
              <h3
                className="text-lg font-semibold mb-2"
                style={{ color: theme.text }}
              >
                Welfare
              </h3>
              <p className="text-sm" style={{ color: theme.textMuted }}>
                The health and happiness of our horses is paramount. Every horse
                receives individualized care and attention.
              </p>
            </div>
            <div className="text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: theme.accentLight }}
              >
                <Target className="h-8 w-8" style={{ color: theme.accent }} />
              </div>
              <h3
                className="text-lg font-semibold mb-2"
                style={{ color: theme.text }}
              >
                Purpose
              </h3>
              <p className="text-sm" style={{ color: theme.textMuted }}>
                We breed with purpose, matching mares and stallions to produce
                horses suited for specific disciplines.
              </p>
            </div>
            <div className="text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: theme.accentLight }}
              >
                <Users className="h-8 w-8" style={{ color: theme.accent }} />
              </div>
              <h3
                className="text-lg font-semibold mb-2"
                style={{ color: theme.text }}
              >
                Partnership
              </h3>
              <p className="text-sm" style={{ color: theme.textMuted }}>
                We build lasting relationships with our clients, supporting them
                throughout their horse&apos;s journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Team */}
      <section className="py-20" style={{ backgroundColor: theme.background }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-serif font-bold mb-4"
              style={{ color: theme.text }}
            >
              Meet the Team
            </h2>
            <div
              className="h-1 w-20 mx-auto"
              style={{ backgroundColor: theme.accent }}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Alexandra Byron',
                role: 'Founder & Head Breeder',
                bio: 'With over 25 years of experience in sport horse breeding, Alexandra leads our breeding program with expertise and passion.',
              },
              {
                name: 'Michael Byron',
                role: 'Facility Manager',
                bio: 'Michael oversees daily operations and ensures our horses receive the highest standard of care and management.',
              },
              {
                name: 'Sophie Byron',
                role: 'Young Horse Development',
                bio: 'Sophie specializes in starting young horses, building their foundation for successful careers.',
              },
            ].map((member, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg"
                style={{ backgroundColor: theme.backgroundAlt }}
              >
                <div
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                  style={{ backgroundColor: theme.cardBorder }}
                >
                  <div className="flex items-center justify-center h-full">
                    <p className="text-xs" style={{ color: theme.textMuted }}>
                      Photo
                    </p>
                  </div>
                </div>
                <h3
                  className="text-lg font-semibold mb-1"
                  style={{ color: theme.text }}
                >
                  {member.name}
                </h3>
                <p
                  className="text-sm mb-3"
                  style={{ color: theme.accent }}
                >
                  {member.role}
                </p>
                <p className="text-sm" style={{ color: theme.textMuted }}>
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility */}
      <section className="py-20" style={{ backgroundColor: theme.backgroundAlt }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div
              className="aspect-[4/3] rounded-lg overflow-hidden order-2 lg:order-1"
              style={{ backgroundColor: theme.cardBg }}
            >
              <div className="flex items-center justify-center h-full">
                <p style={{ color: theme.textMuted }}>Facility Image Placeholder</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2
                className="text-3xl font-serif font-bold mb-6"
                style={{ color: theme.text }}
              >
                Our Facility
              </h2>
              <div
                className="h-1 w-20 mb-6"
                style={{ backgroundColor: theme.accent }}
              />
              <p className="text-lg mb-4" style={{ color: theme.textMuted }}>
                Our purpose-built facility includes everything needed to raise
                and develop quality sport horses:
              </p>
              <ul className="space-y-3">
                {[
                  'Large, well-maintained paddocks',
                  'Modern stabling with individual care',
                  'All-weather arena',
                  'Round yard and lunging facilities',
                  'Foaling boxes with 24/7 monitoring',
                  'Veterinary and farrier facilities',
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center space-x-3"
                    style={{ color: theme.textMuted }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-links */}
      <CrossLinkBanner />

      {/* CTA */}
      <section className="py-20" style={{ backgroundColor: theme.backgroundDark }}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-3xl font-serif font-bold mb-4"
            style={{ color: theme.textLight }}
          >
            Visit Us
          </h2>
          <p className="text-lg mb-8" style={{ color: theme.textMuted }}>
            We welcome visitors by appointment. Come and meet our horses and
            see our facility in person.
          </p>
          <Button href="/contact" size="lg">
            Get in Touch
          </Button>
        </div>
      </section>
    </div>
  );
}
