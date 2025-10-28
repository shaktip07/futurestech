import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Code, Database, Globe, CheckCircle, Phone, Layers } from "lucide-react";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  mobile: z.string().trim().min(10, "Valid mobile number required").max(15)
});

const FullStackDeveloperCourseDetails = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const heroRef = useRef(null);
  const modulesRef = useRef(null);                                                                                                                                                                                                                                                                                                                                                                                
  const outcomesRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isModulesInView = useInView(modulesRef, { once: true, margin: "-100px" });
  const isOutcomesInView = useInView(outcomesRef, { once: true, margin: "-100px" });

  const modules = [
    "HTML, CSS, and JavaScript Fundamentals",
    "React for Frontend Development",
    "Node.js and Express for Backend Development",
    "Database Management with MongoDB",
    "RESTful APIs and GraphQL",
    "Authentication and Authorization",
    "Deploying Applications with Docker and Kubernetes",
    "Testing and Debugging"
  ];

  const outcomes = [
    "Build full-stack web applications",
    "Understand frontend and backend integration",
    "Work with databases and APIs",
    "Deploy applications to production",
    "Write clean and maintainable code"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      formSchema.parse(formData);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Success!",
        description: "Thank you for your interest! We will contact you soon.",
        duration: 5000,
      });
      
      setFormData({ name: '', email: '', mobile: '' });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Validation Error",
          description: error.errors[0].message,
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-primary">
      {/* Header */}
      <motion.header 
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-6 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/courses')}
            className="text-foreground hover:text-accent"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Courses
          </Button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              className="inline-block px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm font-semibold mb-6 border border-secondary/30"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              🚀 Intermediate Level
            </motion.span>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-foreground mb-6">
              Full Stack <span className="gradient-text-primary">Developer</span>
            </h1>
            
            <motion.div
              className="glass rounded-2xl p-8 lg:p-12"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="text-xl lg:text-2xl text-foreground/80 leading-relaxed">
                Become a full-stack developer by mastering both frontend and backend technologies. 
                Learn to build and deploy modern web applications from scratch.
              </p>
            </motion.div>

            {/* Floating Tech Icons */}
            <div className="relative h-48 mt-12">
              <motion.div
                className="absolute top-0 left-1/4 w-20 h-20 glass rounded-2xl flex items-center justify-center"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Code className="w-10 h-10 text-primary" />
              </motion.div>
              
              <motion.div
                className="absolute top-8 right-1/4 w-24 h-24 glass rounded-2xl flex items-center justify-center"
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              >
                <Database className="w-12 h-12 text-secondary" />
              </motion.div>
              
              <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-28 glass rounded-2xl flex items-center justify-center"
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 2 }}
              >
                <Globe className="w-14 h-14 text-accent" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modules Section */}
      <section ref={modulesRef} className="py-20 bg-gradient-secondary">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isModulesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Course <span className="gradient-text-primary">Modules</span>
            </h2>
            <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
              Master both frontend and backend with our comprehensive curriculum
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {modules.map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotate: -5 }}
                animate={isModulesInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                className="glass rounded-xl p-8 hover-lift relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                
                <div className="relative flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0 group-hover:rotate-12 transition-transform">
                    <Layers className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-accent text-sm font-bold mb-2">Module {index + 1}</div>
                    <h3 className="text-foreground font-bold text-lg">{module}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes Section */}
      <section ref={outcomesRef} className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isOutcomesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Learning <span className="gradient-text-primary">Outcomes</span>
            </h2>
            <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
              What you'll achieve after completing this course
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {outcomes.map((outcome, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isOutcomesInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15, type: "spring" }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass rounded-xl p-6 hover-lift"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-success/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-6 h-6 text-success" />
                    </div>
                    <p className="text-foreground text-lg font-medium">{outcome}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto glass rounded-2xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Ready to Start Your <span className="gradient-text-primary">Journey?</span>
                </h2>
                <p className="text-foreground/80 mb-8 text-lg leading-relaxed">
                  Contact us today to learn more about the Full Stack Developer course and how it can transform your career.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-accent/10 rounded-xl border border-accent/20">
                    <Phone className="w-8 h-8 text-accent" />
                    <div>
                      <p className="text-foreground/60 text-sm">Call us</p>
                      <a href="tel:+918320056637" className="text-accent text-xl font-bold hover:underline">
                        +91 8320056637
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.form 
                onSubmit={handleSubmit} 
                className="space-y-6"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div>
                  <Label htmlFor="name" className="text-foreground mb-2">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    required
                    className="bg-background/50 border-white/20"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-foreground mb-2">Email Id</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    required
                    className="bg-background/50 border-white/20"
                  />
                </div>

                <div>
                  <Label htmlFor="mobile" className="text-foreground mb-2">Mobile Number</Label>
                  <Input
                    id="mobile"
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    placeholder="Enter your mobile number"
                    required
                    className="bg-background/50 border-white/20"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-secondary to-accent hover:from-accent hover:to-secondary"
                  size="lg"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </motion.form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FullStackDeveloperCourseDetails;
