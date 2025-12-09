'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from '@/context/ThemeContext';
import Button from '@/components/ui/Button';
import PedigreeChart from '@/components/ui/PedigreeChart';
import CrossLinkBanner from '@/components/ui/CrossLinkBanner';
import horsesData from '@/data/horses.json';
import { ArrowLeft, Calendar, Ruler, Palette, DollarSign, ImageIcon } from 'lucide-react';

export default function HorseDetailPage() {
  const { theme } = useTheme();
  const params = useParams();
  const id = params.id as string;

  // Find the horse in foals or young horses
  const foal = horsesData.foals.find((h) => h.id === id);
  const youngHorse = horsesData.youngHorsesForSale.find((h) => h.id === id);
  const horse = foal || youngHorse;

  if (!horse) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4" style={{ color: theme.text }}>
            Horse not found
          </h1>
          <Button href="/horses/for-sale">Back to Horses for Sale</Button>
        </div>
      </div>
    );
  }

  const isFoal = !!foal;
  const [selectedImage, setSelectedImage] = useState(0);
  
  // Create gallery slots (main image + 3 additional slots)
  const gallerySlots = 4;
  const images = horse.images || [];

  return (
    <div className="pt-20" style={{ backgroundColor: theme.background }}>
      {/* Back Navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <Link
          href="/horses/for-sale"
          className="inline-flex items-center text-sm transition-colors"
          style={{ color: theme.textMuted }}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Horses for Sale
        </Link>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            {/* Main Image */}
            <div
              className="aspect-[4/3] rounded-lg overflow-hidden mb-4 relative"
              style={{ backgroundColor: theme.backgroundAlt }}
            >
              {images[selectedImage] ? (
                <Image
                  src={images[selectedImage]}
                  alt={horse.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full">
                  <ImageIcon className="h-16 w-16 mb-2" style={{ color: theme.textMuted }} />
                  <p style={{ color: theme.textMuted }}>Image Coming Soon</p>
                </div>
              )}
            </div>
            
            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: gallerySlots }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => images[i] && setSelectedImage(i)}
                  className="aspect-square rounded overflow-hidden relative transition-all"
                  style={{
                    backgroundColor: theme.backgroundAlt,
                    outline: selectedImage === i ? `2px solid ${theme.accent}` : 'none',
                    outlineOffset: '2px',
                  }}
                  disabled={!images[i]}
                >
                  {images[i] ? (
                    <Image
                      src={images[i]}
                      alt={`${horse.name} - Image ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="150px"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <ImageIcon className="h-6 w-6" style={{ color: theme.textMuted, opacity: 0.5 }} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Horse Details */}
          <div>
            {/* Status Badge */}
            <div className="mb-4">
              <span
                className="inline-block px-3 py-1 rounded-full text-sm font-medium"
                style={{
                  backgroundColor:
                    horse.status === 'Available' ? '#22c55e' : '#f59e0b',
                  color: horse.status === 'Available' ? '#ffffff' : '#000000',
                }}
              >
                {horse.status}
              </span>
            </div>

            {/* Name */}
            <h1
              className="text-3xl md:text-4xl font-serif font-bold mb-2"
              style={{ color: theme.text }}
            >
              {horse.name}
            </h1>

            {/* Price */}
            <p
              className="text-2xl font-semibold mb-6"
              style={{ color: theme.accent }}
            >
              {horse.price}
            </p>

            {/* Quick Info */}
            <div
              className="grid grid-cols-2 gap-4 p-6 rounded-lg mb-6"
              style={{ backgroundColor: theme.backgroundAlt }}
            >
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5" style={{ color: theme.accent }} />
                <div>
                  <p className="text-xs" style={{ color: theme.textMuted }}>
                    Birth Year
                  </p>
                  <p className="font-medium" style={{ color: theme.text }}>
                    {horse.birthYear}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Palette className="h-5 w-5" style={{ color: theme.accent }} />
                <div>
                  <p className="text-xs" style={{ color: theme.textMuted }}>
                    Color
                  </p>
                  <p className="font-medium" style={{ color: theme.text }}>
                    {horse.color}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Ruler className="h-5 w-5" style={{ color: theme.accent }} />
                <div>
                  <p className="text-xs" style={{ color: theme.textMuted }}>
                    Height
                  </p>
                  <p className="font-medium" style={{ color: theme.text }}>
                    {horse.height}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <DollarSign className="h-5 w-5" style={{ color: theme.accent }} />
                <div>
                  <p className="text-xs" style={{ color: theme.textMuted }}>
                    Gender
                  </p>
                  <p className="font-medium" style={{ color: theme.text }}>
                    {isFoal ? foal.gender : youngHorse?.gender}
                  </p>
                </div>
              </div>
            </div>

            {/* Discipline & Level (for young horses) */}
            {!isFoal && youngHorse && (
              <div
                className="p-6 rounded-lg mb-6"
                style={{
                  backgroundColor: theme.accentLight,
                  border: `1px solid ${theme.accent}`,
                }}
              >
                <p className="text-sm" style={{ color: theme.textMuted }}>
                  Discipline & Level
                </p>
                <p className="text-lg font-semibold" style={{ color: theme.text }}>
                  {youngHorse.discipline} - {youngHorse.level}
                </p>
              </div>
            )}

            {/* Description */}
            <div className="mb-6">
              <h2
                className="text-lg font-semibold mb-3"
                style={{ color: theme.text }}
              >
                About
              </h2>
              <p className="leading-relaxed" style={{ color: theme.textMuted }}>
                {horse.description}
              </p>
            </div>

            {/* Parentage */}
            <div className="mb-6">
              <h2
                className="text-lg font-semibold mb-3"
                style={{ color: theme.text }}
              >
                Parentage
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div
                  className="p-4 rounded-lg"
                  style={{ backgroundColor: theme.backgroundAlt }}
                >
                  <p className="text-xs mb-1" style={{ color: theme.textMuted }}>
                    Sire
                  </p>
                  <p className="font-medium" style={{ color: theme.text }}>
                    {horse.sire}
                  </p>
                </div>
                <div
                  className="p-4 rounded-lg"
                  style={{ backgroundColor: theme.backgroundAlt }}
                >
                  <p className="text-xs mb-1" style={{ color: theme.textMuted }}>
                    Dam
                  </p>
                  <p className="font-medium" style={{ color: theme.text }}>
                    {horse.dam}
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/contact" size="lg" className="flex-1">
                Enquire About This Horse
              </Button>
              <Button href="/horses/for-sale" variant="outline" size="lg">
                View More Horses
              </Button>
            </div>
          </div>
        </div>

        {/* Pedigree Section */}
        <div className="mt-16">
          <h2
            className="text-2xl font-serif font-bold mb-6"
            style={{ color: theme.text }}
          >
            Pedigree
          </h2>
          <div
            className="rounded-lg p-6"
            style={{ backgroundColor: theme.backgroundAlt }}
          >
            <PedigreeChart
              sire={horse.sire}
              dam={horse.dam}
              pedigree={horse.pedigree}
            />
          </div>
        </div>
      </div>

      {/* Cross-links */}
      <CrossLinkBanner />
    </div>
  );
}
