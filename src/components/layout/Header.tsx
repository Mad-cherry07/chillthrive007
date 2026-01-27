import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/", isRoute: true },
  { name: "Services", href: "/services", isRoute: true },
  { name: "Education", href: "/education", isRoute: true },
  { name: "About", href: "/#about", isRoute: false },
  { name: "Founder", href: "/founder", isRoute: true },
  { name: "Testimonials", href: "/#testimonials", isRoute: false },
  { name: "Gallery", href: "/#gallery", isRoute: false },
  { name: "Contact", href: "/#contact", isRoute: false },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const location = useLocation();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      const hash = href.replace("/", "");
      if (location.pathname === "/") {
        e.preventDefault();
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          setIsMobileMenuOpen(false);
        }
      }
    } else {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? "bg-white/90 backdrop-blur-xl shadow-soft py-3"
        : "bg-transparent py-5"
        }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <motion.div
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className={`p-1 rounded-full overflow-hidden transition-colors duration-300 ${isScrolled ? "bg-ocean-deep" : "bg-white/20 backdrop-blur-sm"
                }`}>
                <img
                  src="/logo-icon.png"
                  alt="Logo"
                  className="w-10 h-10 object-cover rounded-full"
                />
              </div>
              <span className={`font-serif text-xl font-semibold tracking-tight transition-colors duration-300 ${isScrolled ? "text-ocean-deep" : "text-white"
                }`}>
                Chill Thrive
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => {
                    if (link.href === "/") {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                >
                  <motion.span
                    className={`text-sm font-medium transition-colors duration-300 hover:text-accent cursor-pointer ${isScrolled ? "text-foreground" : "text-white/90"
                      }`}
                    whileHover={{ y: -2 }}
                  >
                    {link.name}
                  </motion.span>
                </Link>
              ) : (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm font-medium transition-colors duration-300 hover:text-accent ${isScrolled ? "text-foreground" : "text-white/90"
                    }`}
                  whileHover={{ y: -2 }}
                >
                  {link.name}
                </motion.a>
              )
            ))}
            <Link to="/booking">
              <Button variant={isScrolled ? "ocean" : "frost"} size="lg">
                Book Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${isScrolled ? "text-foreground" : "text-white"
              }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden mt-4 pb-4"
            >
              <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-card">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    link.isRoute ? (
                      <Link
                        key={link.name}
                        to={link.href}
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          if (link.href === "/") {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        }}
                        className="text-foreground font-medium py-2 hover:text-accent transition-colors"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className="text-foreground font-medium py-2 hover:text-accent transition-colors"
                      >
                        {link.name}
                      </a>
                    )
                  ))}
                  <Link to="/booking" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="ocean" size="lg" className="mt-2 w-full">
                      Book Now
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};