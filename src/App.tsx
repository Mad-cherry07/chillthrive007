import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import BookingSuccess from "./pages/BookingSuccess";
import Testimonials from "./pages/Testimonials";
import NotFound from "./pages/NotFound";
import Founder from "./pages/Founder";
import Education from "./pages/Education";
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import ServicesManager from "./pages/admin/ServicesManager";
import ActivityLog from "./pages/admin/components/ActivityLog";
import CombosManager from "./pages/admin/CombosManager";
import GalleryManager from "./pages/admin/GalleryManager";
import StatsManager from "./pages/admin/StatsManager";
import BookingsManager from "./pages/admin/BookingsManager";
import AdminsManager from "./pages/admin/AdminsManager";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/booking-success" element={<BookingSuccess />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/founder" element={<Founder />} />
          <Route path="/education" element={<Education />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />}>
              <Route index element={<ServicesManager />} />
              <Route path="combos" element={<CombosManager />} />
              <Route path="gallery" element={<GalleryManager />} />
              <Route path="stats" element={<StatsManager />} />
              <Route path="bookings" element={<BookingsManager />} />
              <Route path="activity" element={<ActivityLog />} />
              <Route path="admins" element={<AdminsManager />} />
            </Route>
          </Route>

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
