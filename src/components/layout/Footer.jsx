import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';
import { restaurantInfo } from '../../data/restaurantData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="font-heading text-2xl font-bold">
                Oak <span className="text-secondary">&</span> The Barrel
              </span>
            </Link>
            <p className="text-light/70 mb-6">
              {restaurantInfo.tagline}
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a
                href={restaurantInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-light/10 rounded-full hover:bg-secondary hover:text-dark transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={restaurantInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-light/10 rounded-full hover:bg-secondary hover:text-dark transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={restaurantInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-light/10 rounded-full hover:bg-secondary hover:text-dark transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-light/70 hover:text-secondary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-light/70 hover:text-secondary transition-colors">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-light/70 hover:text-secondary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/about#contact" className="text-light/70 hover:text-secondary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-secondary flex-shrink-0 mt-1" />
                <span className="text-light/70">{restaurantInfo.address.full}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-secondary flex-shrink-0" />
                <a
                  href={`tel:${restaurantInfo.phone}`}
                  className="text-light/70 hover:text-secondary transition-colors"
                >
                  {restaurantInfo.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-secondary flex-shrink-0" />
                <a
                  href={`mailto:${restaurantInfo.email}`}
                  className="text-light/70 hover:text-secondary transition-colors"
                >
                  {restaurantInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 flex items-center">
              <Clock size={20} className="text-secondary mr-2" />
              Hours
            </h4>
            <ul className="space-y-2">
              {restaurantInfo.hoursDisplay.map((item, index) => (
                <li key={index} className="text-light/70">
                  <span className="font-medium text-light">{item.days}</span>
                  <br />
                  <span className="text-sm">{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-light/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-light/50 text-sm text-center md:text-left">
            &copy; {currentYear} {restaurantInfo.name}. All rights reserved.
          </p>
          <p className="text-light/50 text-sm mt-2 md:mt-0">
            Made with passion in New York City
          </p>
        </div>
      </div>
    </footer>
  );
}
