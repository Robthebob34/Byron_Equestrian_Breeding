'use client';

import { useTheme } from '@/context/ThemeContext';
import CrossLinkBanner from '@/components/ui/CrossLinkBanner';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';

// TikTok icon component
const TikTokIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

export default function ContactPage() {
  const { theme, siteConfig } = useTheme();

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
            Contact Us
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: theme.textMuted }}
          >
            We&apos;d love to hear from you. Get in touch to discuss our horses,
            breeding services, or to arrange a visit.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20" style={{ backgroundColor: theme.background }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map */}
            <div>
              <h2
                className="text-2xl font-serif font-bold mb-6"
                style={{ color: theme.text }}
              >
                Find Us
              </h2>
              <div
                className="rounded-lg overflow-hidden"
                style={{ border: `1px solid ${theme.cardBorder}` }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3528.5!2d153.5!3d-28.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b90e9c5c5c5c5c5%3A0x0!2s568%20Myocum%20Rd%2C%20Myocum%20NSW%202481!5e0!3m2!1sen!2sau!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Byron Equestrian Location"
                />
              </div>
              <div
                className="mt-4 p-4 rounded-lg"
                style={{ backgroundColor: theme.backgroundAlt }}
              >
                <p className="font-semibold" style={{ color: theme.text }}>
                  568 Myocum Road
                </p>
                <p style={{ color: theme.textMuted }}>
                  Myocum, NSW 2481, Australia
                </p>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=568+Myocum+Road+Myocum+NSW+2481+Australia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-sm font-medium transition-colors"
                  style={{ color: theme.accent }}
                >
                  Get Directions →
                </a>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h2
                className="text-2xl font-serif font-bold mb-6"
                style={{ color: theme.text }}
              >
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div
                  className="flex items-start space-x-4 p-4 rounded-lg"
                  style={{ backgroundColor: theme.backgroundAlt }}
                >
                  <MapPin className="h-6 w-6 mt-1" style={{ color: theme.accent }} />
                  <div>
                    <h3
                      className="font-semibold mb-1"
                      style={{ color: theme.text }}
                    >
                      Address
                    </h3>
                    <p style={{ color: theme.textMuted }}>
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-start space-x-4 p-4 rounded-lg"
                  style={{ backgroundColor: theme.backgroundAlt }}
                >
                  <Phone className="h-6 w-6 mt-1" style={{ color: theme.accent }} />
                  <div>
                    <h3
                      className="font-semibold mb-1"
                      style={{ color: theme.text }}
                    >
                      Phone
                    </h3>
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="transition-colors"
                      style={{ color: theme.textMuted }}
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                <div
                  className="flex items-start space-x-4 p-4 rounded-lg"
                  style={{ backgroundColor: theme.backgroundAlt }}
                >
                  <Mail className="h-6 w-6 mt-1" style={{ color: theme.accent }} />
                  <div>
                    <h3
                      className="font-semibold mb-1"
                      style={{ color: theme.text }}
                    >
                      Email
                    </h3>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="transition-colors"
                      style={{ color: theme.textMuted }}
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div
                  className="flex items-start space-x-4 p-4 rounded-lg"
                  style={{ backgroundColor: theme.backgroundAlt }}
                >
                  <Clock className="h-6 w-6 mt-1" style={{ color: theme.accent }} />
                  <div>
                    <h3
                      className="font-semibold mb-1"
                      style={{ color: theme.text }}
                    >
                      Visiting Hours
                    </h3>
                    <p style={{ color: theme.textMuted }}>
                      By appointment only
                    </p>
                    <p className="text-sm" style={{ color: theme.textMuted }}>
                      Please contact us to arrange a visit
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h3
                  className="font-semibold mb-4"
                  style={{ color: theme.text }}
                >
                  Follow Us
                </h3>
                <div className="flex space-x-4">
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full transition-colors"
                    style={{ backgroundColor: theme.backgroundAlt }}
                  >
                    <Instagram className="h-6 w-6" style={{ color: theme.accent }} />
                  </a>
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full transition-colors"
                    style={{ backgroundColor: theme.backgroundAlt }}
                  >
                    <Facebook className="h-6 w-6" style={{ color: theme.accent }} />
                  </a>
                  <a
                    href={siteConfig.social.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full transition-colors"
                    style={{ backgroundColor: theme.backgroundAlt }}
                  >
                    <TikTokIcon className="h-6 w-6" style={{ color: theme.accent }} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-links */}
      <CrossLinkBanner />
    </div>
  );
}
