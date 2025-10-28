import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Send, Clock, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We'll get back to you soon!",
        duration: 5000,
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: "401, 4th Floor, Ambience Complex, Commerce Six Rd, Ahmedabad, Gujarat 380009",
      color: "text-accent"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "8320056637",
      color: "text-success"
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "info@futurestech.in",
      color: "text-secondary"
    },
    {
      icon: Clock,
      title: "Working Hours",
      content: "Mon - Sat: 9:00 AM - 7:00 PM",
      color: "text-primary-glow"
    }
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
                CONTACT US
              </span>
              <div className="h-px w-20 bg-accent"></div>
            </motion.div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-8">
              Get In <span className="gradient-text-primary">Touch</span>
            </h1>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
              Ready to take the next step in your IT career? We're here to answer your questions 
              and guide you on your learning journey. Located in the heart of Surat, Futures Tech 
              is committed to providing personalized support and guidance.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Google Map */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="w-full h-[350px] md:h-[450px] relative overflow-hidden rounded-none">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.417776978946!2d72.55936407507785!3d23.032815115225076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f29f9b3e1f%3A0x5e7d63d3bba3c28a!2sCommerce%20Six%20Rd%2C%20Navrangpura%2C%20Ahmedabad%2C%20Gujarat%20380009!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            title="Futures Tech Location Map"
            className="filter sepia-[25%] hue-rotate-180 saturate-150"
          ></iframe>
        </div>
      </motion.section>

      {/* Contact Info + Form */}
      <section className="py-20 bg-gradient-secondary relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Contact <span className="gradient-text-primary">Information</span>
                </h2>
                <p className="text-lg text-foreground/80">
                  Get in touch with us through any of the following channels. We're here to help you succeed.
                </p>
              </div>

              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="glass rounded-xl p-6 hover-lift group-hover:bg-white/15 transition-all duration-500">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 ${info.color} bg-current/10 rounded-full flex items-center justify-center flex-shrink-0`}>
                        <info.icon className={`w-6 h-6 ${info.color}`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                          {info.title}
                        </h3>
                        <p className="text-foreground/80">{info.content}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="glass rounded-2xl p-8 hover-lift">
                <div className="flex items-center gap-3 mb-8">
                  <MessageSquare className="w-8 h-8 text-accent" />
                  <h2 className="text-2xl font-bold text-foreground">
                    Send us a <span className="gradient-text-primary">Message</span>
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Your Name *
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your name"
                        required
                        className="w-full bg-background/50 border-white/20 focus:border-accent text-foreground placeholder:text-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Your Email *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        required
                        className="w-full bg-background/50 border-white/20 focus:border-accent text-foreground placeholder:text-foreground/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone Number
                    </label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                      className="w-full bg-background/50 border-white/20 focus:border-accent text-foreground placeholder:text-foreground/50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Subject *
                    </label>
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Enter subject"
                      required
                      className="w-full bg-background/50 border-white/20 focus:border-accent text-foreground placeholder:text-foreground/50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Enter your message"
                      rows={5}
                      required
                      className="w-full bg-background/50 border-white/20 focus:border-accent text-foreground placeholder:text-foreground/50 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-accent to-secondary hover:from-secondary hover:to-accent text-white font-semibold py-3 text-lg hover-lift disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Sending...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <Send className="w-5 h-5" />
                        Send Message
                      </div>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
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
              Frequently Asked <span className="gradient-text-primary">Questions</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                question: "How can I enroll in a course?",
                answer: "You can enroll by contacting us through phone, email, or visiting our office. We'll guide you through the entire process."
              },
              {
                question: "Do you offer flexible timings?",
                answer: "Yes, we offer both weekday and weekend batches to accommodate working professionals and students."
              },
              {
                question: "What is the duration of courses?",
                answer: "Course duration varies from 6 weeks to 16 weeks depending on the complexity and depth of the subject matter."
              },
              {
                question: "Do you provide placement assistance?",
                answer: "Yes, we offer 100% placement assistance with guaranteed interviews and career guidance from our experts."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="glass rounded-xl p-6 hover-lift group-hover:bg-white/15 transition-all duration-500">
                  <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                    {faq.question}
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">{faq.answer}</p>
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

export default Contact;