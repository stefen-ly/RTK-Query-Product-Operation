# RTK Product Management App - Complete Structure

## Project Overview
A complete product management system built with Next.js 16, Redux Toolkit Query (RTK Query), and Tailwind CSS.

## File Structure

### Redux Setup
```
lib/
├── store.ts                          # Redux store configuration with RTK Query
├── types/
│   └── product-type.ts              # TypeScript types for products and categories
└── features/
    └── products/
        └── productApi.ts            # RTK Query API endpoints
```

### Pages & Routing
```
app/
├── layout.tsx                       # Root layout with StoreProvider & Toaster
├── page.tsx                         # Redirects to /dashboard
├── StoreProvider.tsx                # Redux provider wrapper
├── api/products/
│   ├── route.ts                     # GET/POST products endpoints
│   └── [id]/
│       └── route.ts                 # GET/PUT/DELETE product by ID
└── (admin)/                         # Admin layout group
    ├── layout.tsx                   # Admin layout with sidebar
    ├── dashboard/
    │   └── page.tsx                 # Dashboard overview
    ├── products/
    │   ├── page.tsx                 # Products list
    │   ├── create/
    │   │   └── page.tsx             # Create product page
    │   └── edit/[id]/
    │       └── page.tsx             # Edit product page
    └── updateproduct.tsx            # Update product page (unused)
```

### Components
```
components/
├── app-sidebar.tsx                  # Navigation sidebar
├── forms/
│   ├── product-form.tsx             # Create product form
│   ├── update-product-form.tsx      # Update product form
│   └── delete-product-form.tsx      # Delete product form
├── products/
│   └── product-list.tsx             # Products table with actions
└── ui/                              # shadcn/ui components (auto-generated)
```

## API Endpoints

### Base URL
- Local: `/api`
- External: `https://api.escuelajs.co/api/v1` (configurable via NEXT_PUBLIC_API_URL)

### Endpoints
| Method | Path | Description |
|--------|------|-------------|
| GET | `/products` | Get all products |
| POST | `/products` | Create new product |
| GET | `/products/[id]` | Get product by ID |
| PUT | `/products/[id]` | Update product |
| DELETE | `/products/[id]` | Delete product |

## Data Types

### ProductResponse
```typescript
{
  id: number
  title: string
  slug: string
  price: number
  description: string
  category: Category
  images: string[]
  creationAt: string
  updatedAt: string
}
```

### Category
```typescript
{
  id: number
  name: string
  slug: string
  image: string
  creationAt: string
  updatedAt: string
}
```

### CreateProductPayload
```typescript
{
  title: string
  price: number
  description: string
  categoryId: number
  images: string[]
}
```

## Redux Setup

### Store Configuration
- Configured with RTK Query
- Tag-based cache invalidation
- Automatic cache management

### Hooks
```typescript
// Queries
useGetProductsQuery()           // Get all products
useGetProductByIdQuery(id)      // Get single product

// Mutations
usePostProductMutation()        // Create product
useUpdateProductMutation()      // Update product
useDeleteProductMutation()      // Delete product

// Redux hooks
useAppDispatch()                // Typed dispatch
useAppSelector()                // Typed selector
```

## Form Validation

### Product Form (Create)
- Title: 5-32 characters
- Description: 20-100 characters
- Price: > 0
- Uses React Hook Form + Zod

### Update Form
- Same validation as create
- Loads existing product data
- Requires Product ID & Category ID to fetch

### Delete Form
- Simple ID input
- Confirmation before deletion

## Navigation

### Sidebar Menu Items
1. **Dashboard** - `/dashboard` - Overview and statistics
2. **Products** - `/products` - List all products
3. **Create Product** - `/products/create` - Add new product

## Features

✓ Real-time data fetching with RTK Query
✓ Automatic cache management
✓ Form validation with React Hook Form
✓ Toast notifications with Sonner
✓ Type-safe Redux with TypeScript
✓ Responsive layout with Tailwind CSS
✓ Server components with Next.js 16
✓ Modern UI with shadcn/ui components

## Environment Variables

```env
NEXT_PUBLIC_API_URL=https://api.escuelajs.co/api/v1  # Optional API base URL
```

## Running the App

1. Install dependencies: `pnpm install`
2. Run dev server: `pnpm dev`
3. Navigate to `http://localhost:3000`
4. Automatically redirects to `/dashboard`

## Key Implementation Details

- **State Management**: Redux Toolkit with RTK Query
- **Form Handling**: React Hook Form + Zod validation
- **UI Framework**: Tailwind CSS + shadcn/ui
- **API Integration**: RTK Query with automatic caching
- **Async Params**: Next.js 16 pattern for route params

This structure provides a scalable, maintainable foundation for building admin dashboards and CRUD applications.
