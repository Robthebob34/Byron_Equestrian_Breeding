'use client';

import React from 'react';
import Link from 'next/link';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

// TikTok icon component (not in lucide-react)
const TikTokIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const footerNavigation = {
  horses: [
    { name: 'Foals & Young Horses', href: '/horses/for-sale' },
    { name: 'Broodmares', href: '/horses/broodmares' },
    { name: 'Stallions', href: '/horses/stallions' },
    { name: 'In Training', href: '/horses/in-training' },
    { name: 'Performance Team', href: '/horses/performance-team' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ],
};

export default function Footer() {
  const { theme, siteConfig } = useTheme();

  return (
    <footer style={{ backgroundColor: theme.backgroundDark }}>
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span
                className="text-2xl font-serif font-bold"
                style={{ color: theme.textLight }}
              >
                {siteConfig.name}
              </span>
            </Link>
            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: theme.textMuted }}
            >
              {siteConfig.description}
            </p>
            {/* Social Links */}
            <div className="mt-6 flex space-x-4">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full transition-colors duration-200"
                style={{ backgroundColor: theme.primaryLight }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = theme.primaryLight;
                }}
              >
                <Instagram className="h-5 w-5" style={{ color: theme.textLight }} />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full transition-colors duration-200"
                style={{ backgroundColor: theme.primaryLight }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = theme.primaryLight;
                }}
              >
                <Facebook className="h-5 w-5" style={{ color: theme.textLight }} />
              </a>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full transition-colors duration-200"
                style={{ backgroundColor: theme.primaryLight }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = theme.primaryLight;
                }}
              >
                <TikTokIcon className="h-5 w-5" style={{ color: theme.textLight }} />
              </a>
            </div>
          </div>

          {/* Horses Links */}
          <div>
            <h3
              className="text-sm font-semibold uppercase tracking-wider"
              style={{ color: theme.accent }}
            >
              Our Horses
            </h3>
            <ul className="mt-4 space-y-3">
              {footerNavigation.horses.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: theme.textMuted }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = theme.textLight;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = theme.textMuted;
                    }}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3
              className="text-sm font-semibold uppercase tracking-wider"
              style={{ color: theme.accent }}
            >
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {footerNavigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: theme.textMuted }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = theme.textLight;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = theme.textMuted;
                    }}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3
              className="text-sm font-semibold uppercase tracking-wider"
              style={{ color: theme.accent }}
            >
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin
                  className="h-5 w-5 flex-shrink-0 mt-0.5"
                  style={{ color: theme.accent }}
                />
                <span className="text-sm" style={{ color: theme.textMuted }}>
                  {siteConfig.contact.address}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 flex-shrink-0" style={{ color: theme.accent }} />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="text-sm transition-colors duration-200"
                  style={{ color: theme.textMuted }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = theme.textLight;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = theme.textMuted;
                  }}
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 flex-shrink-0" style={{ color: theme.accent }} />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm transition-colors duration-200"
                  style={{ color: theme.textMuted }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = theme.textLight;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = theme.textMuted;
                  }}
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="mt-12 pt-8 border-t"
          style={{ borderColor: theme.primaryLight }}
        >
          <p className="text-center text-sm" style={{ color: theme.textMuted }}>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
