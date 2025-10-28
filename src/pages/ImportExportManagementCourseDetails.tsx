import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Ship, TrendingUp, Shield, CheckCircle, Phone, Award } from "lucide-react";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  mobile: z.string().trim().min(10, "Valid mobile number required").max(15)
});

const ImportExportManagementCourseDetails = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const heroRef = useRef(null);
  const modulesRef = useRef(null);
  const outcomesRef = useRef(null);
  const reviewsRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isModulesInView = useInView(modulesRef, { once: true, margin: "-100px" });
  const isOutcomesInView = useInView(outcomesRef, { once: true, margin: "-100px" });
  const isReviewsInView = useInView(reviewsRef, { once: true, margin: "-100px" });

  const modules = [
    "Introduction to International Trade",
    "Trade Regulations and Compliance",
    "Logistics and Supply Chain Management",
    "Customs and Documentation",
    "Risk Management in Trade",
    "Case Studies in Import/Export"
  ];

  const outcomes = [
    "Understand international trade regulations",
    "Manage logistics and supply chains",
    "Navigate customs and documentation",
    "Mitigate risks in trade",
    "Optimize import/export operations"
  ];

  const reviews = [
    { name: "Grace H.", rating: "5/5", comment: "Oliver is a fantastic instructor! This course is very practical and directly applicable to real-world import/export scenarios." },
    { name: "Henry W.", rating: "4/5", comment: "Good course with comprehensive coverage of trade fundamentals. Some advanced topics could be more detailed, but overall excellent value." }
  ];

  const features = [
    { icon: Ship, title: "Trade Mastery", desc: "Master import/export operations" },
    { icon: Award, title: "Industry Expert", desc: "Learn from trade professionals" },
    { icon: TrendingUp, title: "Business Growth", desc: "Scale your trade operations" },
    { icon: Shield, title: "Risk Management", desc: "Mitigate trade risks effectively" }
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
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-6 border border-primary/30"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              🚢 Professional Level
            </motion.span>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-foreground mb-6">
              Import & Export <span className="gradient-text-primary">Management</span>
            </h1>
            
            <motion.div
              className="glass rounded-2xl p-8 lg:p-12"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="text-xl lg:text-2xl text-foreground/80 leading-relaxed">
                Learn the essentials of import and export management. This course covers trade regulations, logistics, and supply chain management.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gradient-secondary">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="glass rounded-xl p-6 text-center hover-lift"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-foreground font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-foreground/70">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section ref={modulesRef} className="py-20">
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

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {modules.map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, rotate: -5 }}
                animate={isModulesInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
                whileHover={{ scale: 1.05 }}
                className="glass rounded-xl p-6 hover-lift border-l-4 border-primary"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>
                  <h3 className="text-foreground font-bold text-lg">{module}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes Section */}
      <section ref={outcomesRef} className="py-20 bg-gradient-secondary">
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
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isOutcomesInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ x: 10 }}
                className="glass rounded-xl p-6 flex items-start gap-4 hover-lift"
              >
                <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                <p className="text-foreground text-lg font-medium">{outcome}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section ref={reviewsRef} className="py-20">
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

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isReviewsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="glass rounded-xl p-6 hover-lift"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-foreground font-bold text-lg">{review.name}</h4>
                  <span className="text-accent font-semibold">⭐ {review.rating}</span>
                </div>
                <p className="text-foreground/70 italic">&ldquo;{review.comment}&rdquo;</p>
              </motion.div>
            ))}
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
                  Enroll in <span className="gradient-text-primary">Import/Export Course</span>
                </h2>
                <p className="text-foreground/80 mb-8 text-lg leading-relaxed">
                  Ready to master international trade? Contact us for more information.
                </p>
                
                <div className="flex items-center gap-4 p-4 bg-primary/10 rounded-xl border border-primary/20">
                  <Phone className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-foreground/60 text-sm">Call us</p>
                    <a href="tel:+918320056637" className="text-primary text-xl font-bold hover:underline">
                      +91 8320056637
                    </a>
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
                  className="w-full bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary"
                  size="lg"
                >
                  {isSubmitting ? 'Sending...' : 'Send'}
                </Button>
              </motion.form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ImportExportManagementCourseDetails;
