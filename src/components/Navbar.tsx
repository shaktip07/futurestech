import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/futures-tech-logo.png";

interface MenuItem {
  name: string;
  link: string;
}

const Navbar = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const fetchMenuItems = (): Promise<MenuItem[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { name: "Home", link: "/" },
          { name: "About", link: "/about" },
          { name: "Courses", link: "/courses" },
          { name: "Placement", link: "/placement" },
          { name: "Contact", link: "/contact" },
        ]);
      }, 1000);
    });
  };

  useEffect(() => {
    const loadMenu = async () => {
      const items = await fetchMenuItems();
      setMenuItems(items);
      setIsLoaded(true);
    };
    loadMenu();
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    // Scroll to top on route change to reset animations
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass backdrop-blur-md border-b border-white/10"
    >
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <Link to="/">
            <motion.div 
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img 
                src={logo} 
                alt="Futures Tech - Building Minds for a Digital Future" 
                className="h-10 md:h-12 w-auto object-contain" 
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {isLoaded ? (
              menuItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Link
                    to={item.link}
                    className={`text-foreground hover:text-accent transition-colors duration-300 font-medium relative group ${
                      location.pathname === item.link ? 'text-accent' : ''
                    }`}
                  >
                    {item.name}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${
                      location.pathname === item.link ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                  </Link>
                </motion.div>
              ))
            ) : (
              // Loading skeleton
              Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="h-4 w-16 bg-white/10 rounded animate-pulse"></div>
              ))
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-foreground hover:text-accent transition-colors duration-300 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop CTA Button */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Link to="/contact">
              <Button 
                variant="default" 
                size="sm"
                className="hover-lift bg-gradient-to-r from-accent to-secondary hover:from-secondary hover:to-accent text-sm lg:text-base px-4 lg:px-6"
              >
                Get Started
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass border-t border-white/10"
          >
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col space-y-4">
                {isLoaded ? (
                  menuItems.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        to={item.link}
                        className={`block text-lg font-medium transition-colors duration-300 py-2 px-4 rounded-lg ${
                          location.pathname === item.link 
                            ? 'text-accent bg-accent/10' 
                            : 'text-foreground hover:text-accent hover:bg-white/5'
                        }`}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  ))
                ) : (
                  Array.from({ length: 5 }).map((_, index) => (
                    <div key={index} className="h-6 bg-white/10 rounded animate-pulse"></div>
                  ))
                )}
                
                {/* Mobile CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-4"
                >
                  <Link to="/contact" className="block">
                    <Button 
                      variant="default" 
                      size="default"
                      className="w-full hover-lift bg-gradient-to-r from-accent to-secondary hover:from-secondary hover:to-accent"
                    >
                      Get Started
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;