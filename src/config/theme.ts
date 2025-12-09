/**
 * Theme Configuration for Byron Equestrian Breeding
 * 
 * Change the ACTIVE_THEME variable to switch between color palettes:
 * - 'blackWhite': Classic black and white
 * - 'blackWhiteGold': Elegant black, white, and gold
 * - 'blackWhiteSilver': Sophisticated black, white, and silver
 */

export type ThemeName = 'blackWhite' | 'blackWhiteGold' | 'blackWhiteSilver';

// ============================================
// CHANGE THIS VALUE TO SWITCH THEMES
// ============================================
export const ACTIVE_THEME: ThemeName = 'blackWhiteGold';

export interface ThemeColors {
  // Primary colors
  primary: string;
  primaryHover: string;
  primaryLight: string;
  
  // Background colors
  background: string;
  backgroundAlt: string;
  backgroundDark: string;
  
  // Text colors
  text: string;
  textMuted: string;
  textLight: string;
  
  // Accent colors
  accent: string;
  accentHover: string;
  accentLight: string;
  
  // Border colors
  border: string;
  borderLight: string;
  
  // Button colors
  buttonPrimary: string;
  buttonPrimaryHover: string;
  buttonSecondary: string;
  buttonSecondaryHover: string;
  
  // Hero overlay
  heroOverlay: string;
  
  // Card colors
  cardBg: string;
  cardBorder: string;
}

export const themes: Record<ThemeName, ThemeColors> = {
  blackWhite: {
    primary: '#000000',
    primaryHover: '#1a1a1a',
    primaryLight: '#333333',
    
    background: '#ffffff',
    backgroundAlt: '#f5f5f5',
    backgroundDark: '#000000',
    
    text: '#000000',
    textMuted: '#666666',
    textLight: '#ffffff',
    
    accent: '#000000',
    accentHover: '#333333',
    accentLight: '#e5e5e5',
    
    border: '#000000',
    borderLight: '#e5e5e5',
    
    buttonPrimary: '#000000',
    buttonPrimaryHover: '#333333',
    buttonSecondary: '#ffffff',
    buttonSecondaryHover: '#f5f5f5',
    
    heroOverlay: 'rgba(0, 0, 0, 0.5)',
    
    cardBg: '#ffffff',
    cardBorder: '#e5e5e5',
  },
  
  blackWhiteGold: {
    primary: '#000000',
    primaryHover: '#1a1a1a',
    primaryLight: '#333333',
    
    background: '#ffffff',
    backgroundAlt: '#faf9f6',
    backgroundDark: '#0a0a0a',
    
    text: '#000000',
    textMuted: '#555555',
    textLight: '#ffffff',
    
    accent: '#c9a227',
    accentHover: '#b8922a',
    accentLight: '#f5ecd3',
    
    border: '#c9a227',
    borderLight: '#e8dfc0',
    
    buttonPrimary: '#c9a227',
    buttonPrimaryHover: '#b8922a',
    buttonSecondary: '#000000',
    buttonSecondaryHover: '#1a1a1a',
    
    heroOverlay: 'rgba(0, 0, 0, 0.55)',
    
    cardBg: '#ffffff',
    cardBorder: '#e8dfc0',
  },
  
  blackWhiteSilver: {
    primary: '#000000',
    primaryHover: '#1a1a1a',
    primaryLight: '#333333',
    
    background: '#ffffff',
    backgroundAlt: '#f8f9fa',
    backgroundDark: '#0a0a0a',
    
    text: '#000000',
    textMuted: '#6c757d',
    textLight: '#ffffff',
    
    accent: '#8a8d91',
    accentHover: '#6c6f73',
    accentLight: '#e9ecef',
    
    border: '#8a8d91',
    borderLight: '#dee2e6',
    
    buttonPrimary: '#6c757d',
    buttonPrimaryHover: '#5a6268',
    buttonSecondary: '#000000',
    buttonSecondaryHover: '#1a1a1a',
    
    heroOverlay: 'rgba(0, 0, 0, 0.5)',
    
    cardBg: '#ffffff',
    cardBorder: '#dee2e6',
  },
};

export const getTheme = (): ThemeColors => themes[ACTIVE_THEME];

export const siteConfig = {
  name: 'Byron Equestrian',
  tagline: 'Excellence in Breeding',
  description: 'Premier equestrian breeding facility specializing in quality sport horses. Discover our foals, broodmares, stallions, and performance horses.',
  
  // Cross-link URLs - Update these with actual URLs
  ridingSchoolUrl: 'https://riding-school.example.com',
  constructionUrl: 'https://construction.example.com',
  
  // Social media links
  social: {
    instagram: 'https://instagram.com/byronequestrian',
    facebook: 'https://facebook.com/byronequestrian',
    tiktok: 'https://tiktok.com/@byronequestrian',
  },
  
  // Contact information
  contact: {
    email: 'info@byronequestrian.com',
    phone: '+61 2 1234 5678',
    address: '568 Myocum Road, Myocum, NSW 2481, Australia',
  },
};
