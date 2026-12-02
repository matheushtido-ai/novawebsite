import React from 'react';
import { NovaLogo } from './NovaLogo';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface FooterProps {
  onNavClick: (href: string) => void;
  onSelectService: (serviceName: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavClick,
  onSelectService,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Commercial Cleaning', href: '#commercial' },
    { label: 'Service Areas', href: '#service-areas' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    { label: 'Commercial Cleaning', id: 'Commercial Cleaning' },
    { label: 'Airbnb Cleaning', id: 'Airbnb Cleaning' },
    { label: 'Deep Cleaning', id: 'Deep Cleaning' },
    { label: 'Move-In / Move-Out Cleaning', id: 'Move-In / Move-Out Cleaning' },
    { label: 'Post-Construction Cleaning', id: 'Post-Construction Cleaning' },
  ];

  return (
    <footer className="bg-[#06284B] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand & Description (Col 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" onClick={(e) => { e.preventDefault(); onNavClick('#home'); }} className="inline-block">
              <NovaLogo variant="white" size="lg" />
            </a>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Professional cleaning and facility solutions for commercial properties, vacation rentals, and residential spaces across Newport County and surrounding Rhode Island communities.
            </p>
            <div className="text-xs text-slate-400 pt-2 space-y-1">
              <p>Business Status: {siteConfig.registrationStatus}</p>
              <p>Insurance: {siteConfig.insuranceStatus}</p>
            </div>
            {siteConfig.googleBusinessProfileUrl && (
              <div className="pt-2">
                <a
                  href={siteConfig.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#168AC1] hover:text-white transition-colors"
                >
                  <span>View Google Business Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Quick Links (Col 5-6) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 font-display">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavClick(item.href);
                    }}
                    className="hover:text-white transition-colors block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services (Col 7-9) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4 font-display">
              Services
            </h4>
            <ul className="space-y-2 text-xs">
              {services.map((svc) => (
                <li key={svc.label}>
                  <button
                    type="button"
                    onClick={() => onSelectService(svc.id)}
                    className="hover:text-white transition-colors text-left block py-0.5 cursor-pointer text-slate-300"
                  >
                    {svc.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations & Contact (Col 10-12) */}
          <div className="lg:col-span-3 space-y-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3 font-display">
                Service Locations
              </h4>
              <ul className="text-xs space-y-1 text-slate-300">
                <li className="font-semibold text-white">Portsmouth, RI</li>
                <li className="font-semibold text-white">Newport, RI</li>
                <li className="font-semibold text-white">Middletown, RI</li>
              </ul>
              <div className="mt-2 text-[11px] text-slate-400">
                <span>Additional areas subject to availability:</span>
                <p className="text-slate-300">Jamestown, RI · Tiverton, RI</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#168AC1] shrink-0" />
                <span>{siteConfig.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#168AC1] shrink-0" />
                <span>{siteConfig.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#168AC1] shrink-0" />
                <span>Newport County, Rhode Island</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 NOVA Facility Solutions. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
