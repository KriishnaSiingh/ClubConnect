import { Link } from "wouter";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import stripPath from "@assets/strip_1756130711463.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Club Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <img 
                src={stripPath} 
                alt="Rotaract Club NIET Logo" 
                className="h-12 w-auto"
                data-testid="footer-logo"
              />
              <div>
                <h3 className="text-2xl font-bold" data-testid="text-footer-club-name">Rotaract Club NIET</h3>
                <p className="text-gray-400" data-testid="text-footer-motto">Service Above Self</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md" data-testid="text-footer-description">
              Empowering young leaders to create positive change in communities through service, fellowship, and professional development since our establishment.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-rotary-red hover:bg-rotary-red-dark rounded-full flex items-center justify-center transition-colors duration-300"
                data-testid="link-footer-facebook"
              >
                <Facebook className="text-white h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-rotary-red hover:bg-rotary-red-dark rounded-full flex items-center justify-center transition-colors duration-300"
                data-testid="link-footer-instagram"
              >
                <Instagram className="text-white h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-rotary-red hover:bg-rotary-red-dark rounded-full flex items-center justify-center transition-colors duration-300"
                data-testid="link-footer-linkedin"
              >
                <Linkedin className="text-white h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-rotary-red hover:bg-rotary-red-dark rounded-full flex items-center justify-center transition-colors duration-300"
                data-testid="link-footer-twitter"
              >
                <Twitter className="text-white h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-quick-links-title">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors duration-300" data-testid="link-footer-home">Home</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors duration-300" data-testid="link-footer-about">About Us</Link></li>
              <li><Link href="/about#board-directors" className="text-gray-400 hover:text-white transition-colors duration-300" data-testid="link-footer-board">Board of Directors</Link></li>
              <li><Link href="/register" className="text-gray-400 hover:text-white transition-colors duration-300" data-testid="link-footer-register">Register</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors duration-300" data-testid="link-footer-contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Club Library */}
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-library-title">Club Library</h4>
            <ul className="space-y-2">
              <li><Link href="/library#events" className="text-gray-400 hover:text-white transition-colors duration-300" data-testid="link-footer-events">Events</Link></li>
              <li><Link href="/library#media" className="text-gray-400 hover:text-white transition-colors duration-300" data-testid="link-footer-media">Media</Link></li>
              <li><Link href="/library#blogs" className="text-gray-400 hover:text-white transition-colors duration-300" data-testid="link-footer-blogs">Blogs</Link></li>
              <li><Link href="/library#reports" className="text-gray-400 hover:text-white transition-colors duration-300" data-testid="link-footer-reports">Reports</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400" data-testid="text-copyright">
            &copy; 2024 Rotaract Club NIET. All rights reserved. | Affiliated with Rotary International
          </p>
        </div>
      </div>
    </footer>
  );
}
