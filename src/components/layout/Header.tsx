'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const navigation = [
  { name: 'Home', href: '/' },
  {
    name: 'Horses',
    href: '#',
    children: [
      { name: 'Foals & Young Horses for Sale', href: '/horses/for-sale' },
      { name: 'Broodmares', href: '/horses/broodmares' },
      { name: 'Stallions', href: '/horses/stallions' },
      { name: 'Young Horses in Training', href: '/horses/in-training' },
      { name: 'Performance Team', href: '/horses/performance-team' },
    ],
  },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const { theme, siteConfig } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [horsesDropdownOpen, setHorsesDropdownOpen] = useState(false);

  return (
    <header
      className="fixed w-full z-50 transition-all duration-300"
      style={{ backgroundColor: theme.backgroundDark }}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <span
              className="text-2xl font-serif font-bold tracking-wide"
              style={{ color: theme.textLight }}
            >
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.children ? (
                  <div
                    className="relative group"
                    onMouseEnter={() => setHorsesDropdownOpen(true)}
                    onMouseLeave={() => setHorsesDropdownOpen(false)}
                  >
                    <button
                      className="flex items-center space-x-1 text-sm font-medium transition-colors duration-200 py-2"
                      style={{ color: theme.textLight }}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${horsesDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {/* Invisible bridge to prevent gap */}
                    <div className="absolute left-0 w-64 h-2 top-full" />
                    {horsesDropdownOpen && (
                      <div
                        className="absolute left-0 top-full pt-2 w-64"
                      >
                        <div
                          className="rounded-md shadow-lg py-2"
                          style={{ backgroundColor: theme.background }}
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.name}
                              href={child.href}
                              className="block px-4 py-2 text-sm transition-colors duration-200"
                              style={{ color: theme.text }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = theme.accentLight;
                                e.currentTarget.style.color = theme.accent;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                                e.currentTarget.style.color = theme.text;
                              }}
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="text-sm font-medium transition-colors duration-200"
                    style={{ color: theme.textLight }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = theme.accent;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = theme.textLight;
                    }}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              className="px-5 py-2 text-sm font-medium rounded transition-all duration-200"
              style={{
                backgroundColor: theme.buttonPrimary,
                color: theme.textLight,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = theme.buttonPrimaryHover;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = theme.buttonPrimary;
              }}
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: theme.textLight }}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden py-4 border-t"
            style={{ borderColor: theme.primaryLight }}
          >
            {navigation.map((item) => (
              <div key={item.name}>
                {item.children ? (
                  <>
                    <button
                      className="w-full text-left py-3 text-base font-medium flex items-center justify-between"
                      style={{ color: theme.textLight }}
                      onClick={() => setHorsesDropdownOpen(!horsesDropdownOpen)}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          horsesDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {horsesDropdownOpen && (
                      <div className="pl-4">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="block py-2 text-sm"
                            style={{ color: theme.textMuted }}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-3 text-base font-medium"
                    style={{ color: theme.textLight }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              className="block mt-4 px-5 py-3 text-center text-base font-medium rounded"
              style={{
                backgroundColor: theme.buttonPrimary,
                color: theme.textLight,
              }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Enquire Now
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
