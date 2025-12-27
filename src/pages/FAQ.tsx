import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, GraduationCap, CreditCard, Clock, Award, Users } from "lucide-react";

const faqCategories = [
  {
    title: "Courses & Programs",
    icon: GraduationCap,
    faqs: [
      {
        question: "What courses do you offer?",
        answer: "We offer a wide range of computer courses including MS-CIT, Tally with GST, Advanced Excel, DTP & Graphic Design, Web Development, Programming Languages (C, C++, Java, Python), Hardware & Networking, and Digital Marketing. Each course is designed to provide practical, industry-relevant skills."
      },
      {
        question: "What is the duration of each course?",
        answer: "Course durations vary based on the program. MS-CIT is typically 3 months, Tally with GST is 2-3 months, DTP & Graphic Design is 3-4 months, and programming courses range from 2-6 months depending on the depth of coverage. We also offer customized duration options based on student needs."
      },
      {
        question: "Do you provide study materials?",
        answer: "Yes, all enrolled students receive comprehensive study materials including printed notes, digital resources, practice exercises, and access to our online learning portal. These materials are included in the course fee."
      },
      {
        question: "Are the courses suitable for beginners?",
        answer: "Absolutely! Our courses are designed for all skill levels. We start from the basics and progressively advance to more complex topics. Our experienced instructors ensure that every student, regardless of their prior knowledge, can follow along and learn effectively."
      },
    ]
  },
  {
    title: "Enrollment & Admission",
    icon: Users,
    faqs: [
      {
        question: "How do I enroll in a course?",
        answer: "You can enroll by visiting any of our centers, calling our helpline, or filling out the online enquiry form on our website. Our counselors will guide you through the admission process and help you choose the right course based on your goals."
      },
      {
        question: "What are the eligibility criteria?",
        answer: "Eligibility varies by course. Most basic courses require 10th pass qualification. For advanced courses like programming or web development, 12th pass or graduation may be preferred. We evaluate each application individually to ensure the best learning outcome."
      },
      {
        question: "Can I join in the middle of a batch?",
        answer: "While we recommend joining at the start of a new batch for the best learning experience, we do accommodate late joiners when possible. Extra sessions may be arranged to help you catch up with the ongoing batch."
      },
      {
        question: "Is there an age limit for enrollment?",
        answer: "No, there is no age limit. We welcome students of all ages - from school students to working professionals and senior citizens. Learning has no age barrier at TNCS Computer Education."
      },
    ]
  },
  {
    title: "Fees & Payment",
    icon: CreditCard,
    faqs: [
      {
        question: "What are the course fees?",
        answer: "Course fees vary depending on the program and duration. We offer competitive pricing with various payment options. Please contact our nearest center or fill out an enquiry form for detailed fee structure of your preferred course."
      },
      {
        question: "Do you offer installment payment options?",
        answer: "Yes, we offer flexible installment plans to make education accessible to everyone. You can pay in 2-3 installments depending on the course duration. Please discuss payment options with our counselors during enrollment."
      },
      {
        question: "Is there any refund policy?",
        answer: "Yes, we have a fair refund policy. If you need to withdraw within the first week of joining, you are eligible for a partial refund minus administrative charges. After the first week, refunds are processed on a case-by-case basis."
      },
      {
        question: "Are there any discounts available?",
        answer: "We offer various discounts including early bird discounts, group enrollment discounts, and special rates for students and senior citizens. We also have seasonal offers during admission periods. Contact us to know about current offers."
      },
    ]
  },
  {
    title: "Schedule & Timings",
    icon: Clock,
    faqs: [
      {
        question: "What are the batch timings?",
        answer: "We offer flexible batch timings to accommodate different schedules: Morning batches (9 AM - 12 PM), Afternoon batches (12 PM - 3 PM), Evening batches (5 PM - 8 PM), and Weekend batches for working professionals."
      },
      {
        question: "How many days per week are classes held?",
        answer: "Regular batches have classes 5-6 days a week for 2-3 hours daily. Weekend batches typically have longer sessions on Saturdays and Sundays. The schedule is designed to ensure adequate practice time."
      },
      {
        question: "Can I change my batch timing after enrollment?",
        answer: "Yes, batch changes are possible subject to availability. If you need to switch to a different timing due to work or personal commitments, please inform our center coordinator at least one week in advance."
      },
      {
        question: "What if I miss a class?",
        answer: "We understand that occasional absences are unavoidable. You can attend the same topic in another batch or request a makeup session. We also provide recorded sessions and notes for missed classes whenever possible."
      },
    ]
  },
  {
    title: "Certification & Placement",
    icon: Award,
    faqs: [
      {
        question: "Will I receive a certificate after completing the course?",
        answer: "Yes, upon successful completion of the course and passing the final assessment, you will receive an official TNCS Computer Education certificate. For government-recognized courses like MS-CIT, you will receive the respective official certification."
      },
      {
        question: "Are your certificates recognized by employers?",
        answer: "Yes, our certificates are widely recognized across industries. TNCS Computer Education has been providing quality computer education since 1998, and our alumni are working in reputed organizations across Maharashtra and beyond."
      },
      {
        question: "Do you provide placement assistance?",
        answer: "Yes, we offer placement assistance to deserving candidates. This includes resume building, interview preparation, and connecting students with our network of employer partners. While we don't guarantee placement, we actively support your job search."
      },
      {
        question: "Can I verify my certificate online?",
        answer: "Yes, all our certificates can be verified online through our website's certificate verification portal. Employers and institutions can verify the authenticity of certificates using the unique certificate number."
      },
    ]
  },
];

const FAQ = () => {
  return (
    <>
      <Helmet>
        <title>FAQ - TNCS Computer Education | Frequently Asked Questions</title>
        <meta
          name="description"
          content="Find answers to frequently asked questions about TNCS Computer Education courses, enrollment, fees, schedules, and certification. Get all the information you need."
        />
        <meta name="keywords" content="FAQ, computer courses questions, TNCS enrollment, course fees, certification, placement" />
      </Helmet>

      <Header />

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                <HelpCircle className="w-5 h-5" />
                <span className="font-medium">Got Questions?</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-lg text-muted-foreground">
                Find answers to common questions about our courses, enrollment process, 
                fees, and more. Can't find what you're looking for? Contact us!
              </p>
            </motion.div>
          </div>
        </section>

        {/* FAQ Categories */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              {faqCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-card rounded-2xl border border-border/50 p-6 md:p-8 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">{category.title}</h2>
                  </div>

                  <Accordion type="single" collapsible className="space-y-3">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`${category.title}-${faqIndex}`}
                        className="border border-border/30 rounded-xl px-4 data-[state=open]:bg-muted/30"
                      >
                        <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </motion.div>
              ))}
            </div>

            {/* Contact CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto mt-16 text-center"
            >
              <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 rounded-2xl p-8 md:p-12 border border-border/50">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Still Have Questions?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                  Our team is here to help! Reach out to us and we'll get back to you as soon as possible.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors"
                  >
                    Contact Us
                  </a>
                  <a
                    href="/enquiry"
                    className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-xl font-medium hover:bg-secondary/90 transition-colors"
                  >
                    Submit Enquiry
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default FAQ;
