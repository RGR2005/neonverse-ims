import { 
  GraduationCap, 
  Award, 
  Users, 
  Briefcase, 
  Clock, 
  Shield,
  Laptop,
  Globe
} from "lucide-react";
import { useScrollAnimation, useStaggerAnimation, getAnimationClasses } from "@/hooks/useScrollAnimation";

const features = [
  {
    icon: GraduationCap,
    title: "Expert Faculty",
    description: "Learn from industry professionals with 10+ years of experience",
    color: "primary",
  },
  {
    icon: Award,
    title: "Certified Courses",
    description: "Get government recognized certifications for better opportunities",
    color: "secondary",
  },
  {
    icon: Briefcase,
    title: "100% Placement",
    description: "Dedicated placement cell with tie-ups at 500+ companies",
    color: "success",
  },
  {
    icon: Clock,
    title: "Flexible Timing",
    description: "Morning, evening, and weekend batches for your convenience",
    color: "warning",
  },
  {
    icon: Laptop,
    title: "Hands-on Training",
    description: "Practical-focused curriculum with real project experience",
    color: "primary",
  },
  {
    icon: Shield,
    title: "Lifetime Access",
    description: "Access to course materials and updates even after completion",
    color: "secondary",
  },
  {
    icon: Users,
    title: "Small Batches",
    description: "Personalized attention with maximum 15 students per batch",
    color: "success",
  },
  {
    icon: Globe,
    title: "Pan India Network",
    description: "500+ centers across India for nationwide recognition",
    color: "warning",
  },
];

const FeaturesSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: gridRef, isVisible: gridVisible, getStaggerDelay } = useStaggerAnimation(features.length, { 
    threshold: 0.1,
    staggerDelay: 0.1 
  });

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; glow: string }> = {
      primary: {
        bg: "bg-primary/10",
        text: "text-primary",
        glow: "group-hover:shadow-[0_0_30px_rgba(0,245,255,0.3)]",
      },
      secondary: {
        bg: "bg-secondary/10",
        text: "text-secondary",
        glow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]",
      },
      success: {
        bg: "bg-success/10",
        text: "text-success",
        glow: "group-hover:shadow-[0_0_30px_rgba(0,255,136,0.3)]",
      },
      warning: {
        bg: "bg-warning/10",
        text: "text-warning",
        glow: "group-hover:shadow-[0_0_30px_rgba(255,107,53,0.3)]",
      },
    };
    return colors[color] || colors.primary;
  };

  return (
    <section className="py-24 bg-card/50 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div 
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 ${getAnimationClasses(headerVisible, "fade-up")}`}
        >
          <span className="section-badge mb-4 inline-flex">
            <Award className="w-4 h-4" />
            Why Choose Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Makes Us <span className="text-gradient">Different</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of successful students who transformed their careers with our 
            industry-leading computer education programs
          </p>
        </div>

        {/* Features Grid */}
        <div 
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => {
            const colors = getColorClasses(feature.color);
            return (
              <div
                key={index}
                className={`glass-card p-6 text-center group cursor-default transition-all duration-500 ${colors.glow} ${getAnimationClasses(gridVisible, "scale")}`}
                style={getStaggerDelay(index)}
              >
                <div className={`w-16 h-16 rounded-2xl ${colors.bg} mx-auto mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110`}>
                  <feature.icon className={`w-8 h-8 ${colors.text}`} />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
