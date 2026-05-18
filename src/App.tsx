import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { CustomCursor } from './components/ui/CustomCursor';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Lazy Loaded Pages
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Portfolio = lazy(() => import('./pages/Portfolio').then(m => ({ default: m.Portfolio })));
const Services = lazy(() => import('./pages/Services').then(m => ({ default: m.Services })));
const Booking = lazy(() => import('./pages/Booking').then(m => ({ default: m.Booking })));
const Bridal = lazy(() => import('./pages/Bridal').then(m => ({ default: m.Bridal })));
const PartyMakeup = lazy(() => import('./pages/PartyMakeup').then(m => ({ default: m.PartyMakeup })));
const Editorial = lazy(() => import('./pages/Editorial').then(m => ({ default: m.Editorial })));
const BeforeAfterPage = lazy(() => import('./pages/BeforeAfterPage').then(m => ({ default: m.BeforeAfterPage })));
const BeautyStudio = lazy(() => import('./pages/BeautyStudio').then(m => ({ default: m.BeautyStudio })));
const Testimonials = lazy(() => import('./pages/Testimonials').then(m => ({ default: m.Testimonials })));
const Blog = lazy(() => import('./pages/Blog').then(m => ({ default: m.Blog })));
const Courses = lazy(() => import('./pages/Courses').then(m => ({ default: m.Courses })));
const FAQ = lazy(() => import('./pages/FAQ').then(m => ({ default: m.FAQ })));
const Contact = lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })));
const Team = lazy(() => import('./pages/Team').then(m => ({ default: m.Team })));
const Events = lazy(() => import('./pages/Events').then(m => ({ default: m.Events })));

// Admin System
const Login = lazy(() => import('./pages/admin/Login').then(m => ({ default: m.Login })));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout').then(m => ({ default: m.AdminLayout })));
const AdminOverview = lazy(() => import('./pages/admin/Overview').then(m => ({ default: m.AdminOverview })));
const AdminBookings = lazy(() => import('./pages/admin/Bookings').then(m => ({ default: m.AdminBookings })));
const AdminPortfolio = lazy(() => import('./pages/admin/PortfolioManager').then(m => ({ default: m.AdminPortfolio })));
const AdminServices = lazy(() => import('./pages/admin/ServiceManager').then(m => ({ default: m.AdminServices })));
const AdminTeam = lazy(() => import('./pages/admin/TeamManager').then(m => ({ default: m.AdminTeam })));
const AdminBlog = lazy(() => import('./pages/admin/BlogManager').then(m => ({ default: m.AdminBlog })));
const AdminSettings = lazy(() => import('./pages/admin/Settings').then(m => ({ default: m.AdminSettings })));

// Error Pages
const ErrorPage = lazy(() => import('./pages/ErrorPage').then(m => ({ default: m.ErrorPage })));

const AppContent = () => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  useEffect(() => {
    if (isAdminPath) return; // Disable smooth scroll on admin for better utility

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, [isAdminPath]);

  return (
    <div className="relative min-h-screen bg-luxury-nude selection:bg-luxury-gold selection:text-white">
      {!isAdminPath && <CustomCursor />}
      {!isAdminPath && <Navbar />}
      
      <Suspense fallback={<LoadingScreen />}>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/services" element={<Services />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/bridal" element={<Bridal />} />
            <Route path="/party-makeup" element={<PartyMakeup />} />
            <Route path="/editorial" element={<Editorial />} />
            <Route path="/before-after" element={<BeforeAfterPage />} />
            <Route path="/studio" element={<BeautyStudio />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/team" element={<Team />} />
            <Route path="/events" element={<Events />} />
            
            {/* Admin Routes */}
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverview />} />
              <Route path="bookings" element={<AdminBookings />} />
              <Route path="portfolio" element={<AdminPortfolio />} />
              <Route path="services" element={<AdminServices />} />
              <Route path="team" element={<AdminTeam />} />
              <Route path="blog" element={<AdminBlog />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>

            {/* Error Handling */}
            <Route path="*" element={<ErrorPage status={404} />} />
          </Routes>
        </main>
      </Suspense>

      {!isAdminPath && <Footer />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
