# Khan Foods - Authentic Pakistani Restaurant Website

A beautiful, feature-rich restaurant website built with modern web technologies, showcasing authentic Pakistani cuisine with a premium user experience.

## 🌟 Features

### Core Features
- **Stunning Homepage** with hero section, about us, featured menu, testimonials, and call-to-action
- **Interactive Menu** with categories, filters, search functionality, and spice level indicators
- **Online Ordering System** with shopping cart, checkout, and order management
- **Table Reservation System** with date/time picker and form validation
- **Image Gallery** with lightbox functionality and category filtering
- **Contact Page** with contact form, business information, and interactive elements

### Premium Features
- **Fully Responsive Design** - Perfect on all devices (mobile, tablet, desktop)
- **Smooth Animations** - Framer Motion powered micro-interactions
- **Modern UI/UX** - Clean, professional design with excellent user experience
- **SEO Optimized** - Proper meta tags, semantic HTML, and search engine friendly
- **Performance Optimized** - Fast loading times and efficient code
- **Accessibility** - WCAG compliant with proper ARIA labels and keyboard navigation

### Technical Features
- **TypeScript** - Type-safe development
- **React Router** - Client-side routing
- **Context API** - State management for shopping cart
- **Form Validation** - React Hook Form with validation
- **Tailwind CSS** - Utility-first styling
- **Modern Build Tools** - Vite for fast development and building

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` to see the website

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 🏗️ Project Structure

```
khan-foods/
├── src/
│   ├── components/          # Reusable components
│   │   ├── home/           # Homepage sections
│   │   ├── Navbar.tsx      # Navigation component
│   │   └── Footer.tsx      # Footer component
│   ├── pages/              # Page components
│   │   ├── Home.tsx        # Homepage
│   │   ├── Menu.tsx        # Menu page
│   │   ├── Reservations.tsx # Reservations page
│   │   ├── Order.tsx       # Online ordering
│   │   ├── Gallery.tsx     # Image gallery
│   │   └── Contact.tsx     # Contact page
│   ├── context/            # React contexts
│   │   └── CartContext.tsx # Shopping cart state
│   ├── data/               # Static data
│   │   └── menuData.ts     # Menu items and content
│   ├── App.tsx             # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── public/                 # Static assets
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind configuration
├── vite.config.ts         # Vite configuration
└── README.md              # This file
```

## 🎨 Design System

### Colors
- **Primary**: Orange tones (#f2691e) for warmth and appetite appeal
- **Secondary**: Neutral grays for balance and readability
- **Accent**: Green for vegetarian indicators and success states

### Typography
- **Display Font**: Playfair Display (elegant, traditional)
- **Body Font**: Inter (clean, modern, readable)

### Components
- **Buttons**: Primary and secondary variants with hover effects
- **Cards**: Consistent shadow and border radius system
- **Forms**: Clean inputs with proper validation states
- **Navigation**: Sticky header with smooth scrolling

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Customization

### Menu Items
Edit `src/data/menuData.ts` to update:
- Menu items and categories
- Prices and descriptions
- Images and ingredients
- Testimonials and gallery images

### Styling
- Modify `tailwind.config.js` for design system changes
- Update `src/index.css` for custom styles
- Component styles are in individual files using Tailwind classes

### Content
- Update restaurant information in components
- Modify contact details and business hours
- Change images by updating URLs in data files

## 🚀 Deployment

The website can be deployed to any static hosting service:

### Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

### Vercel
1. Connect your GitHub repository
2. Vercel will automatically build and deploy

### Traditional Web Hosting
1. Build the project: `npm run build`
2. Upload the `dist` folder contents to your web server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and commit: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Unsplash** for high-quality food and restaurant images
- **Lucide React** for beautiful icons
- **Framer Motion** for smooth animations
- **Tailwind CSS** for rapid UI development

---

**Khan Foods** - Bringing authentic Pakistani flavors to your table with a modern digital experience.
