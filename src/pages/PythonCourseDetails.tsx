import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  mobile: z.string().trim().min(10, "Invalid mobile number").max(15)
});

const PythonCourseDetails = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  const sectionRefs = [useRef(null), useRef(null), useRef(null)];
  const isInView1 = useInView(sectionRefs[0], { amount: 0.3 });
  const isInView2 = useInView(sectionRefs[1], { amount: 0.3 });
  const isInView3 = useInView(sectionRefs[2], { amount: 0.3 });

  useEffect(() => {
    if (isInView1) setActiveSection(0);
    else if (isInView2) setActiveSection(1);
    else if (isInView3) setActiveSection(2);
  }, [isInView1, isInView2, isInView3]);

  const modules = [
    "Introduction to Python",
    "Variables and Data Types",
    "Control Flow",
    "Functions and Modules",
    "Object-Oriented Programming",
    "File Handling and Exceptions",
    "Working with APIs",
    "Introduction to Data Science with Python"
  ];

  const outcomes = [
    { emoji: "💪", text: "Write Python code confidently" },
    { emoji: "🧠", text: "Understand core programming concepts" },
    { emoji: "🚀", text: "Build simple Python applications" },
    { emoji: "🔧", text: "Work with external libraries and APIs" },
    { emoji: "🎓", text: "Prepare for more advanced Python topics" }
  ];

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
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Message Sent!",
      description: "We'll contact you soon.",
    });
    
    setIsSubmitting(false);
    setFormData({ name: "", email: "", mobile: "" });
  };

  const scrollToSection = (index: number) => {
    sectionRefs[index].current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl"
        />
      </div>

      {/* Navigation Dots */}
      <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
        {[0, 1, 2].map((dot) => (
          <motion.button
            key={dot}
            onClick={() => scrollToSection(dot)}
            whileHover={{ scale: 1.5 }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === dot ? "bg-primary scale-125" : "bg-primary/30"
            }`}
          />
        ))}
      </div>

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

      <div className="relative z-10 pt-20">
        {/* Hero Section */}
        <motion.section
          ref={sectionRefs[0]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-screen flex items-center justify-center px-6 py-20"
        >
          <div className="max-w-6xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-semibold mb-6 border border-accent/30"
              >
                🐍 Python for Beginners
              </motion.span>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Master <span className="gradient-text-primary">Python</span>
                <br />
                <span className="text-3xl md:text-5xl font-light text-muted-foreground">
                  From Zero to Hero
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass rounded-2xl p-8 max-w-3xl mx-auto mb-12"
            >
              <p className="text-xl text-foreground/80 leading-relaxed">
                Learn Python programming from scratch and build your first application. 
                This comprehensive course will take you from a beginner to a confident Python developer.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button
                size="lg"
                onClick={() => scrollToSection(1)}
                className="bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-lg px-8 py-6 hover-lift"
              >
                🚀 Start Learning Today
              </Button>
            </motion.div>
          </div>
        </motion.section>

        {/* Modules Section */}
        <motion.section
          ref={sectionRefs[1]}
          className="min-h-screen flex items-center justify-center px-6 py-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="max-w-6xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                📚 Course <span className="gradient-text-primary">Modules</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Modules List */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8"
              >
                <div className="space-y-4">
                  {modules.map((module, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ x: 10, scale: 1.02 }}
                      className="flex items-center p-4 bg-card/50 rounded-xl hover:bg-card transition-all cursor-pointer group"
                    >
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-sm mr-4 group-hover:scale-110 transition-transform"
                      >
                        {index + 1}
                      </motion.div>
                      <span className="text-foreground font-medium text-lg">{module}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8"
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">📞 Contact Us</h3>
                  <motion.a
                    href="tel:+918320056637"
                    whileHover={{ scale: 1.05 }}
                    className="text-2xl font-bold text-primary hover:text-accent transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-6 h-6" />
                    +91 8320056637
                  </motion.a>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {[
                    { label: "Name", name: "name", type: "text", placeholder: "Enter your name" },
                    { label: "Email id", name: "email", type: "email", placeholder: "Enter your email" },
                    { label: "Mobile Number", name: "mobile", type: "tel", placeholder: "Enter your mobile number" }
                  ].map((field, index) => (
                    <motion.div
                      key={field.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Label className="text-foreground font-medium mb-2 block">
                        {field.label}
                      </Label>
                      <Input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                        placeholder={field.placeholder}
                        required
                        className="glass border-primary/20 focus:border-primary"
                      />
                    </motion.div>
                  ))}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary"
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
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                          Sending...
                        </motion.span>
                      ) : (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          Send
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Outcomes Section */}
        <motion.section
          ref={sectionRefs[2]}
          className="min-h-screen flex items-center justify-center px-6 py-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                🎯 Learning <span className="gradient-text-primary">Outcomes</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-accent to-secondary mx-auto rounded-full" />
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {outcomes.map((outcome, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 200
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.05,
                    rotate: index % 2 === 0 ? 2 : -2
                  }}
                  className="glass rounded-2xl p-6 hover:bg-card/50 transition-all group"
                >
                  <motion.div
                    className="text-4xl mb-4"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {outcome.emoji}
                  </motion.div>
                  <h3 className="text-foreground text-lg font-semibold mb-2">
                    {outcome.text}
                  </h3>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                    className="h-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16"
            >
              <Button
                size="lg"
                onClick={() => scrollToSection(0)}
                className="bg-gradient-to-r from-accent to-secondary hover:from-secondary hover:to-accent text-lg px-8 py-6 hover-lift"
              >
                🐍 Enroll in Python Course
              </Button>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default PythonCourseDetails;
