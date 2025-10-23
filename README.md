<h1 align="center">Sixth Dimension E-Commerce</h1>

A modern, elegant e-commerce web application built with React, TypeScript, and Tailwind CSS. Sixth Dimension offers a seamless shopping experience with features like wishlist management, shopping cart, order tracking, and multiple curated collections.

<span align="center">

![Sixth Dimension](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-19.x-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.x-38bdf8.svg)

</span>

<p align="center">
   <img src="./public/landing-page.png" alt="Sixth Dimension — Landing page screenshot" style="max-width:100%;height:auto;">
</p>

## ✨ Features

### Core Shopping Features

- **Product Catalog**: Browse through carefully curated collections
- **Advanced Search**: Quick product search with real-time filtering
- **Category Navigation**: Shop by categories (Tops, Dresses, Sweaters, Bottoms, Accessories, Swimwear)
- **Product Details**: Comprehensive product information with image galleries
- **Size & Color Selection**: Choose from available sizes and colors
- **Related Products**: Discover similar items

### Shopping Experience

- **Shopping Bag**: Add multiple items with size/color variants
- **Wishlist**: Save favorite items for later
- **Checkout Flow**: Streamlined checkout process
- **Order Confirmation**: Detailed order summaries with unique order IDs

### User Features

- **Order History**: Track all past orders
- **Order Tracking**: Real-time order status updates
- **Profile Management**: View and manage account information
- **Persistent Data**: Local storage for wishlist and order history

### UI/UX Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Smooth Animations**: Elegant transitions and micro-interactions
- **Image Loading**: Skeleton loaders for better perceived performance
- **Accessibility**: ARIA labels and semantic HTML

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/ZulfiFazhar/sixth-dimension-ecommerce.git
   cd sixth-dimension-ecommerce
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
# or
yarn build
```

The production-ready files will be in the `dist` directory.

## 📁 Project Structure

```
sixth-dimension/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── CategoryGrid.tsx  # Category navigation grid
│   │   ├── Footer.tsx        # Site footer
│   │   ├── Header.tsx        # Navigation header
│   │   ├── Hero.tsx          # Landing page hero section
│   │   ├── ImageWithSkeleton.tsx  # Image with loading skeleton
│   │   ├── ProductDetail.tsx # Product detail view
│   │   ├── ProductGrid.tsx   # Product listing grid
│   │   ├── ShoppingBag.tsx   # Shopping cart component
│   │   └── icons.tsx         # SVG icon components
│   │
│   └── pages/                # Page-level components
│       ├── CheckoutPage.tsx  # Checkout flow
│       ├── OrderConfirmationPage.tsx
│       ├── OrderDetailsPage.tsx
│       ├── OrderTrackingPage.tsx
│       ├── ProfilePage.tsx   # User profile & orders
│       ├── ShopPage.tsx      # Product listing page
│       └── WishlistPage.tsx  # Saved items
│
├── constants.ts              # Product catalog data
├── types.ts                  # TypeScript type definitions
├── utils.ts                  # Utility functions
├── App.tsx                   # Main application component
├── index.tsx                 # Application entry point
├── index.html                # HTML template
├── vite.config.ts            # Vite configuration
└── README.md                 # This file
```

## 🎨 Tech Stack

### Core

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server

### Styling

- **Tailwind CSS** - Utility-first CSS framework
- **Custom Animations** - Smooth transitions and effects
- **Google Fonts** - Inter & Playfair Display

### State Management

- **React Hooks** - useState, useEffect, useMemo
- **Local Storage** - Persistent wishlist and order history

## 🔧 Configuration

### Vite Config

```typescript
// vite.config.ts
- Port: 3000
- Host: 0.0.0.0
- Alias: @ points to project root
```

### Tailwind CSS

The project uses Tailwind CSS via CDN for rapid prototyping. For production, consider installing Tailwind locally:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## 📦 Key Components

### Product Management

```typescript
// Add to cart with variants
handleAddToCart(product, size, color, quantity);

// Toggle wishlist
handleToggleWishlist(productId);
```

### Navigation

```typescript
// Navigate to different pages
handleNavigate(page: Page)

// Navigate to category
handleNavigateToCategory(category: string)
```

### Order Management

```typescript
// Place order
handlePlaceOrder()

// Track order
handleNavigateToTracking(orderId: string)
```

## 🎯 Collections

- **New Arrivals** - Latest products
- **Artist Collection** - Exclusive artist collaborations
- **Room 501 Collection** - Special curated items

## 💾 Data Persistence

The application uses browser's `localStorage` for:

- Wishlist items
- Order history

Data persists across sessions and page refreshes.

## 🎨 Styling & Animations

### Custom Animations

- `fade-in-up` - Smooth page transitions
- `fade-in-right` - Sidebar animations
- `pulse-badge` - Badge notification effects
- `bounce-short` - Cart icon animations
- `fade-out-shrink` - Item removal animations
- `shimmer` - Image loading skeleton

### Responsive Breakpoints

```css
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large devices */
```

## 🔍 Features Deep Dive

### Search & Filter

- Real-time search across product names and categories
- Filter by category (Tops, Dresses, etc.)
- Filter by size (XS, S, M, L, XL, etc.)
- Sort by price (ascending/descending)

### Shopping Flow

1. Browse products
2. View product details
3. Select size and color
4. Add to shopping bag
5. Review cart
6. Proceed to checkout
7. Place order
8. Receive order confirmation
9. Track order status

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npx tsc --noEmit
```

### Code Style

- Use TypeScript for type safety
- Follow React functional component patterns
- Use custom hooks for reusable logic
- Keep components focused and composable

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚧 Future Enhancements

- [ ] User authentication & registration
- [ ] Backend API integration
- [ ] Payment gateway integration
- [ ] Product reviews & ratings
- [ ] Advanced filters (price range, color, brand)
- [ ] Product recommendations
- [ ] Email notifications
- [ ] Social media sharing
- [ ] Multiple currency support
- [ ] Internationalization (i18n)

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Zulfi Fadilah Azhar**

## 🙏 Acknowledgments

- Product images from Sixth Dimension shop
- Icons and design inspiration from modern e-commerce platforms
- Tailwind CSS for the utility-first approach

---

**Built with ❤️ using React & TypeScript**
