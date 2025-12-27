import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "./contexts/AuthContext";
import Index from "./pages/Index";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";
import Centers from "./pages/Centers";
import Franchise from "./pages/Franchise";
import Gallery from "./pages/Gallery";
import Enquiry from "./pages/Enquiry";
import Verify from "./pages/Verify";
import Auth from "./pages/Auth";
import VisitorDashboard from "./pages/VisitorDashboard";
import VisitorProfile from "./pages/VisitorProfile";
import StudentAdmission from "./pages/StudentAdmission";
import NotFound from "./pages/NotFound";
import WhatsAppButton from "./components/WhatsAppButton";
import AIChatBot from "./components/AIChatBot";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/centers" element={<Centers />} />
              <Route path="/franchise" element={<Franchise />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/enquiry" element={<Enquiry />} />
              <Route path="/verify" element={<Verify />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/visitor/dashboard" element={<VisitorDashboard />} />
              <Route path="/visitor/profile" element={<VisitorProfile />} />
              <Route path="/admission" element={<StudentAdmission />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            <AIChatBot />
            <WhatsAppButton />
          </BrowserRouter>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
