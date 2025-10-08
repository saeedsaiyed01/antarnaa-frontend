import { footerLinks, socialLinks } from "@/constants/links";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaGlobe,
} from "react-icons/fa";

// Define social media icons mapping
const socialIcons = {
  Facebook: <FaFacebookF size={20} />,
  Twitter: <FaTwitter size={20} />,
  Instagram: <FaInstagram size={20} />,
  LinkedIn: <FaLinkedinIn size={20} />,
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const { quickLinks, policies } = footerLinks;

  return (
    <footer
      id="footer"
      className="bg-green text-white pt-16 pb-8 border-t-4 border-primary"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-24 mb-12 items-start">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img src="/logo/white.png" alt="Antarnaa Logo" className="h-8" />
              <h3 className="text-xl font-medium text-white">Antarnaa</h3>
            </div>
            <p className="mb-4 text-white">
              Your trusted companion for authentic Ayurvedic wellness,
              connecting you with expert practitioners for personalized care.
            </p>
            <div className="flex gap-4">
              {Object.keys(socialLinks).map((platform, index) => (
                <a
                  key={index}
                  href={socialLinks[platform]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-primary transition"
                  aria-label={platform}
                >
                  {socialIcons[platform]}
                </a>
              ))}
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-medium mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-white hover:text-primary transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* /* Contact Us */}
          <div>
            <h3 className="text-xl font-medium mb-4 text-white">Contact Us</h3>
            <ul className="space-y-2 grid grid-cols-12 items-center justify-center">
              <FaMapMarkerAlt size={22} className="text-white" />
              <a
                href="https://www.google.com/maps/search/?api=1&query=ATS+Green+Paradiso,+Sector+Chi-4,+Greater+Noida,+Gautam+Buddha+Nagar,+Uttar+Pradesh-201310"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition col-span-11"
              >
                ATS Green Paradiso, Sector Chi-4, Greater Noida, Uttar Pradesh,
                India - 201310
              </a>

              <FaPhoneAlt size={20} className="text-white mt-1" />
              <a
                href="tel:+916283799616"
                className="text-white col-span-11 hover:text-primary transition"
              >
                +91 6283799616
              </a>

              <FaEnvelope size={20} className="text-white mt-1" />
              <a
                href="mailto:support@antarnaa.com"
                className="text-white col-span-11 hover:text-primary transition"
              >
                support@antarnaa.com
              </a>

              <FaGlobe size={20} className="text-white mt-2" />
              <a
                href="https://www.antarnaa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white col-span-11 hover:text-primary transition"
              >
                www.antarnaa.com
              </a>
            </ul>
          </div>
        </div>
        {/* Bottom Row */}
        <div className="border-t border-gray-400 pt-8 text-center text-white">
          <p className="text-offwhite">
            © {currentYear} Antarnaa Ayurveda. All rights reserved.
          </p>
          <div className="flex justify-center md:gap-12 gap-6 mt-4">
            {policies.map((policy, index) => (
              <Link
                key={index}
                href={policy.href}
                className="text-white hover:text-primary transition"
              >
                {policy.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
