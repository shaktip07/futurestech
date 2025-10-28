import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const features = [
    { icon: "👨‍🏫", title: "Expert Instructors" },
    { icon: "🔗", title: "Hands-On Learning" },
    { icon: "🎓", title: "Industry Certifications" },
    { icon: "⏳", title: "Flexible Scheduling" },
    { icon: "🔄", title: "Career Support" },
    { icon: "⭐", title: "Modern Facilities" },
    { icon: "🎥", title: "Online Resources" },
    { icon: "👥", title: "Community Network" },
    { icon: "📍", title: "Specialized Workshops" },
    { icon: "💻", title: "Online Learning" },
    { icon: "☀️", title: "In-Person Training" },
    { icon: "📡", title: "Corporate Training" },
  ];

  return (
    <section 
      id="features"
      ref={ref}
      className="py-20 bg-gradient-primary relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-accent rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 2 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our <span className="gradient-text-primary">Features</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Discover the comprehensive features that make Futurestech the perfect choice for your learning journey
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100, scale: 0.5 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 200
              }}
              whileHover={{ 
                scale: 1.1, 
                y: -10,
                transition: { type: "spring", stiffness: 400 }
              }}
              className="group cursor-pointer"
            >
              <div className="glass rounded-2xl p-6 text-center hover-lift group-hover:bg-white/20 transition-all duration-500">
                <motion.div
                  className="text-4xl mb-4"
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    delay: index * 0.2,
                    ease: "easeInOut"
                  }}
                >
                  {feature.icon}
                </motion.div>
                
                <h3 className="text-foreground font-semibold text-sm group-hover:text-accent transition-colors">
                  {feature.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 w-4 h-4 bg-accent/30 rounded-full"
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-20 right-10 w-6 h-6 bg-success/30 rounded-full"
          animate={{
            y: [0, 20, 0],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>
    </section>
  );
};

export default FeaturesSection;