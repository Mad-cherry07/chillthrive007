import { motion } from "framer-motion";
import { Snowflake, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const footerLinks = {
  services: [
    { name: "Ice Bath Therapy", href: "/services#ice-bath", isRoute: true },
    { name: "Jacuzzi Therapy", href: "/services#jacuzzi", isRoute: true },
    { name: "Steam Bath", href: "/services#steam", isRoute: true },
    { name: "Combo Packages", href: "/services#combos", isRoute: true },
  ],
  company: [
    { name: "About Us", href: "/#about", isRoute: false },
    { name: "Gallery", href: "/#gallery", isRoute: false },
    { name: "Education", href: "/education", isRoute: true },
    { name: "Our Story", href: "/#about", isRoute: false },
    { name: "Testimonials", href: "/testimonials", isRoute: true },
    { name: "Blog", href: "#", isRoute: false },
  ],
  support: [
    { name: "Contact Us", href: "/#contact", isRoute: false },
    { name: "FAQs", href: "#", isRoute: false },
    { name: "Book a Session", href: "/booking", isRoute: true },
    { name: "Gift Cards", href: "#", isRoute: false },
  ],
};

export const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isRoute: boolean) => {
    if (href === "#") {
      e.preventDefault();
      return;
    }

    if (isRoute) {
      // Routes with hash are handled by Link component with hash in URL
      // The target page will handle scrolling via useEffect
      return;
    } else if (href.startsWith("/#")) {
      // Handle hash links
      e.preventDefault();
      const hash = href.replace("/", "");
      if (location.pathname === "/") {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        // Navigate to home page first, then scroll
        navigate("/");
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      }
    }
  };

  return (
    <footer id="contact" className="bg-ocean-deep text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              className="flex items-center gap-2 mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <Link
                to="/"
                onClick={(e) => {
                  if (location.pathname === "/") {
                    e.preventDefault();
                    const element = document.querySelector("#home");
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }
                }}
                className="flex items-center gap-2"
              >
                <div className="p-2 rounded-xl bg-white/10">
                  <Snowflake className="w-6 h-6 text-ice" />
                </div>
                <span className="font-serif text-xl font-semibold">Chill Thrive</span>
              </Link>
            </motion.div>

            <p className="text-white/60 mb-6 max-w-sm leading-relaxed">
              Where recovery meets resilience. Experience the transformative power of cold & heat therapy
              in our premium wellness center.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:09227025160" className="flex items-center gap-3 text-white/70 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                <span>+91 92270 25160</span>
              </a>
              <a href="mailto:hello@chillthrive.com" className="flex items-center gap-3 text-white/70 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                <span>thrivechill@gmail.com</span>
              </a>
              <a
                href="https://share.google/u3J51MLj5wSYrplGJ"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Chill Thrive on Google Maps"
                className="flex items-start gap-3 text-white/70 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 mt-1" />
                <span>Plot No - 3, Beside Avalon Buss Hub, Vesu, Near Indian Bank, SD Jain School Lane, Piplod, Surat-395007, Gujarat</span>
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://www.instagram.com/chill.thrive/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Chill Thrive on Instagram"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-ice/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://whatsapp.com/channel/0029VbCIZLwLNSZyatmuvw2f"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Join the Chill Thrive WhatsApp channel"
                title="Join the cold club on WhatsApp"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-emerald-500/20 transition-colors"
              >
                <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 3.5a12.5 12.5 0 0 0-10.7 19L4 28l5.7-1.5A12.5 12.5 0 1 0 16 3.5Z" />
                  <path d="M11.1 9.6c.4-.5.9-.7 1.4-.3l1.4 1.8c.3.4.3.8-.1 1.2l-.9.8c.7 1.4 1.8 2.5 3.2 3.2l.8-.9c.4-.4.8-.4 1.2-.1l1.8 1.4c.4.3.2 1-.2 1.4-.7.7-1.7 1-2.6.7-3.8-1-6.7-3.9-7.7-7.7-.3-.9 0-1.9.7-2.6Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  {link.isRoute ? (
                    link.href.includes("#") ? (
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          const [path, hash] = link.href.split("#");
                          navigate(path);
                          // Set hash after navigation starts
                          setTimeout(() => {
                            window.location.hash = hash;
                          }, 0);
                        }}
                        className="text-white/60 hover:text-white transition-colors text-sm"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-white/60 hover:text-white transition-colors text-sm"
                      >
                        {link.name}
                      </Link>
                    )
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href, link.isRoute)}
                      className="text-white/60 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  {link.isRoute ? (
                    <Link
                      to={link.href}
                      className="text-white/60 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href, link.isRoute)}
                      className="text-white/60 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  {link.isRoute ? (
                    <Link
                      to={link.href}
                      className="text-white/60 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href, link.isRoute)}
                      className="text-white/60 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
            <p>© {new Date().getFullYear()} Chill Thrive. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
