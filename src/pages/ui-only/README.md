# UI-Only Pages - Static Design Templates

Yeh folder mein saare pages ke **UI-only versions** hain jo **zero functionality** ke saath banaye gaye hain.

## Purpose

Yeh pages sirf **visual design reference** ke liye hain:
- ✅ Complete UI design dikhate hain
- ❌ Koi functionality nahi hai (no state, no API calls, no routing)
- 📋 Static mock data use karte hain
- 🎨 Pure presentation layer

## Pages Included

1. **HomeUI.tsx** - Homepage with hero slider, categories, featured products
2. **ShopUI.tsx** - Products listing page with filters and pagination
3. **ProductDetailsUI.tsx** - Single product detail page
4. **CartUI.tsx** - Shopping cart page
5. **CheckoutUI.tsx** - Checkout form page
6. **WishlistUI.tsx** - Wishlist page
7. **LoginUI.tsx** - Login page
8. **AdminDashboardUI.tsx** - Admin dashboard with product table
9. **SearchUI.tsx** - Search results page

## Usage

Yeh pages directly use nahi kar sakte application mein. Yeh sirf reference ke liye hain:

```tsx
// ❌ Don't use in routes
import HomeUI from './pages/ui-only/HomeUI';

// ✅ Use for reference only
// Copy UI components from here if needed
```

## Key Differences from Functional Pages

| Feature | Functional Pages | UI-Only Pages |
|---------|-----------------|---------------|
| State Management | ✅ Yes | ❌ No |
| Context/Hooks | ✅ Yes | ❌ No |
| Router Links | ✅ Yes | ❌ No |
| Event Handlers | ✅ Yes | ❌ No |
| API Calls | ✅ Yes | ❌ No |
| Form Validation | ✅ Yes | ❌ No |

## Note

Functional pages actual application mein `/src/app/pages/` folder mein hain. UI-only pages sirf design showcase ke liye hain.
