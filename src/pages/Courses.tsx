import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Helmet } from "react-helmet-async";
import { Clock, BookOpen, Users, ArrowRight, Star, Search, X, GraduationCap, Award, Briefcase, CheckCircle2, Calendar, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const allCourses = [
  {
    id: 1,
    name: "DCA - Diploma in Computer Applications",
    duration: "12 Months",
    subjects: 8,
    students: 2500,
    fee: "₹15,000",
    feeNum: 15000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80",
    category: "Diploma",
    popular: true,
    description: "Comprehensive foundation course covering MS Office, Internet, and basic programming",
    fullDescription: "The Diploma in Computer Applications (DCA) is a comprehensive program designed to provide students with a solid foundation in computer applications. This course covers essential software tools and programming concepts that are crucial for various IT and office-based careers.",
    syllabus: [
      "Computer Fundamentals & Operating Systems",
      "MS Word - Document Processing",
      "MS Excel - Spreadsheets & Data Analysis",
      "MS PowerPoint - Presentations",
      "Internet & Email Communication",
      "Basic HTML & Web Concepts",
      "Introduction to Programming",
      "Database Fundamentals"
    ],
    careers: ["Data Entry Operator", "Computer Operator", "Office Assistant", "Front Desk Executive"],
    eligibility: "10th Pass or equivalent",
    certification: "Industry-recognized DCA Certificate",
    batchTimings: ["Morning: 9 AM - 12 PM", "Afternoon: 2 PM - 5 PM", "Evening: 6 PM - 9 PM"]
  },
  {
    id: 2,
    name: "ADCA - Advanced Diploma in Computer Applications",
    duration: "18 Months",
    subjects: 12,
    students: 1800,
    fee: "₹22,000",
    feeNum: 22000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80",
    category: "Diploma",
    popular: true,
    description: "Advanced course with programming, web development, and database management",
    fullDescription: "The Advanced Diploma in Computer Applications (ADCA) is an extended program that builds upon the DCA curriculum. It provides in-depth knowledge of programming, web development, and database management, preparing students for advanced IT roles.",
    syllabus: [
      "All DCA Subjects",
      "C Programming Language",
      "C++ Object-Oriented Programming",
      "Web Development (HTML, CSS, JavaScript)",
      "Database Management (SQL)",
      "Tally with GST",
      "Advanced Excel & Data Analysis",
      "Project Work & Internship"
    ],
    careers: ["Junior Developer", "Web Designer", "Database Administrator", "IT Support Specialist"],
    eligibility: "12th Pass or equivalent",
    certification: "Industry-recognized ADCA Certificate",
    batchTimings: ["Morning: 9 AM - 12 PM", "Afternoon: 2 PM - 5 PM", "Evening: 6 PM - 9 PM"]
  },
  {
    id: 3,
    name: "Tally Prime with GST",
    duration: "6 Months",
    subjects: 5,
    students: 3200,
    fee: "₹8,000",
    feeNum: 8000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
    category: "Accounting",
    popular: false,
    description: "Master accounting software with GST compliance and inventory management",
    fullDescription: "This comprehensive Tally course covers everything from basic accounting to advanced GST compliance. Students learn to manage complete business accounting, inventory, payroll, and statutory compliance using Tally Prime software.",
    syllabus: [
      "Accounting Fundamentals",
      "Tally Prime Interface & Navigation",
      "Ledger & Group Creation",
      "Voucher Entry & Management",
      "GST Configuration & Returns",
      "Inventory Management",
      "Payroll Management",
      "Financial Reports & Analysis"
    ],
    careers: ["Accountant", "Tally Operator", "GST Practitioner", "Accounts Executive"],
    eligibility: "10th Pass or equivalent",
    certification: "Tally Certified Professional",
    batchTimings: ["Morning: 10 AM - 12 PM", "Evening: 5 PM - 7 PM"]
  },
  {
    id: 4,
    name: "Web Development Full Stack",
    duration: "12 Months",
    subjects: 10,
    students: 1500,
    fee: "₹35,000",
    feeNum: 35000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&q=80",
    category: "Programming",
    popular: true,
    description: "Complete web development with HTML, CSS, JavaScript, React, Node.js",
    fullDescription: "Become a complete Full Stack Web Developer with our comprehensive program. Learn frontend and backend technologies, work on real-world projects, and build a portfolio that showcases your skills to potential employers.",
    syllabus: [
      "HTML5 & Semantic Markup",
      "CSS3, Flexbox & Grid",
      "JavaScript ES6+ Fundamentals",
      "React.js Framework",
      "Node.js & Express.js",
      "MongoDB Database",
      "REST API Development",
      "Git & Version Control",
      "Deployment & DevOps Basics",
      "Capstone Project"
    ],
    careers: ["Frontend Developer", "Backend Developer", "Full Stack Developer", "Web Application Developer"],
    eligibility: "12th Pass with basic computer knowledge",
    certification: "Full Stack Web Development Certificate",
    batchTimings: ["Morning: 9 AM - 1 PM", "Evening: 5 PM - 9 PM"]
  },
  {
    id: 5,
    name: "Python Programming",
    duration: "6 Months",
    subjects: 6,
    students: 2100,
    fee: "₹12,000",
    feeNum: 12000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&q=80",
    category: "Programming",
    popular: false,
    description: "Learn Python from basics to advanced with real-world projects",
    fullDescription: "Python is one of the most in-demand programming languages. This course takes you from Python basics to advanced concepts, with hands-on projects in automation, data analysis, and web development.",
    syllabus: [
      "Python Fundamentals & Syntax",
      "Data Types & Data Structures",
      "Functions & Modules",
      "Object-Oriented Programming",
      "File Handling & Exception Handling",
      "Libraries: NumPy, Pandas, Matplotlib",
      "Web Scraping & Automation",
      "Mini Projects"
    ],
    careers: ["Python Developer", "Automation Engineer", "Data Analyst", "Backend Developer"],
    eligibility: "12th Pass",
    certification: "Python Programming Certificate",
    batchTimings: ["Morning: 10 AM - 12 PM", "Evening: 6 PM - 8 PM"]
  },
  {
    id: 6,
    name: "MS Office Professional",
    duration: "3 Months",
    subjects: 4,
    students: 4500,
    fee: "₹5,000",
    feeNum: 5000,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
    category: "Basic",
    popular: false,
    description: "Master Word, Excel, PowerPoint, and Outlook for office productivity",
    fullDescription: "Essential training for anyone looking to master Microsoft Office tools. This course covers all major Office applications with practical exercises focused on real workplace scenarios.",
    syllabus: [
      "MS Word: Document Formatting & Templates",
      "MS Word: Mail Merge & References",
      "MS Excel: Formulas & Functions",
      "MS Excel: Charts, Pivot Tables & Data Analysis",
      "MS PowerPoint: Professional Presentations",
      "MS Outlook: Email & Calendar Management",
      "Integration Between Office Apps"
    ],
    careers: ["Office Administrator", "Executive Assistant", "Data Entry Specialist", "Administrative Coordinator"],
    eligibility: "10th Pass",
    certification: "MS Office Professional Certificate",
    batchTimings: ["Morning: 10 AM - 12 PM", "Afternoon: 2 PM - 4 PM", "Evening: 5 PM - 7 PM"]
  },
  {
    id: 7,
    name: "Data Science with Python",
    duration: "9 Months",
    subjects: 8,
    students: 900,
    fee: "₹40,000",
    feeNum: 40000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
    category: "Programming",
    popular: true,
    description: "Data analysis, machine learning, and visualization with Python",
    fullDescription: "Dive into the world of Data Science with our comprehensive program. Learn to analyze data, build machine learning models, and create compelling visualizations. Perfect for those looking to enter the high-demand field of data science.",
    syllabus: [
      "Python for Data Science",
      "Statistics & Probability",
      "Data Analysis with Pandas",
      "Data Visualization (Matplotlib, Seaborn)",
      "Machine Learning Fundamentals",
      "Supervised & Unsupervised Learning",
      "Deep Learning Introduction",
      "Capstone Data Science Project"
    ],
    careers: ["Data Scientist", "Data Analyst", "ML Engineer", "Business Intelligence Analyst"],
    eligibility: "Graduate with basic math knowledge",
    certification: "Data Science Professional Certificate",
    batchTimings: ["Morning: 9 AM - 1 PM", "Weekend: Saturday-Sunday 10 AM - 2 PM"]
  },
  {
    id: 8,
    name: "Digital Marketing",
    duration: "6 Months",
    subjects: 7,
    students: 1200,
    fee: "₹18,000",
    feeNum: 18000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
    category: "Marketing",
    popular: false,
    description: "SEO, SEM, Social Media Marketing, Content Marketing, Analytics",
    fullDescription: "Learn the complete digital marketing ecosystem. From SEO to social media, paid advertising to content marketing, this course covers all aspects of digital marketing with hands-on campaigns and real-world projects.",
    syllabus: [
      "Digital Marketing Fundamentals",
      "Search Engine Optimization (SEO)",
      "Search Engine Marketing (Google Ads)",
      "Social Media Marketing",
      "Content Marketing Strategy",
      "Email Marketing",
      "Google Analytics & Reporting",
      "Live Campaign Management"
    ],
    careers: ["Digital Marketing Executive", "SEO Specialist", "Social Media Manager", "Content Strategist"],
    eligibility: "12th Pass",
    certification: "Digital Marketing Professional Certificate",
    batchTimings: ["Morning: 10 AM - 12 PM", "Evening: 6 PM - 8 PM"]
  },
  {
    id: 9,
    name: "Graphic Design",
    duration: "6 Months",
    subjects: 5,
    students: 1100,
    fee: "₹15,000",
    feeNum: 15000,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&q=80",
    category: "Design",
    popular: false,
    description: "Photoshop, Illustrator, CorelDraw for professional graphics",
    fullDescription: "Unleash your creativity with our comprehensive Graphic Design course. Master industry-standard tools like Adobe Photoshop, Illustrator, and CorelDraw while building a professional portfolio.",
    syllabus: [
      "Design Fundamentals & Color Theory",
      "Adobe Photoshop: Photo Editing & Manipulation",
      "Adobe Illustrator: Vector Graphics",
      "CorelDRAW: Print Design",
      "Logo & Brand Identity Design",
      "Social Media Graphics",
      "Print & Digital Design Projects",
      "Portfolio Development"
    ],
    careers: ["Graphic Designer", "Visual Designer", "Brand Designer", "UI Designer"],
    eligibility: "10th Pass with creative aptitude",
    certification: "Graphic Design Professional Certificate",
    batchTimings: ["Morning: 10 AM - 1 PM", "Evening: 5 PM - 8 PM"]
  },
];

const categories = ["All", "Diploma", "Programming", "Accounting", "Marketing", "Design", "Basic"];

interface Course {
  id: number;
  name: string;
  duration: string;
  subjects: number;
  students: number;
  fee: string;
  feeNum: number;
  rating: number;
  image: string;
  category: string;
  popular: boolean;
  description: string;
  fullDescription: string;
  syllabus: string[];
  careers: string[];
  eligibility: string;
  certification: string;
  batchTimings: string[];
}

const Courses = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleViewDetails = (course: Course) => {
    setSelectedCourse(course);
    setDetailsOpen(true);
  };

  const handleEnrollNow = (courseId: number) => {
    // Navigate to admission page with course pre-selected
    navigate(`/admission?course=${courseId}`);
  };

  return (
    <>
      <Helmet>
        <title>Courses - TNCS Computer Education | Computer Training Programs</title>
        <meta name="description" content="Explore our wide range of computer courses including DCA, ADCA, Web Development, Python, Tally, and more. Industry-recognized certifications with placement support." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          {/* Hero Banner */}
          <section className="pt-40 pb-20 relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
            
            <div className="container mx-auto px-4 relative z-10">
              <div className="text-center">
                <span className="section-badge mb-4 inline-flex">
                  <BookOpen className="w-4 h-4" />
                  Our Courses
                </span>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Industry-Ready <span className="text-gradient">Courses</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Choose from our comprehensive range of professional computer courses
                </p>
              </div>
            </div>
          </section>

          {/* Filters */}
          <section className="py-8 bg-card/50 border-y border-border/30">
            <div className="container mx-auto px-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                {/* Search */}
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        selectedCategory === cat
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Courses Grid */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <div key={course.id} className="glass-card group overflow-hidden">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => handleViewDetails(course)}>
                      <img
                        src={course.image}
                        alt={course.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                      
                      {course.popular && (
                        <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-neon-gradient text-primary-foreground">
                          Popular
                        </div>
                      )}
                      
                      <div className="absolute top-4 right-4 px-2 py-1 rounded-lg bg-background/80 backdrop-blur-sm text-xs font-medium text-muted-foreground">
                        {course.category}
                      </div>
                      
                      <div className="absolute bottom-4 right-4 flex items-center gap-1 px-2 py-1 rounded-lg bg-background/80 backdrop-blur-sm">
                        <Star className="w-4 h-4 text-warning fill-warning" />
                        <span className="text-sm font-medium text-foreground">{course.rating}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 
                        className="font-heading font-semibold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors cursor-pointer"
                        onClick={() => handleViewDetails(course)}
                      >
                        {course.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {course.description}
                      </p>

                      <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-primary" />
                          {course.duration}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4 text-primary" />
                          {course.subjects} Subjects
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-primary" />
                          {course.students.toLocaleString()}+
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border/50">
                        <div>
                          <span className="text-muted-foreground text-sm">Starting at</span>
                          <div className="font-heading font-bold text-xl text-primary">{course.fee}</div>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewDetails(course)}
                            className="text-xs"
                          >
                            Details
                          </Button>
                          <Button 
                            size="sm"
                            onClick={() => handleEnrollNow(course.id)}
                            className="btn-neon text-xs"
                          >
                            Enroll Now
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredCourses.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg">No courses found matching your criteria.</p>
                </div>
              )}
            </div>
          </section>
        </main>
        
        <Footer />

        {/* Course Details Modal */}
        <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
            {selectedCourse && (
              <>
                <DialogHeader>
                  <div className="relative h-56 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-lg">
                    <img 
                      src={selectedCourse.image} 
                      alt={selectedCourse.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                    <div className="absolute bottom-4 left-6 right-6">
                      <div className="flex items-center gap-2 mb-2">
                        {selectedCourse.popular && (
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neon-gradient text-primary-foreground">
                            Popular Course
                          </span>
                        )}
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary/20 text-secondary border border-secondary/30">
                          {selectedCourse.category}
                        </span>
                      </div>
                      <DialogTitle className="text-2xl md:text-3xl font-bold text-foreground">
                        {selectedCourse.name}
                      </DialogTitle>
                    </div>
                  </div>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-center">
                      <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-bold text-foreground">{selectedCourse.duration}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/20 text-center">
                      <BookOpen className="w-6 h-6 text-secondary mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Subjects</p>
                      <p className="font-bold text-foreground">{selectedCourse.subjects}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-success/10 border border-success/20 text-center">
                      <Users className="w-6 h-6 text-success mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Enrolled</p>
                      <p className="font-bold text-foreground">{selectedCourse.students.toLocaleString()}+</p>
                    </div>
                    <div className="p-4 rounded-xl bg-warning/10 border border-warning/20 text-center">
                      <Star className="w-6 h-6 text-warning mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Rating</p>
                      <p className="font-bold text-foreground">{selectedCourse.rating}/5</p>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-2 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-primary" />
                      About This Course
                    </h3>
                    <p className="text-muted-foreground">{selectedCourse.fullDescription}</p>
                  </div>

                  {/* Syllabus */}
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-primary" />
                      Course Syllabus
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {selectedCourse.syllabus.map((item, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 rounded-lg bg-muted/30">
                          <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                          <span className="text-sm text-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Career Opportunities */}
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-primary" />
                      Career Opportunities
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCourse.careers.map((career, index) => (
                        <span key={index} className="px-3 py-1.5 rounded-full text-sm bg-primary/10 text-primary border border-primary/20">
                          {career}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-card border border-border">
                      <h4 className="font-medium text-foreground mb-1 flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-primary" />
                        Eligibility
                      </h4>
                      <p className="text-sm text-muted-foreground">{selectedCourse.eligibility}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-card border border-border">
                      <h4 className="font-medium text-foreground mb-1 flex items-center gap-2">
                        <Award className="w-4 h-4 text-primary" />
                        Certification
                      </h4>
                      <p className="text-sm text-muted-foreground">{selectedCourse.certification}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-card border border-border">
                      <h4 className="font-medium text-foreground mb-1 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        Batch Timings
                      </h4>
                      <div className="text-sm text-muted-foreground">
                        {selectedCourse.batchTimings.map((timing, index) => (
                          <p key={index}>{timing}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Fee & Enroll */}
                  <div className="p-6 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                      <div>
                        <p className="text-muted-foreground mb-1">Course Fee</p>
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-6 h-6 text-primary" />
                          <span className="text-3xl font-bold text-foreground">{selectedCourse.fee}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">EMI options available</p>
                      </div>
                      <div className="flex gap-3">
                        <Button 
                          variant="outline" 
                          onClick={() => setDetailsOpen(false)}
                        >
                          Close
                        </Button>
                        <Button 
                          onClick={() => {
                            setDetailsOpen(false);
                            handleEnrollNow(selectedCourse.id);
                          }}
                          className="btn-neon gap-2"
                        >
                          Enroll Now
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
};

export default Courses;
