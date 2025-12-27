import { Link } from "react-router-dom";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { useScrollAnimation, useStaggerAnimation, getAnimationClasses } from "@/hooks/useScrollAnimation";

const CTASection = () => {
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: badgesRef, isVisible: badgesVisible, getStaggerDelay } = useStaggerAnimation(3, {
    threshold: 0.3,
    staggerDelay: 0.15
  });

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div 
          ref={contentRef as React.RefObject<HTMLDivElement>}
          className={`max-w-4xl mx-auto text-center ${getAnimationClasses(contentVisible, "fade-up")}`}
        >
          {/* Heading */}
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Ready to Start Your{" "}
            <span className="text-gradient">Tech Journey?</span>
          </h2>
          
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join 50,000+ successful students who transformed their careers with TNCS. 
            Enroll now and get started with a free counseling session!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/enquiry"
              className="btn-neon flex items-center gap-2 text-lg px-8 py-4 group w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-5 h-5" />
              Free Counseling
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a
              href="tel:+919876543210"
              className="btn-neon-outline flex items-center gap-2 text-lg px-8 py-4 w-full sm:w-auto justify-center"
            >
              <Phone className="w-5 h-5" />
              Call: +91 98765 43210
            </a>
          </div>

          {/* Trust Badges */}
          <div 
            ref={badgesRef as React.RefObject<HTMLDivElement>}
            className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground"
          >
            {[
              "No Registration Fees",
              "EMI Available", 
              "100% Placement Support"
            ].map((badge, index) => (
              <div 
                key={badge}
                className={`flex items-center gap-2 ${getAnimationClasses(badgesVisible, "fade-up")}`}
                style={getStaggerDelay(index)}
              >
                <div className="w-2 h-2 bg-success rounded-full" />
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
