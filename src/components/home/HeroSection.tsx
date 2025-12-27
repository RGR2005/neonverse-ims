import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, GraduationCap, Users, Building2, Award } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const [typedText, setTypedText] = useState("");
  const fullText = "Build Your Future in Technology";
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.substring(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 80);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { icon: GraduationCap, value: "50K+", label: "Students Trained" },
    { icon: Users, value: "100+", label: "Expert Faculty" },
    { icon: Building2, value: "500+", label: "Centers Nationwide" },
    { icon: Award, value: "15+", label: "Years Excellence" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img 
          src={heroBg} 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 grid-bg opacity-20" />
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/50 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div 
            className="inline-flex items-center gap-2 section-badge mb-8 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
            Trusted by 50,000+ Students Across India
          </div>

          {/* Main Heading */}
          <h1 
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="text-foreground animate-fade-in block" style={{ animationDelay: "0.3s" }}>
              Trust Us To Success
            </span>
            <span 
              className="text-gradient block mt-2 min-h-[1.2em] animate-fade-in"
              style={{ animationDelay: "0.5s" }}
            >
              {typedText}
              <span className="typing-cursor" />
            </span>
          </h1>

          {/* Description */}
          <p 
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in"
            style={{ animationDelay: "0.7s" }}
          >
            Join India's leading computer education institute. Get industry-recognized certifications 
            and transform your career with our expert-led training programs.
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in"
            style={{ animationDelay: "0.9s" }}
          >
            <Link
              to="/courses"
              className="btn-neon flex items-center gap-2 text-lg px-8 py-4 group"
            >
              Explore Courses
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              className="flex items-center gap-3 px-6 py-4 text-foreground hover:text-primary transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors group-hover:shadow-[0_0_20px_rgba(0,245,255,0.3)]">
                <Play className="w-5 h-5 text-primary ml-0.5" />
              </div>
              <span className="font-medium">Watch Video</span>
            </button>
          </div>

          {/* Stats Grid */}
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 animate-fade-in"
            style={{ animationDelay: "1.1s" }}
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass-card p-6 text-center group cursor-default"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
