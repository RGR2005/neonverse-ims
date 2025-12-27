import { useState, useEffect, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, GraduationCap, Users, Building2, Award } from "lucide-react";
import { useParallax, getParallaxTransform, getParallaxOpacity, getParallaxScale } from "@/hooks/useParallax";

const CircuitBoard3D = lazy(() => import("./CircuitBoard3D"));

const HeroSection = () => {
  const [typedText, setTypedText] = useState("");
  const fullText = "Build Your Future in Technology";
  const { scrollY, scrollProgress } = useParallax(800);
  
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

  // Parallax values for different layers
  const bgParallax = getParallaxTransform(scrollY, 0.3);
  const circuitParallax = getParallaxTransform(scrollY, 0.15);
  const contentParallax = getParallaxTransform(scrollY, 0.5);
  const particleParallax = getParallaxTransform(scrollY, 0.2);
  const floatingParallax1 = getParallaxTransform(scrollY, 0.4);
  const floatingParallax2 = getParallaxTransform(scrollY, 0.25);
  const contentOpacity = getParallaxOpacity(scrollProgress, 0.3, 0.8);
  const contentScale = getParallaxScale(scrollProgress, 0.9, 1);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-muted/30 to-muted/50 dark:bg-background">
      {/* Light mode subtle pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-secondary/5 dark:from-primary/10 dark:to-secondary/10 pointer-events-none" />
      
      {/* 3D Circuit Board Background - Slowest parallax */}
      <div 
        className="absolute inset-0 transition-transform duration-100 ease-out opacity-100 dark:opacity-100"
        style={{ transform: bgParallax }}
      >
        <Suspense fallback={null}>
          <CircuitBoard3D />
        </Suspense>
      </div>
      
      {/* 2D Animated Circuit Board Background (fallback/overlay) */}
      <div 
        className="absolute inset-0 pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: circuitParallax }}
      >
        {/* Base gradient - lighter for light mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-background/90 dark:from-background/80 dark:via-background/60 dark:to-background/80" />
        
        {/* Circuit lines with data flow */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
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
            <linearGradient id="lineGradientVerticalCyan" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
            <linearGradient id="lineGradientVerticalPurple" x1="0%" y1="0%" x2="0%" y2="100%">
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
            <filter id="glowStrong">
              <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            {/* Data pulse gradient */}
            <radialGradient id="dataPulseCyan" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <radialGradient id="dataPulsePurple" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="hsl(var(--secondary))" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          
          {/* Static horizontal circuit lines */}
          <line x1="0" y1="20%" x2="100%" y2="20%" stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.15" />
          <line x1="0" y1="40%" x2="100%" y2="40%" stroke="hsl(var(--secondary))" strokeWidth="1" opacity="0.15" />
          <line x1="0" y1="60%" x2="100%" y2="60%" stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.15" />
          <line x1="0" y1="80%" x2="100%" y2="80%" stroke="hsl(var(--secondary))" strokeWidth="1" opacity="0.15" />
          
          {/* Static vertical circuit lines */}
          <line x1="15%" y1="0" x2="15%" y2="100%" stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.1" />
          <line x1="35%" y1="0" x2="35%" y2="100%" stroke="hsl(var(--secondary))" strokeWidth="1" opacity="0.08" />
          <line x1="65%" y1="0" x2="65%" y2="100%" stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.08" />
          <line x1="85%" y1="0" x2="85%" y2="100%" stroke="hsl(var(--secondary))" strokeWidth="1" opacity="0.1" />
          
          {/* Data flow pulses on horizontal lines */}
          <circle r="6" fill="url(#dataPulseCyan)" filter="url(#glowStrong)">
            <animateMotion dur="4s" repeatCount="indefinite" path="M-20,0 L2000,0" />
            <animate attributeName="opacity" values="0;1;1;0" dur="4s" repeatCount="indefinite" />
          </circle>
          <g style={{ transform: 'translateY(20%)' }}>
            <circle r="4" fill="hsl(var(--primary))" filter="url(#glowStrong)" className="data-pulse-h1" />
          </g>
          
          <g style={{ transform: 'translateY(40%)' }}>
            <circle r="4" fill="hsl(var(--secondary))" filter="url(#glowStrong)" className="data-pulse-h2" />
          </g>
          
          <g style={{ transform: 'translateY(60%)' }}>
            <circle r="4" fill="hsl(var(--primary))" filter="url(#glowStrong)" className="data-pulse-h3" />
          </g>
          
          <g style={{ transform: 'translateY(80%)' }}>
            <circle r="4" fill="hsl(var(--secondary))" filter="url(#glowStrong)" className="data-pulse-h4" />
          </g>
          
          {/* Data flow pulses on vertical lines */}
          <g style={{ transform: 'translateX(15%)' }}>
            <circle r="4" fill="hsl(var(--primary))" filter="url(#glowStrong)" className="data-pulse-v1" />
          </g>
          
          <g style={{ transform: 'translateX(85%)' }}>
            <circle r="4" fill="hsl(var(--secondary))" filter="url(#glowStrong)" className="data-pulse-v2" />
          </g>
          
          {/* Circuit nodes with pulse */}
          <circle cx="15%" cy="20%" r="5" fill="hsl(var(--primary))" filter="url(#glow)" className="animate-pulse-glow" />
          <circle cx="85%" cy="20%" r="4" fill="hsl(var(--secondary))" filter="url(#glow)" className="animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
          <circle cx="35%" cy="40%" r="4" fill="hsl(var(--primary))" filter="url(#glow)" className="animate-pulse-glow" style={{ animationDelay: '1s' }} />
          <circle cx="65%" cy="40%" r="5" fill="hsl(var(--secondary))" filter="url(#glow)" className="animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
          <circle cx="15%" cy="60%" r="4" fill="hsl(var(--primary))" filter="url(#glow)" className="animate-pulse-glow" style={{ animationDelay: '2s' }} />
          <circle cx="85%" cy="60%" r="5" fill="hsl(var(--secondary))" filter="url(#glow)" className="animate-pulse-glow" style={{ animationDelay: '0.3s' }} />
          <circle cx="35%" cy="80%" r="5" fill="hsl(var(--primary))" filter="url(#glow)" className="animate-pulse-glow" style={{ animationDelay: '0.8s' }} />
          <circle cx="65%" cy="80%" r="4" fill="hsl(var(--secondary))" filter="url(#glow)" className="animate-pulse-glow" style={{ animationDelay: '1.3s' }} />
          
          {/* Diagonal connector lines */}
          <line x1="15%" y1="20%" x2="35%" y2="40%" stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.2" />
          <line x1="65%" y1="40%" x2="85%" y2="60%" stroke="hsl(var(--secondary))" strokeWidth="1" opacity="0.2" />
          <line x1="35%" y1="40%" x2="15%" y2="60%" stroke="hsl(var(--primary))" strokeWidth="1" opacity="0.2" />
          <line x1="85%" y1="20%" x2="65%" y2="40%" stroke="hsl(var(--secondary))" strokeWidth="1" opacity="0.2" />
          
          {/* Corner circuit patterns with animation */}
          <path d="M 0 120 L 80 120 L 80 60 L 160 60" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" opacity="0.3" filter="url(#glow)" className="circuit-path-animate" />
          <path d="M 100% 80 L calc(100% - 80px) 80 L calc(100% - 80px) 140 L calc(100% - 180px) 140" stroke="hsl(var(--secondary))" strokeWidth="1.5" fill="none" opacity="0.3" filter="url(#glow)" className="circuit-path-animate-reverse" />
          
          {/* Bottom corner patterns */}
          <path d="M 0 calc(100% - 100px) L 100 calc(100% - 100px) L 100 calc(100% - 50px) L 200 calc(100% - 50px)" stroke="hsl(var(--secondary))" strokeWidth="1.5" fill="none" opacity="0.25" filter="url(#glow)" className="circuit-path-animate" style={{ animationDelay: '2s' }} />
          <path d="M 100% calc(100% - 120px) L calc(100% - 120px) calc(100% - 120px) L calc(100% - 120px) calc(100% - 60px)" stroke="hsl(var(--primary))" strokeWidth="1.5" fill="none" opacity="0.25" filter="url(#glow)" className="circuit-path-animate-reverse" style={{ animationDelay: '1s' }} />
        </svg>
        
        {/* Floating circuit elements with parallax */}
        <div 
          className="absolute top-[10%] left-[5%] w-32 h-32 opacity-20 transition-transform duration-100 ease-out"
          style={{ transform: floatingParallax1 }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full animate-float-slow">
            <path d="M10 50 H40 V20 H60 V50 H90" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" />
            <circle cx="40" cy="20" r="3" fill="hsl(var(--primary))" />
            <circle cx="60" cy="50" r="3" fill="hsl(var(--primary))" />
          </svg>
        </div>
        
        <div 
          className="absolute bottom-[15%] right-[8%] w-40 h-40 opacity-20 transition-transform duration-100 ease-out"
          style={{ transform: floatingParallax2 }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full animate-float-slow" style={{ animationDelay: '2s' }}>
            <path d="M10 30 H30 V70 H70 V30 H90" stroke="hsl(var(--secondary))" strokeWidth="2" fill="none" />
            <circle cx="30" cy="70" r="3" fill="hsl(var(--secondary))" />
            <circle cx="70" cy="30" r="3" fill="hsl(var(--secondary))" />
          </svg>
        </div>
        
        <div 
          className="absolute top-[60%] left-[10%] w-24 h-24 opacity-15 transition-transform duration-100 ease-out"
          style={{ transform: floatingParallax1 }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full animate-float-slow" style={{ animationDelay: '3s' }}>
            <path d="M20 50 H50 V20" stroke="hsl(var(--secondary))" strokeWidth="2" fill="none" />
            <circle cx="50" cy="20" r="3" fill="hsl(var(--secondary))" />
          </svg>
        </div>
        
        <div 
          className="absolute top-[25%] right-[15%] w-28 h-28 opacity-15 transition-transform duration-100 ease-out"
          style={{ transform: floatingParallax2 }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full animate-float-slow" style={{ animationDelay: '1.5s' }}>
            <path d="M80 50 H50 V80" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" />
            <circle cx="50" cy="80" r="3" fill="hsl(var(--primary))" />
          </svg>
        </div>
        
        {/* Gradient overlay for depth - enhanced for light mode */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background/95 dark:from-background/40 dark:via-transparent dark:to-background/90" />
      </div>

      {/* Animated Glowing Particles with parallax */}
      <div 
        className="absolute inset-0 overflow-hidden pointer-events-none transition-transform duration-100 ease-out"
        style={{ transform: particleParallax }}
      >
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

      {/* Content with parallax */}
      <div 
        className="container mx-auto px-4 py-32 relative z-10 transition-all duration-100 ease-out"
        style={{ 
          transform: `${contentParallax} scale(${contentScale})`,
          opacity: contentOpacity 
        }}
      >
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
