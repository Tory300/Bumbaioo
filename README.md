# Bumbaioo E-commerce

Premium streetwear and urban luxury e-commerce built with Next.js 15, React 19, and Tailwind 4.

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Database Setup (MySQL Demo)

1. Create a MySQL database:
```bash
mysql -u root -p < sql/database.sql
```

2. Update `.env` with your MySQL credentials:
```env
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=bumbaioo
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run typecheck` | TypeScript type checking |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest unit tests |
| `npm run test:ui` | Run Playwright E2E tests |

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: React 19 + Tailwind 4
- **State**: Zustand 5
- **Validation**: Zod 4
- **Database**: MySQL (demo) / Supabase (production)
- **Tests**: Vitest + Playwright

## Project Structure

```
src/
├── app/           # Next.js App Router pages
├── components/    # React components
│   ├── ui/        # Base UI components
│   ├── navbar/    # Navigation
│   ├── product/   # Product components
│   ├── category/ # Category components
│   ├── hero/      # Hero sections
│   └── footer/    # Footer
├── actions/       # Server Actions
├── types/         # TypeScript types
├── hooks/         # Custom React hooks
├── lib/           # Utilities
├── store/         # Zustand stores
└── data/          # Mock data
```

## Design System

Based on the Bumbaioo Style E-commerce Design System:
- **Colors**: Dark minimal palette (#0B0B0B, #1E1E1E, #3B6EA8)
- **Typography**: Anton (display), Montserrat (headings), Inter (body)
- **Spacing**: 8px base grid