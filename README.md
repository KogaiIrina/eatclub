# EatClub

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State/Data Fetching**: [TanStack Query (React Query)](https://tanstack.com/query/latest)
- **Validation**: [Zod](https://zod.dev/) for runtime type checking of API responses.
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Vitest](https://vitest.dev/)

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone git@github.com:KogaiIrina/eatclub.git
   cd eatclub
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/              # Next.js App Router pages and API routes
│   ├── api/          # Internal API proxies (e.g., /api/restaurants)
│   └── page.tsx      # Main entry point (Home)
├── components/       # Reusable UI components (RestaurantList, Filters, etc.)
├── hooks/            # Custom React hooks (e.g., useRestaurants)
├── lib/              # Utilities, constants, and helper functions
├── types/            # TypeScript type definitions and Zod schemas
└── __tests__/        # Unit and integration tests
```

## Scripts

- `npm run dev`
- `npm run build`
- `npm start`
- `npm test`
