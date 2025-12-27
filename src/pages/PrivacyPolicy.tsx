import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Shield, Lock, Eye, Users, Server, Mail, FileText } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const sections = [
  {
    icon: FileText,
    title: "Information We Collect",
    content: `We collect information you provide directly to us, such as when you create an account, enroll in courses, fill out forms, or contact us. This may include:
    
• Personal identification information (name, email address, phone number)
• Educational background and qualifications
• Payment and billing information
• Communication preferences
• Course progress and certification data`
  },
  {
    icon: Eye,
    title: "How We Use Your Information",
    content: `We use the information we collect to:

• Provide, maintain, and improve our educational services
• Process enrollments and manage student accounts
• Send transactional emails and important updates
• Respond to your comments, questions, and requests
• Send promotional communications (with your consent)
• Monitor and analyze trends, usage, and activities
• Detect, investigate, and prevent fraudulent transactions`
  },
  {
    icon: Users,
    title: "Information Sharing",
    content: `We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:

• With franchise centers to facilitate your enrollment and course delivery
• With service providers who assist in our operations
• To comply with legal obligations or protect our rights
• With your consent or at your direction
• In connection with a merger, acquisition, or sale of assets`
  },
  {
    icon: Lock,
    title: "Data Security",
    content: `We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:

• Encryption of data in transit and at rest
• Regular security assessments and audits
• Access controls and authentication mechanisms
• Employee training on data protection practices`
  },
  {
    icon: Server,
    title: "Data Retention",
    content: `We retain your personal information for as long as necessary to fulfill the purposes for which it was collected, including:

• Active student records: Duration of enrollment plus 7 years
• Certificate verification data: Indefinitely for verification purposes
• Marketing preferences: Until you opt out
• Transaction records: As required by applicable laws`
  },
  {
    icon: Shield,
    title: "Your Rights",
    content: `You have the following rights regarding your personal information:

• Access: Request a copy of your personal data
• Correction: Request correction of inaccurate data
• Deletion: Request deletion of your data (subject to legal requirements)
• Portability: Request transfer of your data
• Opt-out: Unsubscribe from marketing communications
• Withdraw consent: Where processing is based on consent`
  }
];

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | TNCS Computer Education</title>
        <meta name="description" content="Learn how TNCS Computer Education collects, uses, and protects your personal information. Your privacy is our priority." />
      </Helmet>

      <Header />

      <main className="min-h-screen bg-background pt-36 pb-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
          
          <div className="container mx-auto px-4 relative z-10">
            {/* Back Link */}
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>

            {/* Header */}
            <div className="max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Shield className="w-4 h-4" />
                Privacy Policy
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
                Your Privacy <span className="text-gradient">Matters to Us</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                This Privacy Policy explains how TNCS Computer Education ("we", "us", or "our") collects, uses, 
                and protects your personal information when you use our services.
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>

            {/* Content Sections */}
            <div className="max-w-4xl space-y-8">
              {sections.map((section, index) => (
                <div
                  key={index}
                  className="group bg-card border border-border/50 rounded-2xl p-6 md:p-8 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <section.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
                        {section.title}
                      </h2>
                      <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {section.content}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Cookies Section */}
              <div className="bg-card border border-border/50 rounded-2xl p-6 md:p-8">
                <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
                  Cookies and Tracking Technologies
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use cookies and similar tracking technologies to collect and track information about your 
                  browsing activities. You can control cookies through your browser settings and other tools.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Types of cookies we use:
                </p>
                <ul className="mt-3 space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Essential cookies for site functionality
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    Analytics cookies to understand usage
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success" />
                    Preference cookies to remember your settings
                  </li>
                </ul>
              </div>

              {/* Contact Section */}
              <div className="bg-gradient-to-br from-primary/10 via-card to-secondary/10 border border-border/50 rounded-2xl p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-foreground mb-2">
                      Contact Us
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      If you have any questions about this Privacy Policy or our data practices, 
                      please contact our Data Protection Officer:
                    </p>
                    <div className="space-y-2 text-sm">
                      <p className="text-foreground">
                        <strong>Email:</strong>{" "}
                        <a href="mailto:privacy@tncsindia.com" className="text-primary hover:underline">
                          privacy@tncsindia.com
                        </a>
                      </p>
                      <p className="text-foreground">
                        <strong>Phone:</strong>{" "}
                        <a href="tel:+919876543210" className="text-primary hover:underline">
                          +91 98765 43210
                        </a>
                      </p>
                      <p className="text-foreground">
                        <strong>Address:</strong> 123 Tech Park, IT Hub Road, Chennai - 600001, Tamil Nadu
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Updates Notice */}
              <p className="text-sm text-muted-foreground text-center py-4">
                We may update this Privacy Policy from time to time. We will notify you of any changes 
                by posting the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;
