# E-Commerce Web Application

A modern, responsive e-commerce web application built with Vite, React, and Bootstrap. Features product browsing, filtering, detailed product views, and cart management with persistent state.

<img width="1896" height="862" alt="image" src="https://github.com/user-attachments/assets/6ffd05a6-ecd0-466f-a9f0-0215ead54f24" />

## DEPLOYED LINK :-  https://uptrend-shop.netlify.app/

## Features

- 🛍️ Product listing with category filters
- 🔍 Detailed product view with dynamic routing
- 🛒 Shopping cart with add/remove functionality
- 💾 Cart state persistence using sessionStorage
- 📱 Mobile-first responsive design
- 🎨 Professional and aesthetic UI
- ♿ Accessibility-compliant HTML structure
- ✅ E2E testing with Cypress

## Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Bootstrap 5 + Custom CSS
- **Routing:** React Router v6
- **State Management:** MobX + Context API
- **API:** FakeStoreAPI
- **Testing:** Cypress

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. **Clone the repository:**

git clone <your-repo-url>
cd ecommerce-app

text

2. **Install dependencies:**
npm install

text

3. **Run the development server:**
npm run dev

text

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run cypress:open` - Open Cypress test runner
- `npm run cypress:run` - Run Cypress tests in headless mode


## Features Implementation

### 1. Home Page (Product Listing)
- Displays products in a responsive grid layout
- Each product shows thumbnail, name, price, and category
- Products link to their detail pages
- Category-based filtering with URL persistence
- Filters work with page refresh and back button navigation

### 2. Product Detail Page
- Dynamic routing: `/product/:id/details`
- Fetches product data from API based on ID
- Displays full product information including description and rating
- "Add to My Cart" button with state tracking
- Navigation back to home page

### 3. Cart Functionality
- Add items from product detail page
- Remove items from cart
- Display total cart value and item count in footer
- Cart state persists using sessionStorage
- Empty cart state handling

### 4. Navigation
- React Router for seamless navigation
- Back button support with URL-based filters
- Breadcrumb-style navigation

### 5. Technical Requirements
- ✅ React with functional components and hooks
- ✅ React Router for navigation (no useSearchParams as requested)
- ✅ MobX + Context API for state management
- ✅ FakeStoreAPI integration for dynamic data
- ✅ API calls for category filtering (no local filtering)
- ✅ Mobile-responsive with Bootstrap + custom CSS
- ✅ Cypress E2E testing setup

### 6. Bonus Features
- ✅ Cart state persistence with sessionStorage
- ✅ Smooth animations for transitions
- ✅ Semantic HTML for accessibility
- ✅ Professional and aesthetic design
- ✅ Consistent typography throughout

## API Endpoints Used

- `GET /products` - Fetch all products
- `GET /products/:id` - Fetch single product
- `GET /products/categories` - Fetch all categories
- `GET /products/category/:category` - Fetch products by category

## Testing

Run E2E tests with Cypress:


Open Cypress Test Runner
npm run cypress:open

Run tests in headless mode
npm run cypress:run


## Design Principles

- **Mobile-First:** Responsive design starting from mobile viewport
- **Accessibility:** Semantic HTML elements and ARIA labels
- **Consistent Typography:** Uniform font family throughout
- **Professional Aesthetics:** Clean, modern UI with smooth animations
- **User Experience:** Intuitive navigation and clear visual feedback

## Assumptions & Limitations

1. Product quantity is fixed at 1 per item in cart
2. No user authentication implemented
3. Checkout is simulated (not functional)
4. Product data depends on FakeStoreAPI availability
5. Cart is limited to sessionStorage (not persistent across sessions)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Author

Your Name

---

**Note:** This project was built as part of a technical assessment. AI tools were used for syntax reference and debugging assistance only.
