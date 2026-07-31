import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-primary text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-white bg-opacity-20 flex items-center justify-center">
                EX
              </div>
              ExamHub
            </h3>
            <p className="text-gray-100 text-sm leading-relaxed">
              A modern online examination platform designed to make testing easy and effective.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-gray-200 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-gray-200 transition">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-gray-200 transition">
                  Register
                </Link>
              </li>
              <li>
                <a href="#features" className="hover:text-gray-200 transition">
                  Features
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-gray-200 transition">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={18} className="flex-shrink-0 mt-0.5" />
                <span>support@examhub.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="flex-shrink-0 mt-0.5" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <span>123 Education Way, Learning City, ED 12345</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links and Copyright */}
        <div className="border-t border-white border-opacity-20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center transition"
                title="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center transition"
                title="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 flex items-center justify-center transition"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>

            <p className="text-sm text-gray-100">
              &copy; {currentYear} ExamHub. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
