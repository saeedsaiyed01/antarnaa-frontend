// "use client";

/**
 * Centralized link management for the Antarnaa application
 * This file contains all internal and external links used across the application
 */

// Main navigation links
export const navLinks = [
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Telemedicine",
    href: "/telemedicine",
  },
  {
    label: "Knowledge Hub",
    href: "/blog",
  },
  {
    label: "Contact us",
    href: "#footer",
  },
];

export const links = {
  home: "/",
  about: "/about",
  telemedicine: "/telemedicine",
  blog: "/blog",
};

// Footer links organized by section
export const footerLinks = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Telemedicine", href: "/telemedicine" },
    { label: "Blog", href: "/blog" },
  ],

  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Shipping Policy", href: "/shipping" },
  ],
};

// Social media links
export const socialLinks = {
  Facebook: "https://www.facebook.com/people/Antarnaa/61571522180506",
  Instagram: "https://www.instagram.com/antarnaa_ayurveda",
  LinkedIn: "https://www.linkedin.com/company/antarnaa-ayurveda",
};

// Contact information
export const contactInfo = {
  address:
    "ATS Green Paradiso, Sector Chi-4, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh-201310",
  phone: "+91 6283799616",
  email: "support@antarnaa.com",
  website: "www.antarnaa.com",
};

// Service/treatment links for treatments section
export const treatmentLinks = [
  {
    title: "Ayurvedic Massage",
    link: "#",
  },
  {
    title: "Herbal Medicine",
    link: "#",
  },
  {
    title: "Yoga Therapy",
    link: "#",
  },
  {
    title: "Meditation & Mindfulness",
    link: "#",
  },
  {
    title: "Nutritional Counseling",
    link: "#",
  },
  {
    title: "Detoxification Programs",
    link: "#",
  },
];
