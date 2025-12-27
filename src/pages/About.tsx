import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Target, 
  Eye, 
  Award, 
  Users, 
  GraduationCap, 
  Building2,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/tncs-logo.jpg";

const About = () => {
  const milestones = [
    { year: "2005", title: "Foundation", description: "TNCS established in Chennai with a vision to democratize computer education" },
    { year: "2010", title: "Expansion", description: "Expanded to 100+ centers across Tamil Nadu and neighboring states" },
    { year: "2015", title: "Recognition", description: "Received government recognition and ISO certification" },
    { year: "2020", title: "Digital Leap", description: "Launched online learning platform reaching 50,000+ students" },
    { year: "2024", title: "Pan India", description: "Now operating 500+ centers across India with 1 lakh+ alumni" },
  ];

  const values = [
    { icon: Target, title: "Quality Education", description: "Industry-relevant curriculum updated regularly" },
    { icon: Users, title: "Student First", description: "Personalized attention and support for every learner" },
    { icon: Award, title: "Excellence", description: "Commitment to highest standards in everything we do" },
    { icon: GraduationCap, title: "Career Success", description: "100% placement assistance for all students" },
  ];

  return (
    <>
      <Helmet>
        <title>About Us - TNCS Computer Education | Our Story & Mission</title>
        <meta name="description" content="Learn about TNCS Computer Education's journey since 2005. Discover our mission, vision, and commitment to quality computer education across India." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          {/* Hero Banner */}
          <section className="pt-40 pb-20 relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
            
            <div className="container mx-auto px-4 relative z-10">
              <div className="text-center">
                <span className="section-badge mb-4 inline-flex">
                  <Building2 className="w-4 h-4" />
                  About TNCS
                </span>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Trust Us To <span className="text-gradient">Success</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Empowering millions with quality computer education since 2005
                </p>
              </div>
            </div>
          </section>

          {/* About Content */}
          <section className="py-20">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Image */}
                <div className="relative">
                  <div className="glass-card p-8 relative z-10">
                    <img 
                      src={logo} 
                      alt="TNCS Logo" 
                      className="w-full max-w-sm mx-auto rounded-xl"
                    />
                  </div>
                  <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10" />
                </div>

                {/* Content */}
                <div>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                    India's Most Trusted <span className="text-primary">Computer Education</span> Institute
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    TNCS Computer Education Pvt. Ltd. was established in 2005 with a vision to 
                    provide world-class computer education accessible to everyone. Starting from 
                    a single center in Chennai, we have grown to become one of India's largest 
                    computer training networks.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    Our mission is to bridge the digital divide by offering affordable, 
                    industry-relevant courses that empower individuals with the skills needed 
                    to thrive in the digital economy.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      "500+ Centers Nationwide",
                      "50,000+ Trained Students",
                      "100+ Industry Partners",
                      "15+ Years Excellence"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-foreground">
                        <CheckCircle className="w-5 h-5 text-success" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Mission & Vision */}
          <section className="py-20 bg-card/50">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Mission */}
                <div className="glass-card p-8 group hover:border-primary/50">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To democratize quality computer education by making it accessible, affordable, 
                    and industry-relevant for every aspiring learner across India, empowering them 
                    with skills that lead to sustainable careers.
                  </p>
                </div>

                {/* Vision */}
                <div className="glass-card p-8 group hover:border-secondary/50">
                  <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Eye className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To be India's most trusted and widespread computer education network, 
                    reaching every corner of the nation and creating a digitally skilled 
                    workforce ready for the future of technology.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Timeline */}
          <section className="py-20">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Our <span className="text-gradient">Journey</span>
                </h2>
              </div>

              <div className="max-w-4xl mx-auto relative">
                {/* Timeline Line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

                {milestones.map((milestone, index) => (
                  <div 
                    key={index}
                    className={`relative flex items-center mb-8 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Content */}
                    <div className={`flex-1 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"} pl-12 md:pl-0`}>
                      <div className="glass-card p-6 inline-block">
                        <span className="text-primary font-heading font-bold text-2xl">{milestone.year}</span>
                        <h4 className="font-heading font-semibold text-lg text-foreground mt-2">{milestone.title}</h4>
                        <p className="text-muted-foreground text-sm mt-1">{milestone.description}</p>
                      </div>
                    </div>

                    {/* Dot */}
                    <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 z-10" />

                    {/* Spacer for other side */}
                    <div className="flex-1 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Values */}
          <section className="py-20 bg-card/50">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Our Core <span className="text-gradient">Values</span>
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {values.map((value, index) => (
                  <div key={index} className="glass-card p-6 text-center group">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-heading font-semibold text-lg text-foreground mb-2">{value.title}</h4>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-20">
            <div className="container mx-auto px-4 text-center">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                Ready to Join Our <span className="text-gradient">Success Story?</span>
              </h2>
              <Link to="/courses" className="btn-neon inline-flex items-center gap-2">
                Explore Courses
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default About;
