import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Clock, Users, Target, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import course1 from "@/assets/course-1.jpg";
import course2 from "@/assets/course-2.jpg";
import course3 from "@/assets/course-3.jpg";
import course4 from "@/assets/course-4.jpg";
import course5 from "@/assets/course-5.jpg";
import course6 from "@/assets/course-6.jpg";
import course7 from "@/assets/course-7.jpg";
import course8 from "@/assets/course-8.jpg";
import course9 from "@/assets/course-9.jpg";
import course10 from "@/assets/course-10.jpg";

interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: string;
  students: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  icon: string;
}

const Courses = () => {
  const [activeCourse, setActiveCourse] = useState<number | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const courses: Course[] = [
    {
      id: 1,
      title: "Python for Beginners",
      description: "Learn Python programming from scratch and build your first application. This comprehensive course will take you from a beginner to a confident Python developer.",
      category: "Programming",
      duration: "8 weeks",
      students: "8,000+",
      level: "Beginner",
      icon: course1
    },
    {
      id: 2,
      title: "JavaScript Mastery",
      description: "Master JavaScript and modern frameworks to become a proficient web developer. This course covers everything from basic JS to advanced topics and popular frameworks.",
      category: "Web Development",
      duration: "10 weeks",
      students: "12,000+",
      level: "Intermediate",
      icon: course2
    },
    {
      id: 3,
      title: "Mastering DevOps: Automation, CI/CD & Cloud Integration",
      description: "In this course, you will learn DevOps principles, CI/CD, automation tools, and cloud infrastructure, equipping you to implement DevOps practices in your organization.",
      category: "DevOps",
      duration: "12 weeks",
      students: "5,000+",
      level: "Advanced",
      icon: course3
    },
    {
      id: 4,
      title: "Full Stack Developer",
      description: "Become a full-stack developer by mastering both frontend and backend technologies. Learn to build and deploy modern web applications from scratch.",
      category: "Full Stack",
      duration: "16 weeks",
      students: "15,000+",
      level: "Intermediate",
      icon: course4
    },
    {
      id: 5,
      title: "UI/UX Designer",
      description: "Master the art of UI/UX design and create stunning user interfaces. Learn design principles, tools, and workflows to become a professional designer.",
      category: "Design",
      duration: "12 weeks",
      students: "6,000+",
      level: "Beginner",
      icon: course5
    },
    {
      id: 6,
      title: "WordPress Development",
      description: "Learn to build and customize WordPress websites. This course covers themes, plugins, and advanced customization techniques.",
      category: "CMS",
      duration: "6 weeks",
      students: "4,000+",
      level: "Beginner",
      icon: course6
    },
    {
      id: 7,
      title: "Graphic Design Mastery",
      description: "Learn graphic design from scratch and create stunning visuals. This course covers design principles, tools, and techniques for print and digital media.",
      category: "Design",
      duration: "10 weeks",
      students: "7,000+",
      level: "Beginner",
      icon: course7
    },
    {
      id: 8,
      title: "Accounting for Foreign Businesses",
      description: "Learn the fundamentals of accounting for foreign businesses. This course covers international tax laws, financial reporting, and compliance.",
      category: "Finance",
      duration: "8 weeks",
      students: "2,000+",
      level: "Intermediate",
      icon: course8
    },
    {
      id: 9,
      title: "Accounting for National Businesses",
      description: "Master the essentials of accounting for national businesses. This course covers tax laws, financial reporting, and compliance for local businesses.",
      category: "Finance",
      duration: "6 weeks",
      students: "3,000+",
      level: "Beginner",
      icon: course9
    },
    {
      id: 10,
      title: "Import and Export Management",
      description: "Learn the essentials of import and export management. This course covers trade regulations, logistics, and supply chain management.",
      category: "Business",
      duration: "10 weeks",
      students: "1,500+",
      level: "Intermediate",
      icon: course10
    }
  ];

  const handleViewDetails = (courseId: number) => {
    setActiveCourse(courseId);
    const course = courses.find(c => c.id === courseId);
    
    setTimeout(() => {
      if (courseId === 1) {
        navigate('/courses/python-beginners');
      } else if (courseId === 2) {
        navigate('/courses/javascript-mastery');
      } else if (courseId === 3) {
        navigate('/courses/devops-mastery');
      } else if (courseId === 4) {
        navigate('/courses/fullstack-developer');
      } else if (courseId === 5) {
        navigate('/courses/uiux-designer');
      } else if (courseId === 6) {
        navigate('/courses/wordpress-development');
      } else if (courseId === 7) {
        navigate('/courses/graphic-design-mastery');
      } else if (courseId === 8) {
        navigate('/courses/accounting-foreign-business');
      } else if (courseId === 9) {
        navigate('/courses/accounting-national-business');
      } else if (courseId === 10) {
        navigate('/courses/import-export-management');
      } else {
        toast({
          title: "Course Details",
          description: `Course details for: ${course?.title} - Coming soon!`,
          duration: 3000,
        });
      }
      setActiveCourse(null);
    }, 500);
  };

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'beginner': return 'text-success';
      case 'intermediate': return 'text-accent';
      case 'advanced': return 'text-secondary';
      default: return 'text-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-primary">
      <Navbar />
      <div className="pt-20">
      {/* Hero Section */}
      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="py-20 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.div 
              className="inline-flex items-center gap-4 mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="h-px w-20 bg-accent"></div>
              <span className="text-accent font-bold text-sm tracking-widest uppercase">
                COURSES
              </span>
              <div className="h-px w-20 bg-accent"></div>
            </motion.div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-8">
              <span className="gradient-text-primary">Professional</span> Courses
            </h1>
          </div>

          <motion.div
            className="glass rounded-2xl p-8 lg:p-12 hover-lift"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-lg lg:text-xl text-foreground/80 leading-relaxed text-center">
              Unlock your potential and build a successful IT career with our comprehensive range of courses at Futures Tech, Surat. 
              We offer specialized training in high-demand fields like backend development, frontend development, cloud computing, 
              networking, and DevOps. Our expert-led programs are designed to equip you with the practical skills and industry 
              knowledge needed to excel in today's competitive tech landscape.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Courses Grid */}
      <section className="py-20 bg-gradient-secondary relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Our <span className="gradient-text-primary">Course</span> Catalog
            </h2>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
              Discover our comprehensive range of IT courses designed to help you build a successful career in technology.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 100, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 200
                }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="glass rounded-2xl p-8 h-full flex flex-col hover-lift group-hover:bg-white/15 transition-all duration-500">
                  {/* Course Icon & Category */}
                  <div className="flex items-center justify-between mb-6">
                    <motion.div 
                      className="w-20 h-20 rounded-xl overflow-hidden p-2 flex items-center justify-center"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.4 }}
                    >
                      <img 
                        src={course.icon} 
                        alt={course.title}
                        className="w-full h-full object-contain"
                      />
                    </motion.div>
                    <span className="text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                      {course.category}
                    </span>
                  </div>
                  
                  {/* Course Title */}
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors">
                    {course.title}
                  </h3>
                  
                  {/* Course Description */}
                  <p className="text-foreground/70 mb-6 leading-relaxed flex-grow">
                    {course.description}
                  </p>
                  
                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent mb-6"></div>
                  
                  {/* Course Meta */}
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-foreground/80">
                      <Clock className="w-4 h-4 text-accent" />
                      <span className="text-sm">{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-3 text-foreground/80">
                      <Users className="w-4 h-4 text-success" />
                      <span className="text-sm">{course.students} students</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Target className="w-4 h-4 text-secondary" />
                      <span className={`text-sm font-semibold ${getLevelColor(course.level)}`}>
                        {course.level}
                      </span>
                    </div>
                  </div>
                  
                  {/* View Details Button */}
                  <Button 
                    variant="default"
                    size="lg"
                    onClick={() => handleViewDetails(course.id)}
                    disabled={activeCourse === course.id}
                    className="w-full group-hover:scale-105 transition-transform bg-gradient-to-r from-primary to-primary-glow hover:from-primary-glow hover:to-accent"
                  >
                    <BookOpen className="w-4 h-4 mr-2" />
                    {activeCourse === course.id ? 'Loading...' : 'View Course Details'}
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-primary relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Ready to Start Your <span className="gradient-text-primary">Tech Journey?</span>
            </h2>
            <p className="text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have transformed their careers with our expert-led training programs.
            </p>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-accent to-secondary hover:from-secondary hover:to-accent text-white font-semibold px-8 py-4 text-lg hover-lift"
            >
              Get Started Today
            </Button>
          </motion.div>
        </div>
      </section>
      </div>
      <Footer />
    </div>
  );
};

export default Courses;