// Responsive breakpoints and utilities for consistent styling across the app

export const breakpoints = {
  xs: '320px',   // Extra small devices
  sm: '640px',   // Small devices
  md: '768px',   // Medium devices
  lg: '1024px',  // Large devices
  xl: '1280px',  // Extra large devices
  '2xl': '1536px' // 2X large devices
};

// Responsive text sizing classes
export const textSizes = {
  // Headings
  h1: 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl',
  h2: 'text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl',
  h3: 'text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl',
  h4: 'text-base sm:text-lg md:text-xl lg:text-2xl',
  h5: 'text-sm sm:text-base md:text-lg lg:text-xl',
  h6: 'text-xs sm:text-sm md:text-base lg:text-lg',
  
  // Body text
  body: 'text-sm sm:text-base md:text-lg',
  bodySmall: 'text-xs sm:text-sm md:text-base',
  caption: 'text-xs sm:text-sm',
  
  // Interactive elements
  button: 'text-sm sm:text-base',
  link: 'text-sm sm:text-base'
};

// Responsive spacing classes
export const spacing = {
  // Padding
  section: 'py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24',
  sectionSmall: 'py-4 sm:py-6 md:py-8 lg:py-12',
  container: 'px-3 sm:px-4 md:px-6 lg:px-8',
  
  // Margins
  marginY: 'my-4 sm:my-6 md:my-8',
  marginX: 'mx-4 sm:mx-6 md:mx-8',
  
  // Gaps
  grid: 'gap-4 sm:gap-6 md:gap-8 lg:gap-10',
  flex: 'space-y-4 sm:space-y-6 md:space-y-8'
};

// Responsive grid layouts
export const gridLayouts = {
  cards2: 'grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8',
  cards3: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8',
  cards4: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8',
  auto: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-auto gap-4 sm:gap-6',
  sidebar: 'grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8'
};

// Responsive button sizes
export const buttonSizes = {
  small: 'px-3 py-2 text-xs sm:text-sm',
  medium: 'px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base',
  large: 'px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg'
};

// Responsive icon sizes
export const iconSizes = {
  small: 'w-4 h-4 sm:w-5 sm:h-5',
  medium: 'w-5 h-5 sm:w-6 sm:h-6',
  large: 'w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8'
};

// Container max widths
export const containers = {
  small: 'max-w-2xl mx-auto',
  medium: 'max-w-4xl mx-auto',
  large: 'max-w-6xl mx-auto',
  xlarge: 'max-w-7xl mx-auto',
  full: 'max-w-full mx-auto'
};

// Common responsive patterns
export const patterns = {
  flexCenter: 'flex items-center justify-center',
  flexBetween: 'flex items-center justify-between',
  flexCol: 'flex flex-col',
  flexRow: 'flex flex-col sm:flex-row',
  textCenter: 'text-center',
  textLeft: 'text-left',
  textCenterSm: 'text-center sm:text-left',
  hiddenMobile: 'hidden sm:block',
  hiddenDesktop: 'block sm:hidden',
  showMdUp: 'hidden md:block',
  showLgUp: 'hidden lg:block'
};

// Responsive image sizes
export const imageSizes = {
  avatar: 'w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12',
  icon: 'w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20',
  card: 'w-full h-48 sm:h-56 md:h-64 lg:h-72',
  hero: 'w-full h-64 sm:h-80 md:h-96 lg:h-[32rem] xl:h-[40rem]'
};

// Theme-aware responsive classes
export const themeClasses = {
  card: 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700',
  text: 'text-gray-900 dark:text-white',
  textMuted: 'text-gray-600 dark:text-gray-400',
  background: 'bg-gray-50 dark:bg-slate-900',
  border: 'border-gray-200 dark:border-slate-700',
  hover: 'hover:bg-gray-100 dark:hover:bg-slate-800'
};
