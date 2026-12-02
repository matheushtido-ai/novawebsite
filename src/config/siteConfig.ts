/**
 * Centralized Configuration for NOVA Facility Solutions
 * Manage company contact details, service locations, endpoints, and branding.
 * Unprovided details use clean, editable placeholders.
 */

export interface ServiceArea {
  name: string;
  state: string;
  isPrimary: boolean;
  description: string;
}

export interface SiteConfig {
  companyName: string;
  tagline: string;
  phone: string;
  email: string;
  domain: string;
  formspreeEndpoint: string;
  googleBusinessProfileUrl: string;
  insuranceStatus: string;
  registrationStatus: string;
  colors: {
    primaryNavy: string;
    secondaryNavy: string;
    professionalBlue: string;
    lightBlue: string;
    white: string;
    softGray: string;
    darkText: string;
  };
  primaryLocations: ServiceArea[];
  additionalLocations: ServiceArea[];
}

export const siteConfig: SiteConfig = {
  companyName: "NOVA Facility Solutions",
  tagline: "A Cleaner Space. A Better Business.",
  
  // Business contact information (editable placeholders)
  phone: "[NOVA BUSINESS PHONE]",
  email: "[NOVA BUSINESS EMAIL]",
  domain: "https://novafacilitysolutions.com",
  
  // Contact Form backend endpoint (e.g. Formspree or Cloudflare Worker)
  // Replace with your Formspree ID e.g. "https://formspree.io/f/xyz..." or leave empty to use built-in submission handler
  formspreeEndpoint: "",
  
  // Google Business Profile listing URL (editable placeholder)
  googleBusinessProfileUrl: "",
  
  insuranceStatus: "Commercially Insured",
  registrationStatus: "Registered Company",
  
  colors: {
    primaryNavy: "#06284B",
    secondaryNavy: "#103A63",
    professionalBlue: "#168AC1",
    lightBlue: "#EAF5FB",
    white: "#FFFFFF",
    softGray: "#F5F7FA",
    darkText: "#172A3A",
  },
  
  primaryLocations: [
    {
      name: "Portsmouth",
      state: "RI",
      isPrimary: true,
      description: "Professional commercial, Airbnb, deep, and property cleaning solutions.",
    },
    {
      name: "Newport",
      state: "RI",
      isPrimary: true,
      description: "Cleaning services for commercial properties, businesses, and vacation rentals.",
    },
    {
      name: "Middletown",
      state: "RI",
      isPrimary: true,
      description: "Professional cleaning for offices, managed properties, and residential spaces.",
    },
  ],
  
  additionalLocations: [
    {
      name: "Jamestown",
      state: "RI",
      isPrimary: false,
      description: "Service availability subject to confirmation and scheduling.",
    },
    {
      name: "Tiverton",
      state: "RI",
      isPrimary: false,
      description: "Service availability subject to confirmation and scheduling.",
    },
  ],
};
