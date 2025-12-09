# Byron Equestrian Breeding Website

A professional equestrian breeding website built with Next.js, React, and Tailwind CSS.

## Features

- **Selectable Color Themes**: Choose between Black/White, Black/White/Gold, or Black/White/Silver
- **Responsive Design**: Optimized for all devices
- **SEO Ready**: Proper meta tags and structured content
- **Easy Content Management**: Update horse listings via JSON file

## Pages

- **Homepage**: Hero banner, featured horses, and CTAs
- **Horses for Sale**: Foals and young horses gallery with detail pages
- **Broodmares**: Our breeding mares with pedigrees
- **Stallions**: Standing stallions with breeding information
- **Young Horses in Training**: Horses in development
- **Performance Team**: Competition horses (not for sale)
- **About**: Stud information and team
- **Contact**: Contact form and information

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Theme Configuration

To change the color theme, edit `src/config/theme.ts`:

```typescript
// Change this value to switch themes:
// - 'blackWhite': Classic black and white
// - 'blackWhiteGold': Elegant black, white, and gold
// - 'blackWhiteSilver': Sophisticated black, white, and silver

export const ACTIVE_THEME: ThemeName = 'blackWhiteGold';
```

## Updating Horse Listings

Horse data is stored in `src/data/horses.json`. The file contains:

- `foals`: Foals available for sale
- `youngHorsesForSale`: Started horses for sale
- `broodmares`: Breeding mares
- `stallions`: Standing stallions
- `youngHorsesInTraining`: Horses in training programs
- `performanceTeam`: Competition horses

Each horse entry includes:
- Basic info (name, sire, dam, birth year, color, height)
- Description
- Images array (add image paths to `public/images/horses/`)
- Pedigree information
- Status/achievements as applicable

## Adding Images

1. Place horse images in `public/images/horses/`
2. Update the image paths in `horses.json`
3. For the hero banner, add `hero-placeholder.jpg` to `public/images/`

Recommended image sizes:
- Horse cards: 800x600px
- Detail pages: 1200x900px
- Hero banner: 1920x1080px

## Cross-Links Configuration

Update the cross-link URLs in `src/config/theme.ts`:

```typescript
export const siteConfig = {
  // ...
  ridingSchoolUrl: 'https://your-riding-school-url.com',
  constructionUrl: 'https://your-construction-url.com',
  // ...
};
```

## Social Media & Contact

Update social media links and contact information in `src/config/theme.ts`:

```typescript
export const siteConfig = {
  // ...
  social: {
    instagram: 'https://instagram.com/yourhandle',
    facebook: 'https://facebook.com/yourpage',
    tiktok: 'https://tiktok.com/@yourhandle',
  },
  contact: {
    email: 'your@email.com',
    phone: '+61 2 1234 5678',
    address: 'Your Address Here',
  },
};
```

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── about/
│   ├── contact/
│   ├── horses/
│   │   ├── broodmares/
│   │   ├── for-sale/
│   │   ├── in-training/
│   │   ├── performance-team/
│   │   └── stallions/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/            # Header, Footer
│   └── ui/                # Reusable UI components
├── config/
│   └── theme.ts           # Theme configuration
├── context/
│   └── ThemeContext.tsx   # Theme provider
├── data/
│   └── horses.json        # Horse data
└── types/
    └── horse.ts           # TypeScript types
```

## Deployment

This site can be deployed to:
- Vercel (recommended)
- Netlify
- Any static hosting with Node.js support

```bash
npm run build
```

## Tech Stack

- **Framework**: Next.js 15
- **UI**: React 19
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Playfair Display (headings), Inter (body)
- **Language**: TypeScript
