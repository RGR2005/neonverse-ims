import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail, User, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import logo from "@/assets/tncs-logo.jpg";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Courses", path: "/courses" },
  { name: "Centers", path: "/centers" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, profile, signOut } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-card/80 backdrop-blur-md border-b border-border/50 py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+919876543210" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Phone className="w-4 h-4 text-primary" />
              <span className="hidden sm:inline">+91 98765 43210</span>
            </a>
            <a href="mailto:info@tncsindia.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Mail className="w-4 h-4 text-primary" />
              <span className="hidden sm:inline">info@tncsindia.com</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link 
              to="/verify" 
              className="text-primary hover:text-primary/80 transition-colors font-medium hidden sm:inline"
            >
              Verify Certificate
            </Link>
            <Link
              to="/enquiry"
              className="hidden sm:inline-block px-3 py-1.5 text-xs font-medium border border-primary text-primary rounded-full hover:bg-primary/10 transition-colors"
            >
              Enquire Now
            </Link>
            <Link
              to="/franchise"
              className="hidden sm:inline-block px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full hover:opacity-90 transition-opacity"
            >
              Franchise
            </Link>
            {user ? (
              <Link 
                to="/visitor/dashboard" 
                className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline text-xs font-medium">{profile?.name || "Dashboard"}</span>
              </Link>
            ) : (
              <Link 
                to="/auth" 
                className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
              >
                <User className="w-4 h-4" />
                <span className="text-xs font-medium">Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-background/90 backdrop-blur-xl border-b border-border/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-14 h-14 rounded-xl overflow-hidden border-2 border-primary/30 group-hover:border-primary transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(0,245,255,0.3)]">
                <img src={logo} alt="TNCS Logo" className="w-full h-full object-cover" />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-heading font-bold text-xl text-foreground leading-tight">
                  TNCS <span className="text-primary">Computer</span>
                </h1>
                <p className="text-xs text-muted-foreground">Education India</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    location.pathname === link.path
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>


            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-card/95 backdrop-blur-xl border-t border-border/30 animate-fade-in">
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg font-medium transition-all ${
                    location.pathname === link.path
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Auth Link in Mobile Menu */}
              {user ? (
                <Link
                  to="/visitor/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg font-medium text-primary bg-primary/10"
                >
                  <User className="w-5 h-5" />
                  My Dashboard
                </Link>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50"
                >
                  <User className="w-5 h-5" />
                  Login / Register
                </Link>
              )}
              
              <div className="pt-4 flex flex-col gap-3">
                <Link
                  to="/enquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-neon-outline text-center"
                >
                  Enquire Now
                </Link>
                <Link
                  to="/franchise"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-neon text-center"
                >
                  Franchise
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
