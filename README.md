# Dairy React App - Modern Dairy Farm Website

A modern, responsive React application for a dairy farm business built with Bootstrap, React Hook Form validation, and mobile-first design principles.

## Features

- ✅ **Modern React Architecture** - Built with React 18 and functional components
- ✅ **Responsive Design** - Mobile-first approach with Bootstrap 5
- ✅ **Shopping Cart System** - Full cart functionality with Context API
- ✅ **Form Validation** - React Hook Form with Yup validation schema
- ✅ **Smooth Animations** - AOS (Animate On Scroll) library integration
- ✅ **Component-Based** - Modular and reusable components
- ✅ **Routing** - React Router DOM for navigation
- ✅ **Modern UI/UX** - Clean, professional design with hover effects
- ✅ **Local Storage** - Cart persistence across browser sessions
- ✅ **Toast Notifications** - User feedback for cart actions
- ✅ **SEO Friendly** - Proper meta tags and semantic HTML
- ✅ **Cross-Browser Compatible** - Works on all modern browsers

## Tech Stack

- **Frontend**: React 18, React Bootstrap, Bootstrap 5
- **Routing**: React Router DOM
- **Forms**: React Hook Form, Yup validation
- **Animations**: AOS (Animate On Scroll)
- **Icons**: Font Awesome, Bootstrap Icons
- **Fonts**: Google Fonts (Libre Baskerville, Open Sans)

## Project Structure

```
src/
├── components/           # Reusable components
│   ├── Header/          # Navigation header
│   ├── Footer/          # Footer component
│   ├── HeroCarousel/    # Hero section carousel
│   ├── AboutSection/    # About us section
│   ├── ServicesSection/ # Services showcase
│   ├── ProductsSection/ # Products display
│   ├── TeamSection/     # Team members
│   ├── TestimonialsSection/ # Customer testimonials
│   ├── GallerySection/  # Image gallery
│   ├── FeaturesSection/ # Features with counters
│   ├── BannerSection/   # Promotional banner
│   └── LoadingSpinner/  # Loading component
├── pages/               # Page components
│   ├── Home/           # Homepage
│   ├── About/          # About page
│   ├── Services/       # Services page
│   ├── Products/       # Products page
│   ├── Gallery/        # Gallery page
│   ├── Team/           # Team page
│   ├── Testimonials/   # Testimonials page
│   ├── Contact/        # Contact page with form
│   └── NotFound/       # 404 error page
├── App.jsx             # Main app component
├── index.js            # Entry point
└── index.css           # Global styles
```

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Add Images**
   - Copy your images to `public/images/` directory
   - Required images:
     - carousel-1.jpg, carousel-2.jpg (hero carousel)
     - service-1.jpg, service-2.jpg, service-3.jpg (services)
     - product-1.jpg to product-4.jpg (products)
     - team-1.jpg to team-3.jpg (team members)
     - testimonial-1.jpg to testimonial-4.jpg (testimonials)
     - gallery-1.jpg to gallery-8.jpg (gallery)
     - banner-1.jpg, banner-2.jpg, banner.jpg (banners)
     - Various icon images (.png files)

3. **Start Development Server**
   ```bash
   npm start
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## Key Components

### Header Component
- Responsive navigation with Bootstrap
- Sticky header with scroll effects
- Mobile hamburger menu
- Social media links in top bar

### Hero Carousel
- Bootstrap carousel with custom styling
- Responsive background images
- Animated text content
- Mobile-optimized controls

### Shopping Cart System
- **Add to Cart** - Click product buttons to add items
- **Cart Dropdown** - Quick view in header navigation
- **Full Cart Page** - Detailed cart management at `/cart`
- **Quantity Controls** - Increase/decrease item quantities
- **Remove Items** - Individual or bulk cart clearing
- **Price Calculation** - Real-time totals and shipping
- **Persistent Storage** - Cart saved in localStorage
- **Toast Notifications** - Feedback for user actions

### Form Validation
- React Hook Form integration
- Yup validation schema
- Real-time error messages
- Loading states and success feedback

### Responsive Design
- Mobile-first CSS approach
- Bootstrap grid system
- Custom breakpoints for optimal viewing
- Touch-friendly interface elements

## Customization

### Colors
Update CSS variables in `src/index.css`:
```css
:root {
  --primary: #5B8C51;    /* Main green color */
  --secondary: #EDDD5E;  /* Yellow accent */
  --light: #F7F7F7;      /* Light background */
  --dark: #404A3D;       /* Dark text */
}
```

### Fonts
Google Fonts are loaded in `public/index.html`:
- **Headings**: Libre Baskerville (serif)
- **Body**: Open Sans (sans-serif)

### Content
- Update text content in component files
- Replace placeholder images in `public/images/`
- Modify contact information in Footer and Contact components

## Performance Features

- **Code Splitting**: Automatic with React
- **Lazy Loading**: Images and components
- **Optimized Images**: Responsive image sizing
- **Minimal Bundle**: Tree-shaking enabled
- **Fast Loading**: Optimized CSS and JS

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

The app can be deployed to:
- **Netlify**: Drag and drop build folder
- **Vercel**: Connect GitHub repository
- **GitHub Pages**: Use `gh-pages` package
- **AWS S3**: Static website hosting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Email: support@dairyapp.com
- Documentation: Check component comments
- Issues: Create GitHub issue

---

**Built with ❤️ using React and Bootstrap**
