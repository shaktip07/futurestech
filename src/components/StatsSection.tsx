import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface StatData {
  value: number;
  label: string;
  icon: string;
}

const StatsSection = () => {
  const [students, setStudents] = useState(0);
  const [courses, setCourses] = useState(0);
  const [events, setEvents] = useState(0);
  const [trainers, setTrainers] = useState(0);
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const stats: StatData[] = [
    { value: students, label: "Students", icon: "👨‍🎓" },
    { value: courses, label: "Courses", icon: "📚" },
    { value: events, label: "Events", icon: "🎯" },
    { value: trainers, label: "Trainers", icon: "👨‍🏫" },
  ];

  const animateValue = (setter: (value: number) => void, end: number, duration = 2000) => {
    let start = 0;
    const increment = Math.ceil(end / (duration / 30));
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setter(start);
    }, 30);
  };

  useEffect(() => {
    if (isInView) {
      setTimeout(() => {
        animateValue(setStudents, 120, 2000);
        animateValue(setCourses, 20, 2000);
        animateValue(setEvents, 42, 2000);
        animateValue(setTrainers, 12, 2000);
      }, 300);
    }
  }, [isInView]);

  return (
    <section 
      ref={ref}
      className="py-20 bg-gradient-primary relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100, scale: 0.5 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 200
              }}
              className="text-center group"
            >
              <motion.div 
                className="glass rounded-2xl p-8 hover-lift group-hover:scale-105 transition-all duration-500"
                whileHover={{ 
                  boxShadow: "0 20px 40px rgba(34, 211, 238, 0.3)",
                  y: -10 
                }}
              >
                <motion.div
                  className="text-4xl mb-4"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                >
                  {stat.icon}
                </motion.div>
                
                <motion.h3 
                  className="text-4xl md:text-5xl font-black gradient-text mb-4"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.2 + 0.5,
                    type: "spring",
                    stiffness: 300
                  }}
                >
                  {stat.value}+
                </motion.h3>
                
                <motion.p 
                  className="text-foreground/80 font-semibold text-lg"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.8 }}
                >
                  {stat.label}
                </motion.p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;