import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ChevronDown, Menu, X, Crown, Users, Globe, BookOpen, Phone } from "lucide-react";
import stripPath from "@assets/strip_1756130711463.png";

export default function Navigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isLibraryDropdownOpen, setIsLibraryDropdownOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav className="fixed top-0 w-full z-50 glass-effect">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <Link href="/" className="flex items-center space-x-4">
            <img 
              src={stripPath} 
              alt="Rotaract Club NIET Logo" 
              className="h-12 w-auto"
              data-testid="logo-image"
            />
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-white" data-testid="text-club-name">
                Rotaract Club NIET
              </h1>
              <p className="text-sm text-gray-200" data-testid="text-motto">
                Service Above Self
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-white hover:text-rotary-gold transition-colors duration-300 font-medium"
              data-testid="link-home"
            >
              Home
            </Link>
            
            {/* About Us Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsAboutDropdownOpen(true)}
              onMouseLeave={() => setIsAboutDropdownOpen(false)}
            >
              <button 
                className="text-white hover:text-rotary-gold transition-colors duration-300 font-medium flex items-center"
                data-testid="button-about-dropdown"
              >
                About Us 
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-300 ${isAboutDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-2xl transition-all duration-300 ${isAboutDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'}`}>
                <div className="py-2">
                  <Link 
                    href="/about#rotaract-club" 
                    className="block px-4 py-3 text-gray-700 hover:bg-rotary-red hover:text-white transition-colors duration-200"
                    data-testid="link-about-rotaract"
                  >
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      Rotaract Club NIET
                    </div>
                  </Link>
                  <Link 
                    href="/about#board-directors" 
                    className="block px-4 py-3 text-gray-700 hover:bg-rotary-red hover:text-white transition-colors duration-200"
                    data-testid="link-board-directors"
                  >
                    <div className="flex items-center">
                      <Crown className="h-4 w-4 mr-2" />
                      Board of Directors
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            <Link 
              href="/register" 
              className="text-white hover:text-rotary-gold transition-colors duration-300 font-medium"
              data-testid="link-register"
            >
              Register
            </Link>
            
            {/* Club Library Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsLibraryDropdownOpen(true)}
              onMouseLeave={() => setIsLibraryDropdownOpen(false)}
            >
              <button 
                className="text-white hover:text-rotary-gold transition-colors duration-300 font-medium flex items-center"
                data-testid="button-library-dropdown"
              >
                Club Library 
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-300 ${isLibraryDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-2xl transition-all duration-300 ${isLibraryDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'}`}>
                <div className="py-2">
                  <Link 
                    href="/library#events" 
                    className="block px-4 py-3 text-gray-700 hover:bg-rotary-blue hover:text-white transition-colors duration-200"
                    data-testid="link-events"
                  >
                    Events
                  </Link>
                  <Link 
                    href="/library#media" 
                    className="block px-4 py-3 text-gray-700 hover:bg-rotary-blue hover:text-white transition-colors duration-200"
                    data-testid="link-media"
                  >
                    Media
                  </Link>
                  <Link 
                    href="/library#blogs" 
                    className="block px-4 py-3 text-gray-700 hover:bg-rotary-blue hover:text-white transition-colors duration-200"
                    data-testid="link-blogs"
                  >
                    Blogs
                  </Link>
                  <Link 
                    href="/library#reports" 
                    className="block px-4 py-3 text-gray-700 hover:bg-rotary-blue hover:text-white transition-colors duration-200"
                    data-testid="link-reports"
                  >
                    Reports
                  </Link>
                </div>
              </div>
            </div>

            <Link 
              href="/contact" 
              className="text-white hover:text-rotary-gold transition-colors duration-300 font-medium"
              data-testid="link-contact"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-rotary-gold transition-colors duration-300"
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white shadow-2xl" data-testid="mobile-menu">
          <div className="px-4 py-6 space-y-4">
            <Link 
              href="/" 
              className="block text-gray-700 hover:text-rotary-red transition-colors duration-300 font-medium"
              data-testid="mobile-link-home"
            >
              Home
            </Link>
            <div className="space-y-2">
              <p className="font-semibold text-gray-800">About Us</p>
              <Link 
                href="/about#rotaract-club" 
                className="block pl-4 text-gray-600 hover:text-rotary-red transition-colors duration-300"
                data-testid="mobile-link-about-rotaract"
              >
                Rotaract Club NIET
              </Link>
              <Link 
                href="/about#board-directors" 
                className="block pl-4 text-gray-600 hover:text-rotary-red transition-colors duration-300"
                data-testid="mobile-link-board-directors"
              >
                Board of Directors
              </Link>
            </div>
            <Link 
              href="/register" 
              className="block text-gray-700 hover:text-rotary-red transition-colors duration-300 font-medium"
              data-testid="mobile-link-register"
            >
              Register
            </Link>
            <div className="space-y-2">
              <p className="font-semibold text-gray-800">Club Library</p>
              <Link 
                href="/library#events" 
                className="block pl-4 text-gray-600 hover:text-rotary-blue transition-colors duration-300"
                data-testid="mobile-link-events"
              >
                Events
              </Link>
              <Link 
                href="/library#media" 
                className="block pl-4 text-gray-600 hover:text-rotary-blue transition-colors duration-300"
                data-testid="mobile-link-media"
              >
                Media
              </Link>
              <Link 
                href="/library#blogs" 
                className="block pl-4 text-gray-600 hover:text-rotary-blue transition-colors duration-300"
                data-testid="mobile-link-blogs"
              >
                Blogs
              </Link>
              <Link 
                href="/library#reports" 
                className="block pl-4 text-gray-600 hover:text-rotary-blue transition-colors duration-300"
                data-testid="mobile-link-reports"
              >
                Reports
              </Link>
            </div>
            <Link 
              href="/contact" 
              className="block text-gray-700 hover:text-rotary-red transition-colors duration-300 font-medium"
              data-testid="mobile-link-contact"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
