import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { 
  ArrowLeft, 
  FileText, 
  Scale, 
  UserCheck, 
  BookOpen, 
  CreditCard, 
  AlertTriangle,
  RefreshCw,
  Ban,
  Gavel,
  Mail
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const sections = [
  {
    icon: UserCheck,
    title: "Acceptance of Terms",
    content: `By accessing or using TNCS Computer Education services, including our website, courses, and educational materials, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.

These terms apply to all visitors, students, franchise partners, and anyone who accesses our services. We reserve the right to update these terms at any time, and your continued use constitutes acceptance of any changes.`
  },
  {
    icon: BookOpen,
    title: "Educational Services",
    content: `TNCS Computer Education provides computer training courses, certification programs, and educational resources. Our services include:

• Classroom-based and online training programs
• Course materials and learning resources
• Assessments and examinations
• Certificates upon successful completion
• Placement assistance (where applicable)

Course content, schedules, and availability may vary by location and are subject to change. We strive to maintain high educational standards but do not guarantee specific outcomes or employment.`
  },
  {
    icon: CreditCard,
    title: "Fees and Payment",
    content: `Course fees must be paid according to the payment schedule agreed upon at enrollment. Our payment policies include:

• Fees are non-refundable unless otherwise specified
• Payment plans may be available for select courses
• All fees are exclusive of applicable taxes
• Late payments may result in access suspension
• Fee revisions will not affect ongoing enrollments

We accept various payment methods including cash, bank transfer, and digital payments at authorized centers.`
  },
  {
    icon: RefreshCw,
    title: "Refund Policy",
    content: `Our refund policy is designed to be fair to all parties:

• Full refund: Within 7 days of enrollment if no classes attended
• Partial refund: Pro-rata basis within first 30 days
• No refund: After 30 days or 25% course completion
• Transfer: Course transfer to another person may be permitted
• Medical/Emergency: Special consideration on case-by-case basis

Refund requests must be submitted in writing to your enrolled center. Processing time is typically 15-30 business days.`
  },
  {
    icon: Scale,
    title: "Student Responsibilities",
    content: `As a student, you agree to:

• Attend classes regularly and complete assignments
• Maintain academic integrity and avoid plagiarism
• Respect faculty, staff, and fellow students
• Follow center rules and code of conduct
• Keep login credentials confidential
• Not share or distribute course materials
• Provide accurate personal information

Violation of these responsibilities may result in disciplinary action, including dismissal without refund.`
  },
  {
    icon: FileText,
    title: "Intellectual Property",
    content: `All content provided through our services is protected by intellectual property laws:

• Course materials, videos, and resources are owned by TNCS
• You receive a limited, non-transferable license to use materials
• Recording, copying, or distributing content is prohibited
• TNCS trademarks and logos may not be used without permission
• Student work submitted for assessment becomes part of academic records

Unauthorized use of our intellectual property may result in legal action.`
  },
  {
    icon: AlertTriangle,
    title: "Limitation of Liability",
    content: `To the fullest extent permitted by law:

• TNCS is not liable for indirect or consequential damages
• Our liability is limited to fees paid for the specific course
• We do not guarantee employment or specific career outcomes
• Technical issues may occasionally affect online services
• We are not responsible for third-party content or services

We provide services "as is" and make no warranties beyond those expressly stated.`
  },
  {
    icon: Ban,
    title: "Prohibited Conduct",
    content: `The following activities are strictly prohibited:

• Cheating, plagiarism, or academic dishonesty
• Harassment or discrimination of any kind
• Unauthorized access to systems or accounts
• Sharing login credentials with others
• Commercial use of course materials
• Disrupting classes or online sessions
• Misrepresenting your identity or qualifications

Violations may result in immediate termination of enrollment without refund and may be reported to authorities.`
  },
  {
    icon: Gavel,
    title: "Dispute Resolution",
    content: `Any disputes arising from these terms shall be resolved as follows:

• Informal Resolution: Contact your center manager first
• Escalation: Disputes may be escalated to regional management
• Mediation: We encourage mediation before legal proceedings
• Jurisdiction: Courts of Chennai, Tamil Nadu shall have jurisdiction
• Governing Law: These terms are governed by Indian law

We encourage open communication and aim to resolve issues amicably whenever possible.`
  }
];

const TermsOfService = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service | TNCS Computer Education</title>
        <meta name="description" content="Read the terms and conditions for using TNCS Computer Education services. Understand your rights and responsibilities as a student or partner." />
      </Helmet>

      <Header />

      <main className="min-h-screen bg-background pt-36 pb-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 via-transparent to-transparent pointer-events-none" />
          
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-6">
                <Scale className="w-4 h-4" />
                Terms of Service
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
                Terms & <span className="text-gradient">Conditions</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Please read these Terms of Service carefully before using TNCS Computer Education services. 
                By enrolling in our courses or using our website, you agree to these terms.
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                Effective Date: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="max-w-4xl mb-12">
              <div className="bg-card border border-border/50 rounded-2xl p-6">
                <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
                  Quick Navigation
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {sections.map((section, index) => (
                    <a
                      key={index}
                      href={`#section-${index}`}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <section.icon className="w-4 h-4 text-primary" />
                      {section.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Content Sections */}
            <div className="max-w-4xl space-y-8">
              {sections.map((section, index) => (
                <div
                  key={index}
                  id={`section-${index}`}
                  className="group bg-card border border-border/50 rounded-2xl p-6 md:p-8 hover:border-secondary/30 transition-all duration-300 scroll-mt-40"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors">
                      <section.icon className="w-6 h-6 text-secondary" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
                        {index + 1}. {section.title}
                      </h2>
                      <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {section.content}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Contact Section */}
              <div className="bg-gradient-to-br from-secondary/10 via-card to-primary/10 border border-border/50 rounded-2xl p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-foreground mb-2">
                      Questions About These Terms?
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      If you have any questions about these Terms of Service, please contact us:
                    </p>
                    <div className="space-y-2 text-sm">
                      <p className="text-foreground">
                        <strong>Email:</strong>{" "}
                        <a href="mailto:legal@tncsindia.com" className="text-primary hover:underline">
                          legal@tncsindia.com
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

              {/* Related Links */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <Link
                  to="/privacy"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-card border border-border/50 rounded-xl text-foreground hover:border-primary/50 hover:text-primary transition-all"
                >
                  <FileText className="w-4 h-4" />
                  Privacy Policy
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default TermsOfService;
