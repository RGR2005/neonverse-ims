import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Phone, Mail, MapPin, Clock } from "lucide-react";

const contactOptions = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    color: "bg-success",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@tncsindia.com",
    href: "mailto:info@tncsindia.com",
    color: "bg-primary",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Find nearest center",
    href: "/centers",
    color: "bg-secondary",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon-Sat: 9AM-7PM",
    href: null,
    color: "bg-warning",
  },
];

const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-24 left-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute bottom-16 left-0 w-72 bg-card border border-border/50 rounded-2xl shadow-xl shadow-black/10 dark:shadow-black/30 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-secondary p-4">
              <h3 className="text-primary-foreground font-semibold text-lg">
                Quick Contact
              </h3>
              <p className="text-primary-foreground/80 text-sm">
                We're here to help!
              </p>
            </div>

            {/* Contact Options */}
            <div className="p-3 space-y-2">
              {contactOptions.map((option, index) => {
                const content = (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors group cursor-pointer"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg ${option.color} flex items-center justify-center flex-shrink-0`}
                    >
                      <option.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        {option.label}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {option.value}
                      </p>
                    </div>
                  </motion.div>
                );

                if (option.href) {
                  return option.href.startsWith("/") ? (
                    <a
                      key={index}
                      href={option.href}
                      onClick={() => setIsOpen(false)}
                    >
                      {content}
                    </a>
                  ) : (
                    <a
                      key={index}
                      href={option.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {content}
                    </a>
                  );
                }

                return <div key={index}>{content}</div>;
              })}
            </div>

            {/* Footer */}
            <div className="p-3 pt-0">
              <a
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block w-full py-2.5 text-center text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 rounded-xl transition-colors"
              >
                View Full Contact Page
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
          isOpen
            ? "bg-muted text-foreground shadow-md"
            : "bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-110"
        }`}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Close contact menu" : "Open contact menu"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

export default FloatingContact;
