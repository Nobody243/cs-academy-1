"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { useFeatureAccess } from "@/components/common";
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import {
  GraduationCap,
  BookOpen,
  Users,
  Award,
  Menu,
  Search,
  User,
  Settings,
  LogOut,
  Code,
  Database,
  Globe,
  Smartphone,
  Cloud,
  Brain,
  Shield,
  Star,
  PlayCircle,
  Calendar,
  Mail,
  X,
} from "lucide-react";

const courses = [
  {
    title: "Web Development",
    href: "/courses/web-development",
    description: "Learn modern web technologies including React, Next.js, and TypeScript.",
    icon: Globe,
    featured: true,
  },
  {
    title: "Data Science",
    href: "/courses/data-science", 
    description: "Master Python, machine learning, and data visualization techniques.",
    icon: Database,
    featured: true,
  },
  {
    title: "Machine Learning",
    href: "/courses/machine-learning",
    description: "Deep dive into AI algorithms and neural networks.",
    icon: Brain,
    featured: false,
  },
  {
    title: "Mobile Development",
    href: "/courses/mobile-development",
    description: "Build iOS and Android apps with React Native and Flutter.",
    icon: Smartphone,
    featured: false,
  },
  {
    title: "Cloud Computing",
    href: "/courses/cloud-computing",
    description: "Learn AWS, Azure, and Google Cloud Platform services.",
    icon: Cloud,
    featured: false,
  },
  {
    title: "Cybersecurity",
    href: "/courses/cybersecurity",
    description: "Protect systems and networks from digital attacks.",
    icon: Shield,
    featured: false,
  },
];

const resources = [
  {
    title: "Documentation",
    href: "/docs",
    description: "Comprehensive guides and API references.",
    icon: BookOpen,
  },
  {
    title: "Tutorials",
    href: "/tutorials",
    description: "Step-by-step tutorials for all skill levels.",
    icon: PlayCircle,
  },
  {
    title: "Community",
    href: "/community",
    description: "Connect with fellow learners and experts.",
    icon: Users,
  },
  {
    title: "Events",
    href: "/events",
    description: "Workshops, webinars, and coding bootcamps.",
    icon: Calendar,
  },
];

function EnhancedNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { isAuthenticated, requireLogin } = useFeatureAccess();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    // Check if route requires authentication
    const protectedRoutes = ['/courses', '/instructors', '/about', '/contact'];
    const isProtectedRoute = protectedRoutes.some(route => href.startsWith(route));
    
    if (isProtectedRoute && !isAuthenticated) {
      e.preventDefault();
      router.push(requireLogin(href));
    }
  };

  const handleSignOut = async () => {
    try {
      const { error } = await signOut();
      if (!error) {
        router.push('/');
        router.refresh(); // Force a refresh to clear auth state
      }
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      isScrolled 
        ? "bg-white/95 backdrop-blur-md border-b border-slate-200/60 shadow-lg dark:bg-slate-950/95 dark:border-slate-800/50" 
        : "bg-transparent"
    )}>
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 md:h-18 items-center justify-between">
          {/* Logo - Responsive sizing */}
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group">
            <div className="relative">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-teal-400 via-cyan-500 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-emerald-400 rounded-full animate-pulse"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                CS Academy
              </span>
              <span className="text-xs text-gray-600 dark:text-slate-400 -mt-1 hidden sm:block">Learn. Code. Excel.</span>
            </div>
          </Link>

          {/* Desktop Navigation - Hidden on smaller screens */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
            <NavigationMenu>
              <NavigationMenuList>
                {/* Courses Mega Menu */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-gray-200/50 dark:hover:bg-slate-800/50 text-gray-800 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white text-sm nav-link-underline h-10 px-3">
                    <Code className="w-4 h-4 mr-2" />
                    Courses
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-4 lg:p-6 w-[600px] lg:w-[800px]">
                      <div className="row-span-3">
                        <NavigationMenuLink asChild>
                          <Link
                            className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-teal-500/20 to-cyan-600/20 p-4 lg:p-6 no-underline outline-none focus:shadow-md hover:bg-gradient-to-b hover:from-teal-500/30 hover:to-cyan-600/30 transition-all"
                            href="/courses"
                            onClick={(e) => handleNavClick('/courses', e)}
                          >
                            <Award className="h-6 w-6 lg:h-8 lg:w-8 text-teal-400" />
                            <div className="mb-2 mt-4 text-base lg:text-lg font-medium text-gray-900 dark:text-white">
                              All Courses
                            </div>
                            <p className="text-xs lg:text-sm leading-tight text-gray-700 dark:text-slate-300">
                              Explore our comprehensive collection of computer science courses designed for all skill levels.
                            </p>
                            <Badge className="w-fit mt-2 bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 text-xs">
                              50+ Courses
                            </Badge>
                          </Link>
                        </NavigationMenuLink>
                      </div>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-3">
                        {courses.map((course) => {
                          const IconComponent = course.icon;
                          return (
                            <NavigationMenuLink key={course.title} asChild>
                              <Link
                                href={course.href}
                                onClick={(e) => handleNavClick(course.href, e)}
                                className="block select-none space-y-1 rounded-md p-2 lg:p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-200/50 dark:hover:bg-slate-800/50 hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground group"
                              >
                                <div className="flex items-center space-x-2">
                                  <IconComponent className="w-3 h-3 lg:w-4 lg:h-4 text-teal-500 dark:text-teal-400 group-hover:text-teal-600 dark:group-hover:text-teal-300" />
                                  <div className="text-xs lg:text-sm font-medium leading-none text-gray-900 dark:text-white flex items-center">
                                    {course.title}
                                    {course.featured && (
                                      <Star className="w-2 h-2 lg:w-3 lg:h-3 ml-1 text-yellow-400 fill-current" />
                                    )}
                                  </div>
                                </div>
                                <p className="line-clamp-2 text-xs lg:text-sm leading-snug text-gray-700 dark:text-slate-400 group-hover:text-gray-800 dark:group-hover:text-slate-300">
                                  {course.description}
                                </p>
                              </Link>
                            </NavigationMenuLink>
                          );
                        })}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Resources */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-gray-200/50 dark:hover:bg-slate-800/50 text-gray-800 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white text-sm nav-link-underline h-10 px-3">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Resources
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[350px] lg:w-[400px] gap-2 lg:gap-3 p-3 lg:p-4">
                      {resources.map((resource) => {
                        const IconComponent = resource.icon;
                        return (
                          <NavigationMenuLink key={resource.title} asChild>
                            <Link
                              href={resource.href}
                              className="block select-none space-y-1 rounded-md p-2 lg:p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-200/50 dark:hover:bg-slate-800/50 hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground group"
                            >
                              <div className="flex items-center space-x-3">
                                <IconComponent className="w-4 h-4 lg:w-5 lg:h-5 text-teal-500 dark:text-teal-400 group-hover:text-teal-600 dark:group-hover:text-teal-300" />
                                <div>
                                  <div className="text-xs lg:text-sm font-medium leading-none text-gray-900 dark:text-white">
                                    {resource.title}
                                  </div>
                                  <p className="line-clamp-2 text-xs leading-snug text-gray-700 dark:text-slate-400 group-hover:text-gray-800 dark:group-hover:text-slate-300 mt-1">
                                    {resource.description}
                                  </p>
                                </div>
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        );
                      })}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Simple Links */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link 
                      href="/instructors" 
                      onClick={(e) => handleNavClick('/instructors', e)}
                      className="bg-transparent hover:bg-gray-200/50 dark:hover:bg-slate-800/50 text-gray-800 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white text-sm nav-link-underline h-10 px-3 rounded-md font-medium transition-colors focus:bg-accent focus:text-accent-foreground data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 inline-flex items-center justify-center whitespace-nowrap disabled:pointer-events-none disabled:opacity-50"
                    >
                      <Users className="w-4 h-4 mr-2" />
                      Instructors
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link 
                      href="/about" 
                      onClick={(e) => handleNavClick('/about', e)}
                      className="bg-transparent hover:bg-gray-200/50 dark:hover:bg-slate-800/50 text-gray-800 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white text-sm nav-link-underline h-10 px-3 rounded-md font-medium transition-colors focus:bg-accent focus:text-accent-foreground data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 inline-flex items-center justify-center whitespace-nowrap disabled:pointer-events-none disabled:opacity-50"
                    >
                      About
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link 
                      href="/contact" 
                      onClick={(e) => handleNavClick('/contact', e)}
                      className="bg-transparent hover:bg-gray-200/50 dark:hover:bg-slate-800/50 text-gray-800 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white text-sm nav-link-underline h-10 px-3 rounded-md font-medium transition-colors focus:bg-accent focus:text-accent-foreground data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 inline-flex items-center justify-center whitespace-nowrap disabled:pointer-events-none disabled:opacity-50"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Contact
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right Side Actions - Responsive */}
          <div className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4">
            {/* Search Button - Coming Soon */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="hidden sm:flex text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200/50 dark:hover:bg-slate-800/50 relative p-2"
              title="Search (Coming Soon)"
              disabled
            >
              <Search className="w-4 h-4" />
            </Button>

            {isAuthenticated ? (
              <>
                {/* User Dropdown with Dashboard and Sign Out */}
                <div className="relative group">
                  <div className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 cursor-pointer hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className="text-xs bg-green-600 text-white">
                        {user?.user_metadata?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden md:block text-sm font-medium">
                      {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'}
                    </span>
                  </div>
                  
                  {/* Dropdown Menu - Shows on Hover */}
                  <div className="absolute top-full right-0 mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg shadow-lg py-2 min-w-[160px] transform translate-y-1 group-hover:translate-y-0 transition-transform duration-200">
                      <Link 
                        href="/profile"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <User className="w-4 h-4 mr-3" />
                        Profile
                      </Link>
                      <Link 
                        href="/dashboard"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Settings className="w-4 h-4 mr-3" />
                        Dashboard
                      </Link>
                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        <LogOut className="w-4 h-4 mr-3" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Sign In Button */}
                <Link href="/auth/signin">
                  <Button variant="ghost" className="text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200/50 dark:hover:bg-slate-800/50 text-sm">
                    Sign In
                  </Button>
                </Link>
                
               
              </>
            )}

            {/* CTA Button - Responsive sizing */}
            <Button className="hidden sm:flex bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white font-medium px-3 lg:px-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm">
              <GraduationCap className="w-4 h-4 mr-1 lg:mr-2" />
              <span className="hidden lg:inline">Enroll Now</span>
              <span className="lg:hidden">Enroll</span>
            </Button>

            {/* Mobile Menu Button - Show on small and medium screens */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200/50 dark:hover:bg-slate-800/50 p-2">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[300px] bg-white dark:bg-slate-950 border-gray-200 dark:border-slate-800">
                {/* Hidden title for accessibility */}
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                
                <div className="flex flex-col space-y-6 mt-6">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-teal-400 via-cyan-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <GraduationCap className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-lg font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                        CS Academy
                      </span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200"
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>

                  {/* Mobile Navigation */}
                  <nav className="flex flex-col space-y-1">
                    <Link 
                      href="/" 
                      className="flex items-center space-x-3 text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-colors p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800/50 nav-link-underline"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="text-sm font-medium">Home</span>
                    </Link>
                    <Link 
                      href="/courses" 
                      className="flex items-center space-x-3 text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-colors p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800/50 nav-link-underline"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Code className="w-4 h-4" />
                      <span className="text-sm font-medium">Courses</span>
                    </Link>
                    <Link 
                      href="/instructors" 
                      className="flex items-center space-x-3 text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-colors p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800/50 nav-link-underline"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Users className="w-4 h-4" />
                      <span className="text-sm font-medium">Instructors</span>
                    </Link>
                    <Link 
                      href="/about" 
                      className="flex items-center space-x-3 text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-colors p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800/50 nav-link-underline"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="text-sm font-medium">About</span>
                    </Link>
                    <Link 
                      href="/contact" 
                      className="flex items-center space-x-3 text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-colors p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800/50 nav-link-underline"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Mail className="w-4 h-4" />
                      <span className="text-sm font-medium">Contact</span>
                    </Link>
                  </nav>

                  {/* Mobile CTA */}
                  <Button className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white font-medium shadow-lg text-sm">
                    <GraduationCap className="w-4 h-4 mr-2" />
                    Enroll Now
                  </Button>

                  {/* Mobile User Actions */}
                  <div className="flex flex-col space-y-1 pt-4 border-t border-gray-200 dark:border-slate-800">
                    {isAuthenticated ? (
                      <>
                        <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)}>
                          <Button variant="ghost" className="w-full justify-start text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800/50 text-sm">
                            <User className="w-4 h-4 mr-3" />
                            Profile
                          </Button>
                        </Link>
                        <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                          <Button variant="ghost" className="w-full justify-start text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800/50 text-sm">
                            <Settings className="w-4 h-4 mr-3" />
                            Dashboard
                          </Button>
                        </Link>
                        <Button 
                          variant="ghost" 
                          onClick={() => {
                            handleSignOut();
                            setIsMobileMenuOpen(false);
                          }}
                          className="w-full justify-start text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 text-sm"
                        >
                          <LogOut className="w-4 h-4 mr-3" />
                          Sign Out
                        </Button>
                      </>
                    ) : (
                      <>
                        <Link href="/auth/signin" onClick={() => setIsMobileMenuOpen(false)}>
                          <Button variant="ghost" className="w-full justify-start text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800/50 text-sm">
                            <User className="w-4 h-4 mr-3" />
                            Sign In
                          </Button>
                        </Link>
                        <Link href="/auth/signup" onClick={() => setIsMobileMenuOpen(false)}>
                          <Button variant="ghost" className="w-full justify-start text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-900/20 text-sm">
                            <GraduationCap className="w-4 h-4 mr-3" />
                            Sign Up
                          </Button>
                        </Link>
                      </>
                    )}
                    <Button variant="ghost" className="w-full justify-start text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800/50 text-sm" disabled>
                      <Search className="w-4 h-4 mr-3" />
                      Search (Coming Soon)
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

export default EnhancedNavbar;
