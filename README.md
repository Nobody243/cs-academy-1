# 🎵 CS Academy - Music & Technology Education Platform

A modern, responsive educational platform built with Next.js 15, featuring comprehensive course management, student engagement tools, and a beautiful user interface.

## ✨ Features

### 🎯 **Core Functionality**
- **Course Catalog**: Comprehensive course listings with filtering and search
- **About Page**: Company information, statistics, mission, and team
- **Contact System**: Multi-channel contact forms and information
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Shadcn UI components with custom animations

### 🎨 **Design & UX**
- **Dark Theme**: Professional dark mode interface
- **Animations**: Smooth transitions and hover effects
- **Typography**: System fonts for optimal performance
- **Grid Layouts**: Responsive grid systems for all screen sizes
- **Interactive Elements**: Cards, buttons, and form components

### 🛠️ **Technical Stack**
- **Frontend**: Next.js 15 with App Router
- **Runtime**: React 19 with TypeScript
- **Styling**: Tailwind CSS 3.4
- **Components**: Shadcn UI library
- **Icons**: Lucide React
- **Build Tool**: Turbopack for fast development

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/musicnextjs.git
   cd musicnextjs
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

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                      # Next.js App Router pages
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── courses/             # Courses page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/              # Reusable components
│   ├── pages/               # Page-specific components
│   │   ├── about/           # About page components
│   │   ├── contact/         # Contact page components
│   │   └── courses/         # Course page components
│   └── ui/                  # UI library components
├── data/                    # Static data files
│   └── music_courses.json   # Course data
└── utils/                   # Utility functions
    └── cn.ts                # Class name utility
```

## 🎨 UI Components

### **Shadcn UI Components Used**
- `Card` - Content containers
- `Badge` - Labels and tags
- `Button` - Interactive elements
- `Spotlight` - Hero animations
- `Background Gradient` - Visual effects

### **Custom Components**
- `CompanyStats` - Statistics display
- `EnhancedHeroSection` - Landing page hero
- `EnhancedFeaturedCourses` - Course showcase
- `EnhancedNavbar` - Navigation component

## 📊 Pages Overview

### **🏠 Home Page (`/`)**
- Hero section with call-to-action
- Featured courses showcase
- Company statistics
- Navigation to all sections

### **📖 About Page (`/about`)**
- Company mission and vision
- Team member profiles
- Company timeline
- Core values presentation
- Interactive statistics cards

### **📞 Contact Page (`/contact`)**
- Multi-field contact form
- Department contact information
- FAQ section
- Campus location details
- Business hours and contact methods

### **🎓 Courses Page (`/courses`)**
- Complete course catalog
- Search and filter functionality
- Course details with pricing
- Instructor information
- Enrollment call-to-actions

## 🛠️ Development

### **Available Scripts**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

### **Development Features**
- **Hot Reload**: Instant updates with Turbopack
- **TypeScript**: Full type safety
- **ESLint**: Code quality enforcement
- **Prettier**: Code formatting (can be added)

## 🎯 Key Features Implemented

### **✅ Responsive Design**
- Mobile-first approach
- Breakpoints: `sm`, `md`, `lg`, `xl`, `2xl`
- Flexible grid systems
- Optimized typography scaling

### **✅ Performance Optimizations**
- System fonts (no Google Fonts loading)
- Optimized images with Next.js Image component
- Component code splitting
- Efficient CSS with Tailwind

### **✅ Accessibility**
- Semantic HTML structure
- Proper heading hierarchy
- Keyboard navigation support
- Screen reader friendly

### **✅ Modern Development Practices**
- TypeScript for type safety
- Component-based architecture
- Reusable UI components
- Clean code organization

## 🔧 Configuration Files

- `next.config.ts` - Next.js configuration
- `tailwind.config.ts` - Tailwind CSS setup
- `tsconfig.json` - TypeScript configuration
- `eslint.config.mjs` - ESLint rules
- `postcss.config.mjs` - PostCSS setup

## 🌟 Customization

### **Adding New Pages**
1. Create page in `src/app/[page-name]/page.tsx`
2. Add navigation link in `EnhancedNavbar.tsx`
3. Include page-specific components in `src/components/pages/[page-name]/`

### **Styling Customization**
- Edit `tailwind.config.ts` for theme changes
- Modify `src/app/globals.css` for global styles
- Use Tailwind classes for component styling

### **Component Development**
- Follow existing component patterns
- Use TypeScript interfaces for props
- Implement responsive design patterns
- Add proper accessibility attributes

## 📱 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge
- **Mobile**: iOS Safari, Chrome Mobile
- **Responsive**: All common screen sizes
- **Performance**: Optimized for all devices

## 🚀 Deployment

### **Vercel (Recommended)**
```bash
npm i -g vercel
vercel --prod
```

### **Other Platforms**
- **Netlify**: Connect GitHub repository
- **AWS**: Use AWS Amplify
- **Docker**: Build container with provided Dockerfile

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing framework
- **Tailwind CSS** - For the utility-first CSS framework
- **Shadcn** - For the beautiful UI components
- **Lucide** - For the comprehensive icon library
- **Vercel** - For hosting and deployment platform

---

**Built with ❤️ using Next.js 15 and modern web technologies**
