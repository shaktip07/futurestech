import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Users, Award, TrendingUp, Star, Building } from "lucide-react";
import JobAssuredCourses from "@/components/JobAssuredCourses";
import placement1 from "@/assets/placement1.png";
import placement2 from "@/assets/placement2.png";
import placement3 from "@/assets/placement3.png";
import placement4 from "@/assets/placement4.png";
import placement5 from "@/assets/placement5.png";
import placement6 from "@/assets/placement6.png";
import placement7 from "@/assets/placement7.png";
import placement8 from "@/assets/placement8.png";
import placement9 from "@/assets/placement9.png";
import placement10 from "@/assets/placement10.png";
import placement11 from "@/assets/placement11.png";
import placement12 from "@/assets/placement12.png";
import placement13 from "@/assets/placement13.png";
import placement14 from "@/assets/placement14.png";
import placement15 from "@/assets/placement15.png";
import placement16 from "@/assets/placement16.png";
import placement17 from "@/assets/placement17.png";

const Placement = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const jobAssuredCourses = [
    "Web Designing & Development",
    "Java Full Stack Development", 
    "Python Full Stack Development",
    "AWS Cloud Computing",
    "Digital Marketing Training",
    "Cyber Security Training",
    "SEO Optimization",
    "HR Training",
    "Cloud Computing Training"
  ];

  const features = [
    "10 Guaranteed Interviews",
    "Resume Prep by Experts", 
    "Assured Job Placement",
    "Delivered by Senior Professionals",
    "Monthly EMI Available",
    "Guaranteed Offer in 3 months",
    "Attend Free Demo Class",
    "1-1 Career Guidance with CEO"
  ];

  const companies = [
    { name: "Wipro", logo: placement1 },
    { name: "TCS", logo: placement2 },
    { name: "Systrogen", logo: placement3 },
    { name: "Google", logo: placement4 },
    { name: "Amazon", logo: placement5 },
    { name: "Systrogen", logo: placement6 },
    { name: "Accenture", logo: placement7 },
    { name: "Cognizant", logo: placement8 },
    { name: "Oracle", logo: placement9 },
    { name: "Cognizant", logo: placement10 },
    { name: "Honeywell", logo: placement11 },
    { name: "Infotech", logo: placement12 },
    { name: "Cisco", logo: placement13 },
    { name: "Dropbox", logo: placement14 },
    { name: "Adobe", logo: placement15 },
    { name: "Microsoft", logo: placement16 },
    { name: "HCL", logo: placement17 }
  ];

  const reviews = [
    { name: "Priyanka", course: "AWS", review: "I have done AWS associate solution architect..." },
    { name: "Prateik", course: "AWS", review: "It's a great AWS training..." },
    { name: "P N Das", course: "VMware", review: "Good classes. It was indeed..." },
    { name: "Rohan", course: "Azure", review: "The training was very useful..." },
    { name: "Simran", course: "GCP", review: "Excellent course content..." },
    { name: "Amit", course: "AWS", review: "Great learning experience..." }
  ];

  const benefits = [
    "Increase Your Employability: Taking a job-oriented course can increase your employability by providing you with the skills and knowledge required by employers.",
    "Stay Competitive: In today's job market, it is important to stay competitive. Job-oriented courses help you stay up-to-date with the latest trends and technologies.",
    "Quick Learning: These courses are designed to provide quick learning with hands-on training, helping you grasp concepts faster.",
    "Specialization: They allow you to specialize in a particular skill or technology, making you stand out from others.",
    "Career Growth: These courses can help in your career growth by preparing you for promotions or better job opportunities."
  ];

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
                PLACEMENT
              </span>
              <div className="h-px w-20 bg-accent"></div>
            </motion.div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-8">
              <span className="gradient-text-primary">100% Job</span> Guarantee
            </h1>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
              Get guaranteed job placement with our industry-focused training programs designed to make you industry-ready.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Job Assured Courses */}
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
              Job <span className="gradient-text-primary">Assured</span> Courses
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobAssuredCourses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="glass rounded-xl p-6 hover-lift group-hover:bg-white/15 transition-all duration-500 flex items-center gap-4">
                  <CheckCircle className="w-6 h-6 text-success flex-shrink-0" />
                  <span className="text-foreground group-hover:text-accent transition-colors font-medium">
                    {course}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Features */}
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
              Job Oriented <span className="gradient-text-primary">Features</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="glass rounded-xl p-6 hover-lift group-hover:bg-white/15 transition-all duration-500 text-center h-full">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/30 transition-colors">
                    <Star className="w-6 h-6 text-accent" />
                  </div>
                  <span className="text-foreground group-hover:text-accent transition-colors font-medium">
                    {feature}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Companies Section */}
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
              Our Alumni <span className="gradient-text-primary">Working In</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 items-center">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="glass rounded-xl p-4 hover-lift group-hover:bg-white/15 transition-all duration-500 flex items-center justify-center h-20">
                  <img 
                    src={company.logo} 
                    alt={`${company.name} logo`}
                    className="max-w-20 max-h-12 object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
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
              Course <span className="gradient-text-primary">Reviews</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="glass rounded-2xl p-6 hover-lift group-hover:bg-white/15 transition-all duration-500 text-center h-full">
                  <div className="flex justify-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-accent fill-current" />
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {review.name}
                  </h3>
                  <p className="text-success font-medium mb-4">{review.course}</p>
                  <p className="text-foreground/80 leading-relaxed">{review.review}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-secondary relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-8">
                Why Choose Our <span className="gradient-text-primary">Placement</span> Courses?
              </h2>
              <p className="text-lg text-foreground/80 mb-8">
                Our job-assured training programs are designed to make students industry-ready. 
                From technical skills to interview prep, we cover everything to ensure you land 
                your dream job.
              </p>
              <Button 
                size="lg"
                className="bg-gradient-to-r from-accent to-secondary hover:from-secondary hover:to-accent text-white font-semibold px-8 py-4 text-lg hover-lift"
              >
                Start Your Journey
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-5 h-5 text-accent" />
                  </div>
                  <p className="text-foreground/80 leading-relaxed">{benefit}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Job Assured Courses Component */}
      <JobAssuredCourses />
      </div>
      <Footer />
    </div>
  );
};

export default Placement;