# TechMart - Modern E-Commerce Platform

A production-ready e-commerce website inspired by BDShop.com, built with **Next.js 15 (App Router)**, **MongoDB (Mongoose)**, and **Tailwind CSS**.

![TechMart](https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=400&fit=crop)

## ✨ Features

### 🛒 Storefront
- **Homepage**: Hero slider, flash deals with countdown timer, category cards, featured products grid
- **Product Catalog**: Category filtering, search with live results, sorting options
- **Product Details**: Multi-image gallery with lightbox, specifications table, variant selection, stock indicator
- **Cart**: Slide-over cart drawer with quantity controls
- **Checkout**: Shipping form, COD & mobile banking payment options
- **Order Tracking**: Track orders by order number with progress visualization

### 🔧 Admin Panel (`/admin`)
- **Dashboard**: Stats overview with quick actions
- **Product Management**: Full CRUD with images, specifications, variants, flash sale settings
- **Category Management**: Emoji icons, sort order
- **Order Management**: View orders, update status (Pending → Processing → Shipped → Delivered)
- **Banner Management**: Hero slider and sidebar promotional banners
- **Site Settings**: Dynamic branding (logo, name, colors), contact info, social links, policies
- **Code Injector**: Add custom `<head>` and `<body>` scripts (Google Analytics, Facebook Pixel, etc.)

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Database**: MongoDB with Mongoose ODM
- **Styling**: Tailwind CSS 4
- **Authentication**: JWT with bcryptjs
- **TypeScript**: Full type safety
- **Deployment**: Vercel-ready

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/techmart-ecommerce.git
   cd techmart-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your MongoDB URI:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/techmart
   JWT_SECRET=your-super-secret-jwt-key
   ```

4. **Seed the database**
   ```bash
   npm run seed
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open the app**
   - Storefront: [http://localhost:3000](http://localhost:3000)
   - Admin Panel: [http://localhost:3000/admin](http://localhost:3000/admin)

### Admin Login

- **Email**: `admin@techmart.com`
- **Password**: `admin123`

## 📁 Project Structure

```
├── public/              # Static assets
├── scripts/
│   └── seed.ts          # Database seed script
├── src/
│   ├── app/
│   │   ├── (store)/     # Storefront pages (route group)
│   │   │   ├── page.tsx           # Homepage
│   │   │   ├── products/[slug]/   # Product details
│   │   │   ├── category/[slug]/   # Category page
│   │   │   ├── checkout/          # Checkout page
│   │   │   ├── track-order/       # Order tracking
│   │   │   └── policies/          # Store policies
│   │   ├── admin/       # Admin panel pages
│   │   │   ├── page.tsx           # Dashboard
│   │   │   ├── products/          # Product management
│   │   │   ├── categories/        # Category management
│   │   │   ├── orders/            # Order management
│   │   │   ├── banners/           # Banner management
│   │   │   ├── settings/          # Site settings
│   │   │   └── custom-codes/      # Code injection
│   │   └── api/         # API routes
│   ├── components/      # React components
│   ├── lib/             # Utilities (auth, mongodb)
│   ├── models/          # Mongoose schemas
│   └── store/           # Client-side state (cart)
├── .env.example         # Environment template
├── next.config.ts       # Next.js configuration
├── package.json
└── README.md
```

## 🗄️ Database Schema

### Collections

- **categories**: Product categories with slug and emoji icons
- **products**: Full product data with images, specs, variants
- **orders**: Customer orders with items, shipping, status
- **banners**: Hero and sidebar promotional banners
- **sitesettings**: Key-value store for dynamic site configuration
- **adminusers**: Admin authentication
- **customcodes**: Custom script injections

## 🚀 Deployment to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/techmart-ecommerce.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `MONGODB_URI`: Your MongoDB Atlas connection string
     - `JWT_SECRET`: A secure random string
   - Deploy!

3. **Seed the production database**
   ```bash
   MONGODB_URI="your-production-mongodb-uri" npm run seed
   ```

## 🔒 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | Secret key for JWT tokens | Yes |

## 📝 API Endpoints

### Public
- `GET /api/products` - List products (with search, filter, sort)
- `GET /api/products/[slug]` - Get product details
- `GET /api/categories` - List categories
- `GET /api/banners` - Get banners
- `GET /api/settings` - Get site settings
- `POST /api/orders` - Place order
- `GET /api/orders/[id]` - Track order

### Admin (requires authentication)
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Verify token
- `PUT /api/settings` - Update settings
- `POST/PUT/DELETE /api/products/*` - Manage products
- `POST/PUT/DELETE /api/categories/*` - Manage categories
- `PUT /api/orders/[id]` - Update order status
- `POST/PUT/DELETE /api/banners/*` - Manage banners
- `POST/PUT/DELETE /api/custom-codes/*` - Manage code injections

## 📄 License

MIT License - feel free to use this project for your own e-commerce needs!

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

Built with ❤️ using Next.js, MongoDB, and Tailwind CSS
