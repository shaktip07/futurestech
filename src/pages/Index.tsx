import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import CourseSection from "@/components/CourseSection";
import FeaturesSection from "@/components/FeaturesSection";
import PopularCourses from "@/components/PopularCourses";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-primary overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <CourseSection />
      <FeaturesSection />
      <PopularCourses />
      <Footer />
    </div>
  );
};

export default Index;
