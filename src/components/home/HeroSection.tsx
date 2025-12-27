import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, GraduationCap, Users, Building2, Award } from "lucide-react";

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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated Circuit Board Background */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background" />
        
        {/* Circuit lines - Horizontal */}
        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGradientCyan" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
            <linearGradient id="lineGradientPurple" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="hsl(var(--secondary))" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Animated horizontal lines */}
          <line x1="0" y1="20%" x2="100%" y2="20%" stroke="url(#lineGradientCyan)" strokeWidth="1" filter="url(#glow)" className="animate-circuit-line-1" />
          <line x1="0" y1="40%" x2="100%" y2="40%" stroke="url(#lineGradientPurple)" strokeWidth="1" filter="url(#glow)" className="animate-circuit-line-2" />
          <line x1="0" y1="60%" x2="100%" y2="60%" stroke="url(#lineGradientCyan)" strokeWidth="1" filter="url(#glow)" className="animate-circuit-line-3" />
          <line x1="0" y1="80%" x2="100%" y2="80%" stroke="url(#lineGradientPurple)" strokeWidth="1" filter="url(#glow)" className="animate-circuit-line-4" />
          
          {/* Vertical accent lines */}
          <line x1="15%" y1="0" x2="15%" y2="100%" stroke="url(#lineGradientCyan)" strokeWidth="0.5" opacity="0.5" />
          <line x1="85%" y1="0" x2="85%" y2="100%" stroke="url(#lineGradientPurple)" strokeWidth="0.5" opacity="0.5" />
          
          {/* Circuit nodes */}
          <circle cx="15%" cy="20%" r="4" fill="hsl(var(--primary))" filter="url(#glow)" className="animate-pulse-glow" />
          <circle cx="85%" cy="40%" r="4" fill="hsl(var(--secondary))" filter="url(#glow)" className="animate-pulse-glow" style={{ animationDelay: '1s' }} />
          <circle cx="15%" cy="60%" r="4" fill="hsl(var(--primary))" filter="url(#glow)" className="animate-pulse-glow" style={{ animationDelay: '2s' }} />
          <circle cx="85%" cy="80%" r="4" fill="hsl(var(--secondary))" filter="url(#glow)" className="animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
          
          {/* Corner circuit patterns */}
          <path d="M 0 100 L 100 100 L 100 50 L 150 50" stroke="hsl(var(--primary))" strokeWidth="1" fill="none" opacity="0.4" filter="url(#glow)" />
          <path d="M 100% 0 L calc(100% - 100px) 0 L calc(100% - 100px) 80 L calc(100% - 200px) 80" stroke="hsl(var(--secondary))" strokeWidth="1" fill="none" opacity="0.4" filter="url(#glow)" />
        </svg>
        
        {/* Floating circuit elements */}
        <div className="absolute top-[10%] left-[5%] w-32 h-32 opacity-20">
          <svg viewBox="0 0 100 100" className="w-full h-full animate-float-slow">
            <path d="M10 50 H40 V20 H60 V50 H90" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" />
            <circle cx="40" cy="20" r="3" fill="hsl(var(--primary))" />
            <circle cx="60" cy="50" r="3" fill="hsl(var(--primary))" />
          </svg>
        </div>
        
        <div className="absolute bottom-[15%] right-[8%] w-40 h-40 opacity-20">
          <svg viewBox="0 0 100 100" className="w-full h-full animate-float-slow" style={{ animationDelay: '2s' }}>
            <path d="M10 30 H30 V70 H70 V30 H90" stroke="hsl(var(--secondary))" strokeWidth="2" fill="none" />
            <circle cx="30" cy="70" r="3" fill="hsl(var(--secondary))" />
            <circle cx="70" cy="30" r="3" fill="hsl(var(--secondary))" />
          </svg>
        </div>
        
        <div className="absolute top-[60%] left-[10%] w-24 h-24 opacity-15">
          <svg viewBox="0 0 100 100" className="w-full h-full animate-float-slow" style={{ animationDelay: '3s' }}>
            <path d="M20 50 H50 V20" stroke="hsl(var(--secondary))" strokeWidth="2" fill="none" />
            <circle cx="50" cy="20" r="3" fill="hsl(var(--secondary))" />
          </svg>
        </div>
        
        <div className="absolute top-[25%] right-[15%] w-28 h-28 opacity-15">
          <svg viewBox="0 0 100 100" className="w-full h-full animate-float-slow" style={{ animationDelay: '1.5s' }}>
            <path d="M80 50 H50 V80" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" />
            <circle cx="50" cy="80" r="3" fill="hsl(var(--primary))" />
          </svg>
        </div>
        
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/90" />
      </div>

      {/* Animated Glowing Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full ${i % 2 === 0 ? 'bg-primary/60' : 'bg-secondary/60'} animate-float-particle`}
            style={{
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 8}s`,
              boxShadow: i % 2 === 0 
                ? '0 0 10px hsl(var(--primary)), 0 0 20px hsl(var(--primary))' 
                : '0 0 10px hsl(var(--secondary)), 0 0 20px hsl(var(--secondary))',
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
