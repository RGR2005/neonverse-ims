import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail, User, LogOut, Shield, FileText, HelpCircle, MoreHorizontal } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import logo from "@/assets/tncs-logo.jpg";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Courses", path: "/courses" },
  { name: "Admission", path: "/admission" },
  { name: "Centers", path: "/centers" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const moreLinks = [
  { name: "Enquire Now", path: "/enquiry", icon: HelpCircle },
  { name: "Franchise", path: "/franchise", icon: FileText },
  { name: "Verify Certificate", path: "/verify", icon: Shield },
  { name: "FAQ", path: "/faq", icon: HelpCircle },
  { name: "Privacy Policy", path: "/privacy", icon: Shield },
  { name: "Terms of Service", path: "/terms", icon: FileText },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-white/80 dark:bg-card/80 backdrop-blur-md border-b border-border/50 py-2 shadow-sm">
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
            <ThemeToggle />
            <Link 
              to="/verify" 
              className="text-primary hover:text-primary/80 transition-colors font-medium hidden sm:inline"
            >
              Verify Certificate
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white/95 dark:bg-background/90 backdrop-blur-xl border-b border-border/30 shadow-sm dark:shadow-none">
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

              {/* More Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="px-4 py-2 rounded-lg font-medium transition-all duration-300 text-muted-foreground hover:text-foreground hover:bg-muted/50 outline-none flex items-center gap-1">
                  More
                  <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuLabel className="text-xs text-muted-foreground">Quick Links</DropdownMenuLabel>
                  {moreLinks.slice(0, 3).map((link) => (
                    <DropdownMenuItem key={link.path} asChild>
                      <Link to={link.path} className="flex items-center gap-2 cursor-pointer">
                        <link.icon className="w-4 h-4 text-primary" />
                        {link.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel className="text-xs text-muted-foreground">Legal</DropdownMenuLabel>
                  {moreLinks.slice(3).map((link) => (
                    <DropdownMenuItem key={link.path} asChild>
                      <Link to={link.path} className="flex items-center gap-2 cursor-pointer">
                        <link.icon className="w-4 h-4 text-muted-foreground" />
                        {link.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              {/* Login/User Dropdown */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger className="ml-2 flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-medium outline-none">
                    <Avatar className="w-7 h-7 border border-primary/30">
                      <AvatarImage src={profile?.avatar_url || undefined} alt={profile?.name || "User"} />
                      <AvatarFallback className="bg-primary/20 text-primary text-xs">
                        {profile?.name?.charAt(0)?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden xl:inline">{profile?.name || "Dashboard"}</span>
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 bg-card border-border">
                    <DropdownMenuItem asChild>
                      <Link to="/visitor/dashboard" className="flex items-center gap-2 cursor-pointer">
                        <User className="w-4 h-4" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/visitor/profile" className="flex items-center gap-2 cursor-pointer">
                        <User className="w-4 h-4" />
                        My Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut} className="flex items-center gap-2 cursor-pointer text-destructive focus:text-destructive">
                      <LogOut className="w-4 h-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link 
                  to="/auth" 
                  className="ml-2 flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  <User className="w-4 h-4" />
                  Login
                </Link>
              )}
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
          <div className="lg:hidden bg-white/98 dark:bg-card/95 backdrop-blur-xl border-t border-border/30 animate-fade-in shadow-lg dark:shadow-none">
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

              {/* More Links Section */}
              <div className="pt-2 border-t border-border/30">
                <p className="px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">More</p>
                {moreLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                      location.pathname === link.path
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <link.icon className="w-5 h-5" />
                    {link.name}
                  </Link>
                ))}
              </div>
              {/* Auth Link in Mobile Menu */}
              {user ? (
                <>
                  <Link
                    to="/visitor/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-primary bg-primary/10"
                  >
                    <Avatar className="w-8 h-8 border border-primary/30">
                      <AvatarImage src={profile?.avatar_url || undefined} alt={profile?.name || "User"} />
                      <AvatarFallback className="bg-primary/20 text-primary text-sm">
                        {profile?.name?.charAt(0)?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    My Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleSignOut();
                    }}
                    className="flex items-center gap-2 px-4 py-3 rounded-lg font-medium text-destructive hover:bg-destructive/10 transition-colors w-full text-left"
                  >
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                </>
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
