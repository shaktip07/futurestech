import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Users, BookOpen, Award } from "lucide-react";

const CourseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleLearnMore = () => {
    const featuresSection = document.getElementById('features');
    featuresSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const features = [
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: "Expert Instructors, Real-World Experience",
      description: "Learn from industry veterans with years of practical experience. Our instructors bring real-world insights and cutting-edge knowledge to the classroom."
    },
    {
      icon: <Award className="w-8 h-8 text-success" />,
      title: "Comprehensive Curriculum, Certifications",
      description: "Our meticulously crafted curriculum covers the latest technologies. Gain the skills you need and earn valuable certifications that boost your career prospects."
    },
    {
      icon: <BookOpen className="w-8 h-8 text-secondary" />,
      title: "Flexible Learning, Personalized Support",
      description: "Choose from flexible learning options, including online and in-person. Benefit from personalized mentorship and ongoing support to ensure your success."
    }
  ];

  return (
    <section 
      ref={ref}
      className="py-20 bg-gradient-secondary relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Main Content Box */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-1"
          >
            <div className="bg-success rounded-2xl p-8 glass-strong hover-lift">
              <motion.h2 
                className="text-3xl font-bold text-white mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Why Choose Futurestech for Your IT Training?
              </motion.h2>
              
              <motion.p 
                className="text-white/90 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                At Futurestech, we go beyond theory. We provide comprehensive IT
                training that equips you with the practical skills and industry
                certifications you need to excel in today's competitive tech
                landscape. Our flexible learning options, personalized mentorship,
                and commitment to your success make us the ideal partner for your IT
                career journey.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={handleLearnMore}
                  className="bg-white text-success border-white hover:bg-white/90 group"
                >
                  Learn More 
                  <motion.span
                    className="ml-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Features Grid */}
          <div className="lg:col-span-2">
            <div className="grid gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 100 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                  className="glass rounded-xl p-8 hover-lift group"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start space-x-6">
                    <motion.div 
                      className="flex-shrink-0 p-3 rounded-lg bg-white/10"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {feature.icon}
                    </motion.div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-foreground/70 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseSection;