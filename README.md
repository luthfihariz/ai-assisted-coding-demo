<div align="center"><strong>Next.js 15 Admin Dashboard Template</strong></div>
<div align="center">Built with the Next.js App Router</div>
<br />
<div align="center">
<a href="https://next-admin-dash.vercel.app/">Demo</a>
<span> · </span>
<a href="https://vercel.com/templates/next.js/admin-dashboard-tailwind-postgres-react-nextjs">Clone & Deploy</a>
<span>
</div>

## Overview

This is a modern, production-ready admin dashboard template built with cutting-edge technologies and best practices. The application demonstrates a complete product management system with authentication, CRUD operations, and responsive design.

### Tech Stack

- **Framework** - [Next.js 15](https://nextjs.org) with App Router
- **Language** - [TypeScript](https://www.typescriptlang.org)
- **Authentication** - [Auth.js v5](https://authjs.dev) with GitHub OAuth
- **Database** - [Postgres](https://vercel.com/postgres) with [Neon](https://neon.tech/)
- **ORM** - [Drizzle ORM](https://orm.drizzle.team/) with Zod validation
- **Styling** - [Tailwind CSS](https://tailwindcss.com) with CSS Variables
- **UI Components** - [Shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Icons** - [Lucide React](https://lucide.dev/)
- **Analytics** - [Vercel Analytics](https://vercel.com/analytics)
- **Deployment** - [Vercel](https://vercel.com/docs/concepts/next.js/overview)
- **Development** - [Turbopack](https://turbo.build/pack) for fast builds
- **Code Quality** - [Prettier](https://prettier.io) with custom config

## Project Architecture

This application follows modern Next.js best practices and implements several architectural patterns:

### Folder Structure

```
├── app/                          # Next.js App Router
│   ├── (dashboard)/             # Route group for authenticated pages
│   │   ├── actions.ts           # Server actions for CRUD operations
│   │   ├── layout.tsx           # Dashboard layout with navigation
│   │   ├── page.tsx             # Main products page
│   │   ├── providers.tsx        # Client-side providers
│   │   ├── components/          # Page-specific components
│   │   │   ├── add-product-dialog.tsx
│   │   │   ├── edit-product-dialog.tsx
│   │   │   ├── nav-item.tsx
│   │   │   ├── product.tsx
│   │   │   ├── products-table.tsx
│   │   │   ├── search.tsx
│   │   │   └── user.tsx
│   │   └── customers/           # Additional dashboard pages
│   │       └── page.tsx
│   ├── api/                     # API routes
│   │   ├── auth/[...nextauth]/  # NextAuth.js API routes
│   │   │   └── route.ts
│   │   └── seed/               # Database seeding endpoint
│   │       └── route.ts
│   ├── login/                   # Authentication pages
│   │   └── page.tsx
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles
├── components/                  # Reusable UI components
│   ├── ui/                     # Shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   ├── table.tsx
│   │   └── ...
│   └── icons.tsx               # Custom SVG icons
├── lib/                        # Utility libraries
│   ├── auth.ts                 # NextAuth.js configuration
│   ├── db.ts                   # Database schema and operations
│   └── utils.ts                # Utility functions
├── middleware.ts               # Next.js middleware for auth
└── Configuration files...
```

### Design Patterns & Best Practices

#### 1. **App Router Architecture**
- **Route Groups**: Uses `(dashboard)` to organize authenticated routes without affecting URL structure
- **Layouts**: Nested layouts for consistent UI structure and shared components
- **Server Components**: Leverages React Server Components for better performance
- **Client Components**: Strategic use of `'use client'` directive for interactive features

#### 2. **Authentication Pattern**
- **Middleware-based Auth**: Uses Next.js middleware for route protection
- **Session Management**: Integrates Auth.js v5 for secure session handling
- **OAuth Integration**: GitHub OAuth for streamlined user authentication

#### 3. **Data Management**
- **Server Actions**: Modern form handling with Next.js server actions
- **Type-safe Database**: Drizzle ORM with TypeScript for compile-time safety
- **Schema Validation**: Zod integration for runtime data validation
- **Optimistic UI**: Client-side state management for responsive interactions

#### 4. **UI/UX Patterns**
- **Component Composition**: Radix UI primitives for accessible components
- **Design System**: Consistent theming with CSS variables and Tailwind
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Loading States**: Proper loading indicators and skeleton screens

#### 5. **Performance Optimizations**
- **Image Optimization**: Next.js Image component with remote patterns
- **Code Splitting**: Automatic route-based code splitting
- **Server-side Rendering**: SSR for better SEO and initial load performance
- **Caching**: Built-in Next.js caching strategies

#### 6. **Developer Experience**
- **Type Safety**: Full TypeScript coverage with strict mode
- **Code Quality**: Prettier configuration for consistent formatting
- **Hot Reloading**: Turbopack for fast development builds
- **Component Library**: Shadcn/ui for rapid development

## Key Features

### 🔐 Authentication System
- GitHub OAuth integration with Auth.js v5
- Protected routes with middleware
- Session management and user profiles
- Secure sign-in/sign-out flow

### 📊 Product Management
- Full CRUD operations (Create, Read, Update, Delete)
- Real-time search and filtering
- Pagination with optimized queries
- Image upload and management
- Status tracking (Active, Inactive, Archived)

### 🎨 Modern UI Components
- Responsive dashboard layout
- Interactive data tables
- Modal dialogs for forms
- Dropdown menus and tooltips
- Loading states and error handling

### 🚀 Performance Features
- Server-side rendering
- Optimized database queries
- Image optimization
- Code splitting and lazy loading

## Database Schema

The application uses a PostgreSQL database with the following schema:

```sql
CREATE TYPE status AS ENUM ('active', 'inactive', 'archived');

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  image_url TEXT NOT NULL,
  name TEXT NOT NULL,
  status status NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  stock INTEGER NOT NULL,
  available_at TIMESTAMP NOT NULL
);
```

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- PostgreSQL database (Vercel Postgres recommended)
- GitHub OAuth App for authentication

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-coding-demo
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   
   Copy the `.env.example` file to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```

   Required environment variables:
   ```env
   POSTGRES_URL=your_postgres_connection_string
   AUTH_SECRET=your_nextauth_secret
   GITHUB_CLIENT_ID=your_github_oauth_client_id
   GITHUB_CLIENT_SECRET=your_github_oauth_client_secret
   ```

4. **Set up the database**
   
   Create the database table using the schema above, or use Drizzle migrations:
   ```bash
   pnpm drizzle-kit push:pg
   ```

5. **Seed the database (optional)**
   
   Uncomment the seed route in `app/api/seed/route.ts` and visit:
   ```
   http://localhost:3000/api/seed
   ```

6. **Start the development server**
   ```bash
   pnpm dev
   ```

7. **Access the application**
   
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Deployment on Vercel

1. **Connect to Vercel**
   ```bash
   npm i -g vercel
   vercel link
   ```

2. **Set up Postgres database**
   - Create a Vercel Postgres database
   - Copy the connection string to your environment variables

3. **Pull environment variables**
   ```bash
   vercel env pull
   ```

4. **Deploy**
   ```bash
   vercel --prod
   ```

## Development Workflow

### Code Organization

The project follows a modular architecture with clear separation of concerns:

- **`app/`** - Next.js App Router with file-based routing
- **`components/`** - Reusable UI components following atomic design principles
- **`lib/`** - Business logic, database operations, and utility functions
- **Route Groups** - `(dashboard)` groups related pages without affecting URLs

### Component Patterns

#### Server Components (Default)
```tsx
// app/(dashboard)/page.tsx
export default async function ProductsPage() {
  const { products } = await getProducts();
  return <ProductsTable products={products} />;
}
```

#### Client Components (Interactive)
```tsx
// app/(dashboard)/add-product-dialog.tsx
'use client';
export function AddProductDialog() {
  const [open, setOpen] = useState(false);
  // Interactive logic here
}
```

#### Server Actions (Form Handling)
```tsx
// app/(dashboard)/actions.ts
'use server';
export async function createProduct(formData: FormData) {
  // Server-side form processing
}
```

### Database Operations

The application uses Drizzle ORM with type-safe operations:

```typescript
// Type-safe schema definition
export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  status: statusEnum('status').notNull(),
  // ...
});

// Type inference
export type SelectProduct = typeof products.$inferSelect;
```

### Authentication Flow

1. **Middleware Protection**: Routes are protected at the middleware level
2. **OAuth Integration**: GitHub OAuth with Auth.js v5
3. **Session Management**: Secure session handling with JWT
4. **Route Groups**: Authenticated routes grouped under `(dashboard)`

## Contributing

### Development Setup

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes following the established patterns
4. Ensure TypeScript compilation: `pnpm build`
5. Format code: `pnpm format` (uses Prettier)
6. Submit a pull request

### Code Standards

- **TypeScript**: Strict mode enabled for type safety
- **Components**: Use functional components with hooks
- **Styling**: Tailwind CSS with consistent design tokens
- **Accessibility**: Radix UI primitives for accessible components
- **Performance**: Optimize images and use Server Components when possible

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## Acknowledgments

- [Vercel](https://vercel.com) for the deployment platform and database
- [Shadcn/ui](https://ui.shadcn.com) for the beautiful component library
- [Next.js](https://nextjs.org) team for the amazing framework
- [Drizzle ORM](https://orm.drizzle.team) for the type-safe database layer
