import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  mobile: z.string().trim().min(10, "Invalid mobile number").max(15)
});

const JavaScriptCourseDetails = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isRegistered, setIsRegistered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [animatedSections, setAnimatedSections] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  const modules = [
    "JavaScript Fundamentals",
    "DOM Manipulation",
    "Asynchronous JavaScript",
    "ES6+ Features",
    "Introduction to React",
    "State Management with Redux",
    "Node.js and Express Basics",
    "Building Full-Stack Applications"
  ];

  const outcomes = [
    "Write clean, efficient JavaScript code",
    "Build interactive web applications",
    "Work with modern JS frameworks like React",
    "Understand full-stack JavaScript development",
    "Deploy web applications to production"
  ];

  const reviews = [
    { name: "Khushbu", comment: "Worth it for the price. Great course for beginners.", rating: 4.5 },
    { name: "Jay", comment: "Good course, but some topics could be more detailed.", rating: 4.0 }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setAnimatedSections((prev) => [...new Set([...prev, entry.target.id])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll("[data-animate]");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [isRegistered]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = formSchema.safeParse(formData);
    if (!validation.success) {
      toast({
        title: "Validation Error",
        description: validation.error.errors[0].message,
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsRegistered(true);
    setIsSubmitting(false);
    
    setTimeout(() => {
      toast({
        title: "Registration Successful!",
        description: "We'll contact you within 24 hours.",
      });
    }, 500);
  };

  if (isRegistered) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="text-center max-w-2xl"
        >
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-8xl mb-8"
          >
            🎉
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl font-bold text-white mb-6"
          >
            Registration Successful!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-white/90 mb-8 leading-relaxed"
          >
            Thank you for registering for <strong>JavaScript Mastery</strong>. 
            We have received your details and our team will contact you within 24 hours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Button
              size="lg"
              onClick={() => setIsRegistered(false)}
              className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6"
            >
              Back to Course Details
            </Button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed top-24 left-8 z-50"
      >
        <Button
          variant="outline"
          onClick={() => navigate("/courses")}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Courses
        </Button>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 py-32">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <motion.h1
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="gradient-text-primary">JavaScript</span> Mastery
          </motion.h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Master JavaScript and modern frameworks to build dynamic and interactive web applications. 
            Learn core programming concepts, asynchronous JS, and best coding practices for efficiency.
          </p>
        </motion.div>

        {/* Modules Section */}
        <motion.div
          id="modules-section"
          data-animate
          initial={{ opacity: 0, y: 100 }}
          animate={animatedSections.includes("modules-section") ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-12 mb-20 hover-lift"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Course <span className="gradient-text-primary">Modules</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                animate={
                  animatedSections.includes("modules-section")
                    ? { opacity: 1, scale: 1, rotateY: 0 }
                    : {}
                }
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, rotateZ: 3 }}
                className="bg-gradient-to-br from-primary to-accent text-white p-6 rounded-2xl text-center cursor-pointer group"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  className="text-4xl font-bold mb-3 opacity-80"
                >
                  {index + 1}
                </motion.div>
                <div className="text-lg font-semibold">{module}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Outcomes Section */}
        <motion.div
          id="outcomes-section"
          data-animate
          initial={{ opacity: 0, y: 100 }}
          animate={animatedSections.includes("outcomes-section") ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-12 mb-20 hover-lift"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Learning <span className="gradient-text-primary">Outcomes</span>
          </h2>

          <div className="space-y-6">
            {outcomes.map((outcome, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 100 }}
                animate={
                  animatedSections.includes("outcomes-section")
                    ? { opacity: 1, x: 0 }
                    : {}
                }
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ x: 30, scale: 1.03 }}
                className="bg-gradient-to-r from-accent to-secondary text-white p-6 rounded-2xl relative overflow-hidden group"
              >
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-3xl opacity-30"
                >
                  ✓
                </motion.div>
                <p className="text-lg font-semibold pr-16">{outcome}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Reviews Section */}
        <motion.div
          id="reviews-section"
          data-animate
          initial={{ opacity: 0, y: 100 }}
          animate={animatedSections.includes("reviews-section") ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-12 mb-20 hover-lift"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Student <span className="gradient-text-primary">Reviews</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                animate={
                  animatedSections.includes("reviews-section")
                    ? { opacity: 1, scale: 1, rotateY: 0 }
                    : {}
                }
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-primary/20 to-accent/20 p-8 rounded-2xl"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold">{review.name}</h3>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="flex items-center gap-1 text-accent font-bold text-lg"
                  >
                    <Star className="w-5 h-5 fill-current" />
                    {review.rating}/5
                  </motion.div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Registration Section */}
        <motion.div
          id="registration-section"
          data-animate
          initial={{ opacity: 0, y: 100 }}
          animate={animatedSections.includes("registration-section") ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-primary via-accent to-secondary rounded-3xl p-12 text-white"
        >
          <h3 className="text-4xl font-bold text-center mb-12">
            Start Your Journey Today
          </h3>

          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
            {[
              { label: "Full Name", name: "name", type: "text", placeholder: "Enter your full name" },
              { label: "Email Address", name: "email", type: "email", placeholder: "Enter your email" },
              { label: "Mobile Number", name: "mobile", type: "tel", placeholder: "Enter your mobile number" }
            ].map((field, index) => (
              <motion.div
                key={field.name}
                initial={{ opacity: 0, x: -50 }}
                animate={
                  animatedSections.includes("registration-section")
                    ? { opacity: 1, x: 0 }
                    : {}
                }
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Label className="text-white font-semibold mb-2 block text-lg">
                  {field.label}
                </Label>
                <Input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name as keyof typeof formData]}
                  onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                  placeholder={field.placeholder}
                  required
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white"
                />
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={
                animatedSections.includes("registration-section")
                  ? { opacity: 1, y: 0 }
                  : {}
              }
              transition={{ delay: 0.4 }}
            >
              <Button
                type="submit"
                disabled={isSubmitting}
                size="lg"
                className="w-full bg-white text-primary hover:bg-white/90 text-lg py-6"
              >
                <AnimatePresence mode="wait">
                  {isSubmitting ? (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-2"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full"
                      />
                      Enrolling...
                    </motion.span>
                  ) : (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      Enroll Now
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default JavaScriptCourseDetails;
