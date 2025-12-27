import { Link } from "react-router-dom";
import { Clock, BookOpen, Users, ArrowRight, Star } from "lucide-react";
import { useScrollAnimation, useStaggerAnimation, getAnimationClasses } from "@/hooks/useScrollAnimation";

const courses = [
  {
    id: 1,
    name: "DCA - Diploma in Computer Applications",
    duration: "12 Months",
    subjects: 8,
    students: 2500,
    fee: "₹15,000",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80",
    popular: true,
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
    popular: true,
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
    popular: false,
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
    popular: true,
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
    popular: false,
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
    popular: false,
  },
];

const CoursesSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: gridRef, isVisible: gridVisible, getStaggerDelay } = useStaggerAnimation(courses.length, { 
    threshold: 0.05,
    staggerDelay: 0.15 
  });
  const { ref: buttonRef, isVisible: buttonVisible } = useScrollAnimation({ threshold: 0.5 });

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div 
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 ${getAnimationClasses(headerVisible, "fade-up")}`}
        >
          <span className="section-badge mb-4 inline-flex">
            <BookOpen className="w-4 h-4" />
            Our Courses
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Industry-Ready <span className="text-gradient">Courses</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from our wide range of professional computer courses designed 
            to boost your career and skills
          </p>
        </div>

        {/* Courses Grid */}
        <div 
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {courses.map((course, index) => (
            <div
              key={course.id}
              className={`glass-card group overflow-hidden ${getAnimationClasses(gridVisible, "fade-up")}`}
              style={getStaggerDelay(index)}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                
                {/* Popular Badge */}
                {course.popular && (
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-neon-gradient text-primary-foreground">
                    Popular
                  </div>
                )}
                
                {/* Rating */}
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-lg bg-background/80 backdrop-blur-sm">
                  <Star className="w-4 h-4 text-warning fill-warning" />
                  <span className="text-sm font-medium text-foreground">{course.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading font-semibold text-lg text-foreground mb-4 line-clamp-2 group-hover:text-primary transition-colors">
                  {course.name}
                </h3>

                {/* Meta Info */}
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

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div>
                    <span className="text-muted-foreground text-sm">Starting at</span>
                    <div className="font-heading font-bold text-xl text-primary">{course.fee}</div>
                  </div>
                  <Link
                    to={`/courses/${course.id}`}
                    className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors group/link"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div 
          ref={buttonRef as React.RefObject<HTMLDivElement>}
          className={`text-center mt-12 ${getAnimationClasses(buttonVisible, "fade-up")}`}
        >
          <Link to="/courses" className="btn-neon inline-flex items-center gap-2">
            View All Courses
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
