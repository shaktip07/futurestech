import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Code, Cloud, Container, RefreshCw, CheckCircle, Phone } from "lucide-react";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  mobile: z.string().trim().min(10, "Valid mobile number required").max(15)
});

const DevOpsCourseDetails = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const heroRef = useRef(null);
  const modulesRef = useRef(null);
  const outcomesRef = useRef(null);
  const reviewsRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isModulesInView = useInView(modulesRef, { once: true, margin: "-100px" });
  const isOutcomesInView = useInView(outcomesRef, { once: true, margin: "-100px" });
  const isReviewsInView = useInView(reviewsRef, { once: true, margin: "-100px" });

  const modules = [
    "Introduction to DevOps",
    "Version Control with Git and GitHub",
    "Continuous Integration and Delivery",
    "Infrastructure as Code with Terraform",
    "Containerization with Docker",
    "Orchestration with Kubernetes",
    "Monitoring and Logging in DevOps",
    "DevOps in the Cloud (AWS, Azure, GCP)",
    "Security in DevOps"
  ];

  const outcomes = [
    "Master the principles of DevOps",
    "Implement CI/CD pipelines using Jenkins and GitHub Actions",
    "Understand how to use Docker for containerization",
    "Manage Kubernetes clusters",
    "Write and manage Infrastructure as Code using Terraform",
    "Deploy applications on cloud platforms like AWS and Azure"
  ];

  const reviews = [
    {
      name: "Alice Cooper",
      text: "This course was amazing! It covered all the essential topics, and the hands-on labs were incredibly helpful. Highly recommend!"
    },
    {
      name: "Bob Smith",
      text: "Great course with in-depth explanations. The instructor did a fantastic job breaking down complex topics."
    },
    {
      name: "Charlie Johnson",
      text: "A solid introduction to DevOps. It gave me a good overview with detailed real-world examples."
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      formSchema.parse(formData);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Success!",
        description: "We'll contact you soon with course details.",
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

  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileMenuOpen(false);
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
          <nav className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate('/courses')}
              className="text-foreground hover:text-accent"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Courses
            </Button>

            <button
              className="lg:hidden text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-current transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`w-full h-0.5 bg-current transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-full h-0.5 bg-current transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>

            <div className={`${mobileMenuOpen ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row absolute lg:relative top-full left-0 right-0 lg:top-0 bg-background/95 lg:bg-transparent backdrop-blur-lg lg:backdrop-blur-none p-6 lg:p-0 gap-6 lg:gap-8 border-b lg:border-0 border-white/10`}>
              <button onClick={() => scrollToSection(heroRef)} className="text-foreground hover:text-accent transition-colors">Home</button>
              <button onClick={() => scrollToSection(modulesRef)} className="text-foreground hover:text-accent transition-colors">Modules</button>
              <button onClick={() => scrollToSection(outcomesRef)} className="text-foreground hover:text-accent transition-colors">Outcomes</button>
              <button onClick={() => scrollToSection(reviewsRef)} className="text-foreground hover:text-accent transition-colors">Reviews</button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <motion.span 
                className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-semibold mb-6 border border-accent/30"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                ∞ Advanced Course
              </motion.span>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
                Mastering <span className="gradient-text-primary">DevOps</span>
              </h1>
              
              <p className="text-xl text-foreground/80 mb-8 leading-relaxed">
                Learn DevOps principles, CI/CD, automation tools, and cloud infrastructure. Implement DevOps practices in your organization.
              </p>
              
              <Button 
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary"
                onClick={() => scrollToSection(modulesRef)}
              >
                Explore Course
              </Button>
            </motion.div>

            <motion.div 
              className="relative h-96"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.div
                className="absolute top-1/4 left-1/2 -translate-x-1/2 w-32 h-32 glass rounded-2xl flex items-center justify-center"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <RefreshCw className="w-16 h-16 text-accent" />
              </motion.div>
              
              <motion.div
                className="absolute top-1/2 left-1/4 w-24 h-24 glass rounded-2xl flex items-center justify-center"
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              >
                <Cloud className="w-12 h-12 text-primary" />
              </motion.div>
              
              <motion.div
                className="absolute top-1/3 right-1/4 w-20 h-20 glass rounded-2xl flex items-center justify-center"
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 2 }}
              >
                <Container className="w-10 h-10 text-success" />
              </motion.div>
            </motion.div>
          </div>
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
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isModulesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass rounded-xl p-6 hover-lift border-l-4 border-accent"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-accent font-bold">{index + 1}</span>
                  </div>
                  <h3 className="text-foreground font-semibold text-lg">{module}</h3>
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
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {outcomes.map((outcome, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={isOutcomesInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ x: 10 }}
                className="glass rounded-xl p-6 flex items-start gap-4 hover-lift"
              >
                <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                <p className="text-foreground text-lg">{outcome}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section ref={reviewsRef} className="py-20 bg-gradient-secondary">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isReviewsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Student <span className="gradient-text-primary">Reviews</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isReviewsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="glass rounded-xl p-8 hover-lift"
              >
                <div className="text-6xl text-accent/20 mb-4">"</div>
                <p className="text-foreground/80 mb-6 italic">{review.text}</p>
                <h4 className="text-accent font-bold text-lg">- {review.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto glass rounded-2xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Get Course <span className="gradient-text-primary">Details</span>
                </h2>
                <p className="text-foreground/80 mb-8 text-lg">
                  Contact us for more information about the course
                </p>
                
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

              <form onSubmit={handleSubmit} className="space-y-6">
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
                  className="w-full bg-gradient-to-r from-accent to-primary hover:from-primary hover:to-accent"
                  size="lg"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DevOpsCourseDetails;
