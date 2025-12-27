import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Helmet } from "react-helmet-async";
import { Clock, BookOpen, Users, ArrowRight, Star, Search, Filter } from "lucide-react";
import { Link } from "react-router-dom";

const allCourses = [
  {
    id: 1,
    name: "DCA - Diploma in Computer Applications",
    duration: "12 Months",
    subjects: 8,
    students: 2500,
    fee: "₹15,000",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80",
    category: "Diploma",
    popular: true,
    description: "Comprehensive foundation course covering MS Office, Internet, and basic programming",
  },
  {
    id: 2,
    name: "ADCA - Advanced Diploma in Computer Applications",
    duration: "18 Months",
    subjects: 12,
    students: 1800,
    fee: "₹22,000",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80",
    category: "Diploma",
    popular: true,
    description: "Advanced course with programming, web development, and database management",
  },
  {
    id: 3,
    name: "Tally Prime with GST",
    duration: "6 Months",
    subjects: 5,
    students: 3200,
    fee: "₹8,000",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
    category: "Accounting",
    popular: false,
    description: "Master accounting software with GST compliance and inventory management",
  },
  {
    id: 4,
    name: "Web Development Full Stack",
    duration: "12 Months",
    subjects: 10,
    students: 1500,
    fee: "₹35,000",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&q=80",
    category: "Programming",
    popular: true,
    description: "Complete web development with HTML, CSS, JavaScript, React, Node.js",
  },
  {
    id: 5,
    name: "Python Programming",
    duration: "6 Months",
    subjects: 6,
    students: 2100,
    fee: "₹12,000",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&q=80",
    category: "Programming",
    popular: false,
    description: "Learn Python from basics to advanced with real-world projects",
  },
  {
    id: 6,
    name: "MS Office Professional",
    duration: "3 Months",
    subjects: 4,
    students: 4500,
    fee: "₹5,000",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
    category: "Basic",
    popular: false,
    description: "Master Word, Excel, PowerPoint, and Outlook for office productivity",
  },
  {
    id: 7,
    name: "Data Science with Python",
    duration: "9 Months",
    subjects: 8,
    students: 900,
    fee: "₹40,000",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
    category: "Programming",
    popular: true,
    description: "Data analysis, machine learning, and visualization with Python",
  },
  {
    id: 8,
    name: "Digital Marketing",
    duration: "6 Months",
    subjects: 7,
    students: 1200,
    fee: "₹18,000",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
    category: "Marketing",
    popular: false,
    description: "SEO, SEM, Social Media Marketing, Content Marketing, Analytics",
  },
  {
    id: 9,
    name: "Graphic Design",
    duration: "6 Months",
    subjects: 5,
    students: 1100,
    fee: "₹15,000",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&q=80",
    category: "Design",
    popular: false,
    description: "Photoshop, Illustrator, CorelDraw for professional graphics",
  },
];

const categories = ["All", "Diploma", "Programming", "Accounting", "Marketing", "Design", "Basic"];

const Courses = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
                    <div className="relative h-48 overflow-hidden">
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
                      <h3 className="font-heading font-semibold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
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
                        <button className="btn-neon text-sm px-4 py-2">
                          Enroll Now
                        </button>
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
      </div>
    </>
  );
};

export default Courses;
