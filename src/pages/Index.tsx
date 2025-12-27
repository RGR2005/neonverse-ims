import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import CoursesSection from "@/components/home/CoursesSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>TNCS Computer Education - Trust Us To Success | India's Leading Computer Institute</title>
        <meta name="description" content="TNCS Computer Education offers industry-recognized computer courses with 100% placement support. Join 50,000+ successful students across 500+ centers in India." />
        <meta name="keywords" content="computer courses, DCA, ADCA, Tally, web development, Python, computer training, TNCS, computer education India" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <FeaturesSection />
          <CoursesSection />
          <TestimonialsSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
