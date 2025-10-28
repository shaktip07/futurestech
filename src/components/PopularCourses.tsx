import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Clock, Users, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import popularCourse1 from "@/assets/popular-course-1.jpg";
import popularCourse2 from "@/assets/popular-course-2.jpg";
import popularCourse3 from "@/assets/popular-course-3.jpg";

interface Course {
  id: number;
  title: string;
  desc: string;
  weeks: number;
  students: string;
  level: string;
  logo: string;
}

const PopularCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const navigate = useNavigate();

  const fetchCourses = (): Promise<Course[]> =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            title: "Python for Beginners",
            desc: "Learn Python from scratch and build your first application. Go from beginner to confident developer.",
            weeks: 8,
            students: "8,000+",
            level: "Beginner",
            logo: popularCourse1,
          },
          {
            id: 2,
            title: "JavaScript Mastery",
            desc: "Master modern JavaScript and frameworks. From fundamentals to advanced topics and patterns.",
            weeks: 10,
            students: "12,000+",
            level: "Intermediate",
            logo: popularCourse2,
          },
          {
            id: 3,
            title: "DevOps Automation & Integration",
            desc: "Learn DevOps principles, CI/CD, automation tools and cloud infrastructure to implement best practices.",
            weeks: 12,
            students: "5,000+",
            level: "Advanced",
            logo: popularCourse3,
          },
        ]);
      }, 700);
    });

  useEffect(() => {
    if (isInView) {
      fetchCourses().then((data) => {
        setCourses(data);
        setLoaded(true);
      });
    }
  }, [isInView]);

  const handleEnroll = () => {
    navigate("/courses");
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
    <section 
      id="courses"
      ref={ref}
      className="py-20 bg-gradient-secondary relative overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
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
          
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            <span className="gradient-text-primary">Popular</span> Courses
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loaded ? (
            courses.map((course, index) => (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 100, scale: 0.8 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2 + 0.3,
                  type: "spring",
                  stiffness: 200
                }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="glass rounded-2xl p-8 h-full flex flex-col hover-lift group-hover:bg-white/15 transition-all duration-500">
                  {/* Course Logo */}
                  <motion.div 
                    className="w-20 h-20 mb-6 mx-auto rounded-xl overflow-hidden flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.4 }}
                  >
                    <img 
                      src={course.logo} 
                      alt={course.title}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>
                  
                  {/* Course Title */}
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors">
                    {course.title}
                  </h3>
                  
                  {/* Course Description */}
                  <p className="text-foreground/70 mb-6 leading-relaxed flex-grow">
                    {course.desc}
                  </p>
                  
                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent mb-6"></div>
                  
                  {/* Course Meta */}
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-foreground/80">
                      <Clock className="w-5 h-5 text-accent" />
                      <span>{course.weeks} weeks</span>
                    </div>
                    <div className="flex items-center gap-3 text-foreground/80">
                      <Users className="w-5 h-5 text-success" />
                      <span>{course.students} students</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Target className="w-5 h-5 text-secondary" />
                      <span className={`font-semibold ${getLevelColor(course.level)}`}>
                        {course.level}
                      </span>
                    </div>
                  </div>
                  
                  {/* Enroll Button */}
                  <Button 
                    variant="tech"
                    size="lg"
                    onClick={handleEnroll}
                    className="w-full group-hover:scale-105 transition-transform"
                  >
                    ENROLL NOW →
                  </Button>
                </div>
              </motion.article>
            ))
          ) : (
            // Loading skeleton
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="glass rounded-2xl p-8 h-96">
                <div className="animate-pulse space-y-4">
                  <div className="w-16 h-16 bg-white/10 rounded-full mx-auto"></div>
                  <div className="h-6 bg-white/10 rounded"></div>
                  <div className="h-4 bg-white/10 rounded w-3/4"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-white/10 rounded"></div>
                    <div className="h-3 bg-white/10 rounded"></div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default PopularCourses;