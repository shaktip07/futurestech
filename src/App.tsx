import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Index from "./pages/Index";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Placement from "./pages/Placement";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import PythonCourseDetails from "./pages/PythonCourseDetails";
import JavaScriptCourseDetails from "./pages/JavaScriptCourseDetails";
import DevOpsCourseDetails from "./pages/DevOpsCourseDetails";
import FullStackDeveloperCourseDetails from "./pages/FullStackDeveloperCourseDetails";
import UIUXDesignerCourseDetails from "./pages/UIUXDesignerCourseDetails";
import WordPressCourseDetails from "./pages/WordPressCourseDetails";
import GraphicDesignMasteryCourseDetails from "./pages/GraphicDesignMasteryCourseDetails";
import AccountingForeignBusinessCourseDetails from "./pages/AccountingForeignBusinessCourseDetails";
import AccountingNationalBusinessCourseDetails from "./pages/AccountingNationalBusinessCourseDetails";
import ImportExportManagementCourseDetails from "./pages/ImportExportManagementCourseDetails";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/python-beginners" element={<PythonCourseDetails />} />
        <Route path="/courses/javascript-mastery" element={<JavaScriptCourseDetails />} />
        <Route path="/courses/devops-mastery" element={<DevOpsCourseDetails />} />
        <Route path="/courses/fullstack-developer" element={<FullStackDeveloperCourseDetails />} />
        <Route path="/courses/uiux-designer" element={<UIUXDesignerCourseDetails />} />
        <Route path="/courses/wordpress-development" element={<WordPressCourseDetails />} />
        <Route path="/courses/graphic-design-mastery" element={<GraphicDesignMasteryCourseDetails />} />
        <Route path="/courses/accounting-foreign-business" element={<AccountingForeignBusinessCourseDetails />} />
        <Route path="/courses/accounting-national-business" element={<AccountingNationalBusinessCourseDetails />} />
        <Route path="/courses/import-export-management" element={<ImportExportManagementCourseDetails />} />
        <Route path="/placement" element={<Placement />} />
        <Route path="/contact" element={<Contact />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
