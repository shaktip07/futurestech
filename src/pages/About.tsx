import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StatsSection from "@/components/StatsSection";
import { CheckCircle } from "lucide-react";
import testimonial1 from "@/assets/testimonials-1.jpg";
import testimonial2 from "@/assets/testimonials-2.jpg";
import testimonial3 from "@/assets/testimonials-3.jpg";
import testimonial4 from "@/assets/testimonials-4.jpg";

const About = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    setTimeout(() => setVisible(true), 300);
  }, []);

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
                ABOUT US
              </span>
              <div className="h-px w-20 bg-accent"></div>
            </motion.div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-8">
              <span className="gradient-text-primary">Empowering</span> Future Tech Leaders
            </h1>
          </div>

          <motion.div
            className={`glass rounded-2xl p-8 lg:p-12 hover-lift ${visible ? "opacity-100" : "opacity-0"}`}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-lg lg:text-xl text-foreground/80 leading-relaxed text-center">
              Futures Tech is dedicated to empowering aspiring IT professionals by
              providing comprehensive, hands-on training and resources. We offer a
              diverse range of courses covering in-demand fields like backend
              development, frontend development, cloud computing, networking, and
              DevOps. Our unique approach blends expert-led instruction with
              practical, real-world projects, ensuring our students are not just
              learning theory but gaining the skills they need to excel in the
              industry.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Training Section */}
      <section className="py-20 bg-gradient-secondary relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                Unlock Your Potential with <br />
                <span className="gradient-text-primary">Expert-Led IT Training</span>
              </h2>
              <p className="text-lg text-accent italic">
                Gain the Skills and Confidence to Launch Your Tech Career
              </p>
              
              <div className="space-y-4">
                {[
                  "Hands-on, Practical Approach: Emphasizes real-world skills.",
                  "Community and Collaboration: Highlights the supportive environment.",
                  "Assures students they are learning in-demand skills."
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-6 h-6 text-success flex-shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass rounded-2xl overflow-hidden hover-lift">
                <img
                  src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg"
                  alt="Expert-led IT training at Futures Tech"
                  className="w-full h-80 lg:h-96 object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-primary relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              What Are <span className="gradient-text-primary">They Saying</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {[
              {
                name: "Krishan Gupta",
                role: "Frontend Developer",
                rating: 5,
                image: testimonial1,
                review: "I came to FuturesTech with some basic knowledge, but I was really looking to get the practical skills I needed to land a job. The instructors are amazing – they show you how to apply it in real-world scenarios."
              },
              {
                name: "Nikunj",
                role: "Backend Developer", 
                rating: 5,
                image: testimonial2,
                review: "Learning IT can be intimidating, but the environment at FuturesTech is so supportive. The instructors are patient and always willing to help."
              },
              {
                name: "Hardik",
                role: "DevOps Engineer",
                rating: 5,
                image: testimonial3,
                review: "I work full-time, so I needed a flexible training program. FuturesTech made it possible for me to learn without quitting my job."
              },
              {
                name: "Prakash",
                role: "Full Stack Developer",
                rating: 5,
                image: testimonial4,
                review: "The instructors at FuturesTech are true experts in their fields, bringing years of knowledge into the classroom."
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="glass rounded-2xl p-6 hover-lift group-hover:bg-white/15 transition-all duration-500 h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <motion.div
                      className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-accent/50"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                        {testimonial.name}
                      </h3>
                      <p className="text-success font-medium mb-2">{testimonial.role}</p>
                      <div className="flex items-center gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <span key={i} className="text-accent text-sm">⭐</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-foreground/80 leading-relaxed">{testimonial.review}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      </div>
      <Footer />
    </div>
  );
};

export default About;