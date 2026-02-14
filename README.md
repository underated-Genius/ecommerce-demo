# Luxe Commerce - E-commerce Product Page

A modern, responsive e-commerce product listing application built with React. Features a refined editorial design aesthetic with smooth animations and an intuitive shopping cart experience.

![Luxe Commerce](https://via.placeholder.com/1200x600/fafaf8/1a1a1a?text=Luxe+Commerce)

## ✨ Features

### Product Listing
- **Responsive grid layout** that adapts to mobile, tablet, and desktop screens
- **8 curated products** with high-quality placeholder images
- **Hover interactions** with smooth image scaling and overlay effects
- **Add to cart** functionality with visual feedback

### Shopping Cart
- **Slide-out sidebar** cart with smooth animations
- **Real-time updates** for quantity and total price
- **Quantity controls** with increment/decrement buttons
- **Remove items** functionality
- **Empty state** with friendly messaging
- **Persistent during session** (no page reload)
- **Mobile-optimized** with overlay and full-screen drawer

### Design & UX
- **Editorial-inspired aesthetic** with Playfair Display and Inter typefaces
- **Staggered animations** for product grid entrance
- **Micro-interactions** throughout the interface
- **Responsive design** for all screen sizes
- **Accessibility considerations** with ARIA labels and focus states

## 🛠 Tech Stack

- **React 18** - Modern React with Hooks (useState)
- **CSS3** - Custom properties, Grid, Flexbox, animations
- **Google Fonts** - Playfair Display & Inter
- **Create React App** - Build tooling and development server

## 📁 Project Structure

```
my-ecommerce-app/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── Cart.js             # Shopping cart sidebar component
│   │   ├── Cart.css            # Cart styling
│   │   ├── CartItem.js         # Individual cart item component
│   │   ├── CartItem.css        # Cart item styling
│   │   ├── ProductCard.js      # Product card component
│   │   ├── ProductCard.css     # Product card styling
│   │   ├── ProductList.js      # Product grid container
│   │   └── ProductList.css     # Product list styling
│   ├── data/
│   │   └── products.js         # Mock product data
│   ├── App.js                  # Main app component
│   ├── App.css                 # App-level styling
│   ├── index.js                # React entry point
│   └── index.css               # Global styles
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)

### Installation

1. **Clone or download** this project

2. **Navigate to the project directory**
   ```bash
   cd my-ecommerce-app
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser** and navigate to `http://localhost:3000`

The app will automatically reload when you make changes to the code.

## 📦 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 🎨 Design Philosophy

This project showcases a **refined editorial aesthetic** inspired by high-end lifestyle magazines and boutique e-commerce sites. Key design decisions include:

- **Typography**: Pairing Playfair Display (serif) for headings with Inter (sans-serif) for body text creates elegant contrast
- **Color Palette**: Warm neutrals (cream, taupe, brown) evoke sophistication and timelessness
- **Spacing**: Generous whitespace and careful proportions create a premium feel
- **Animations**: Subtle, purposeful motion enhances UX without overwhelming
- **Layout**: Asymmetric compositions and varied product card sizes add visual interest

## 🔧 Customization

### Modifying Products

Edit `src/data/products.js` to add, remove, or modify products:

```javascript
{
  id: 9,
  name: "Your Product Name",
  price: 99.99,
  image: "https://picsum.photos/seed/product9/400/500",
  description: "Product description here"
}
```

### Changing Colors

Update CSS custom properties in `src/App.css`:

```css
:root {
  --bg-primary: #fafaf8;
  --text-primary: #1a1a1a;
  --accent-color: #8b7355;
  /* ... more variables */
}
```

### Adjusting Layout

Modify the grid in `src/components/ProductList.css`:

```css
.product-grid {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2.5rem;
}
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Future Enhancements

Potential features for future development:

- [ ] Local storage persistence
- [ ] Product filtering and search
- [ ] Product detail modal/page
- [ ] Wishlist functionality
- [ ] User authentication
- [ ] Checkout flow
- [ ] Backend integration
- [ ] Payment processing

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- Images provided by [Picsum Photos](https://picsum.photos)
- Fonts from [Google Fonts](https://fonts.google.com)
- Built with [Create React App](https://create-react-app.dev)

---

**Built with ❤️ using React**
