import React, { useState, useEffect } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Calendar,
  Sparkles,
  Dumbbell,
  ShieldAlert,
  ShieldCheck,
  Star,
  Users,
  CheckCircle,
  TrendingUp,
  Bookmark,
  Share2,
  Lock,
  ChevronDown,
  Info,
  Award,
  BookOpen,
  Volume2,
  Map,
  X,
  Compass
} from "lucide-react";
import { SERVICES, BEFORE_AFTER_GALLERY, BLOGS, REVIEWS } from "./data";
import { BeforeAfterSlider } from "./components/BeforeAfterSlider";
import { AIAdvisorHub } from "./components/AIAdvisorHub";
import { ClientDashboard } from "./components/ClientDashboard";
import { AppointmentBooking } from "./components/AppointmentBooking";

export default function App() {
  // Mobile menu or state indicators
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [dashboardPhoneFilter, setDashboardPhoneFilter] = useState("");
  const [selectedBlog, setSelectedBlog] = useState<any | null>(null);
  const [promoBannerVisible, setPromoBannerVisible] = useState(true);
  const [activeGalleryTab, setActiveGalleryTab] = useState<"all" | "laser" | "slimming" | "skincare">("all");

  // Dynamic Open/Closed Status Logic (Larkana, Pakistan is UTC+5, Clinic hours are 10:00 AM to 10:00 PM)
  useEffect(() => {
    const checkStudioStatus = () => {
      const now = new Date();
      // Calculate PKT (Pakistan Standard Time - UTC+5)
      const pktHour = (now.getUTCHours() + 5) % 24;
      if (pktHour >= 10 && pktHour < 22) {
        setIsOpenNow(true);
      } else {
        setIsOpenNow(false);
      }
    };
    checkStudioStatus();
    const interval = setInterval(checkStudioStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  // Quick scroll function
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // If a booking is successful, auto search their phone to load their dashboard
  const handleBookingTriggerDashboard = (phone: string) => {
    setDashboardPhoneFilter(phone);
    scrollToSection("client-hub-section");
  };

  return (
    <div className="min-h-screen bg-[#FAF7F6] text-[#1A1A1A] dark:bg-luxury-dark dark:text-gray-100 font-sans selection:bg-[#B76E79]/20 select-none">
      
      {/* Luxury Accent: Top Ribbon */}
      <div className="h-1 bg-gradient-to-r from-[#D4AF37] via-[#B76E79] to-[#D4AF37]"></div>

      {/* 1. Dynamic Promos / Exit Intent Bar */}
      {promoBannerVisible && (
        <div className="bg-gradient-to-r from-[#1A1A1A] via-[#B76E79] to-[#1A1A1A] text-white text-xs py-2.5 px-4 text-center flex justify-between items-center relative z-50 shadow-md">
          <div className="mx-auto flex items-center gap-2 flex-wrap justify-center font-display">
            <span className="bg-[#D4AF37] text-black text-[9px] uppercase tracking-widest px-2 py-0.5 rounded font-bold">Larkana Special</span>
            <span>✨ <strong>25% Off Hydrafacials</strong> & FREE Body Bio-Analysis this week!</span>
            <span className="text-amber-200">Quote Promo Code: <strong>LARKANAGLOW</strong></span>
          </div>
          <button
            id="btn-close-promo"
            onClick={() => setPromoBannerVisible(false)}
            className="hover:text-amber-200 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 2. Professional Local SEO Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BeautySalon",
          "name": "Zara's Laser & Fitness Studio",
          "image": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80",
          "telephone": "+923337558600",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Near Bypass Road / Larkana Medical campus area",
            "addressLocality": "Larkana",
            "addressRegion": "Sindh",
            "postalCode": "77150",
            "addressCountry": "PK"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "27.5606",
            "longitude": "68.2111"
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "10:00",
            "closes": "22:00"
          },
          "sameAs": [
            "https://www.facebook.com/ZarasLaserFitnessStudio",
            "https://www.instagram.com/ZarasLaserFitness"
          ]
        })}
      </script>

      {/* 3. Smart Header with Contact Metas & Sticky Navigation */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-luxury-dark/95 backdrop-blur-sm border-b border-[#E5E1DE] dark:border-gray-900 transition-all">
        
        {/* Top Info Bar */}
        <div className="bg-[#FAF7F6] dark:bg-black/40 text-xs py-2 px-4 border-b border-[#E5E1DE] dark:border-gray-900 leading-normal">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
            <div className="flex items-center gap-4 text-stone-500 dark:text-gray-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#B76E79]" /> Larkana, Pakistan
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#B76E79]" /> +92 333 7558600
              </span>
            </div>
            
            {/* Dynamic Status Tag */}
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-stone-500 dark:text-gray-400">
                <Clock className="w-3.5 h-3.5 text-[#B76E79]" /> Opening hours: 10:00 AM – 10:00 PM
              </span>
              <div className="flex space-x-2 items-center bg-[#FDF2F0] dark:bg-black/20 px-3 py-1 rounded-full border border-[#F9E3E0] dark:border-[#B76E79]/20">
                <div className={`w-2 h-2 rounded-full ${isOpenNow ? "bg-green-500 animate-pulse" : "bg-red-500"}`}></div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B76E79]">Open: 10:00 AM – 10:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Brand & Main Menu Nav */}
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <button
            id="logo-home-trigger"
            onClick={() => scrollToSection("hero-section")}
            className="flex flex-col text-left cursor-pointer"
          >
            <span className="text-2xl font-serif font-bold tracking-tighter text-[#1A1A1A] dark:text-white leading-none">ZARA'S</span>
            <span className="text-[10px] tracking-[0.3em] uppercase -mt-1 text-[#B76E79] font-semibold">Laser & Fitness Studio</span>
          </button>

          {/* Nav links desktop */}
          <nav className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-widest font-display font-semibold text-stone-500 dark:text-gray-400">
            <button id="nav-srv" onClick={() => scrollToSection("services-section")} className="hover:text-[#B76E79] transition-colors duration-200">Services</button>
            <button id="nav-trans" onClick={() => scrollToSection("gallery-section")} className="hover:text-[#B76E79] transition-colors duration-200">Transformations</button>
            <button id="nav-ai" onClick={() => scrollToSection("ai-hub-section")} className="hover:text-[#B76E79] transition-colors duration-200">AI Advisor</button>
            <button id="nav-member" onClick={() => scrollToSection("pricing-section")} className="hover:text-[#B76E79] transition-colors duration-200">Memberships</button>
            <button id="nav-blog" onClick={() => scrollToSection("blog-link-section")} className="hover:text-[#B76E79] transition-colors duration-200">Blog</button>
            <button id="nav-client" onClick={() => scrollToSection("client-hub-section")} className="hover:text-[#B76E79] transition bg-[#FDF2F0] text-[#B76E79] dark:bg-[#B76E79]/10 px-3 py-1 rounded-md">My Dashboard</button>
          </nav>

          {/* Quick Reserve Trigger */}
          <button
            id="header-quick-book"
            onClick={() => scrollToSection("booking-section")}
            className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#B76E79] text-white text-[11px] font-bold uppercase tracking-[0.15em] transition-colors duration-200"
          >
            Book Session
          </button>
        </div>
      </header>

      {/* 4. Luxury Hero Section */}
      <section id="hero-section" className="relative py-24 px-8 overflow-hidden bg-gradient-to-b from-[#FDF2F0] via-white to-[#FAF7F6] dark:from-luxury-dark dark:via-luxury-charcoal dark:to-[#121212]">
        {/* Soft abstract luxury gold/rose circles */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#FAF7F6]/60 rounded-br-full -z-0 opacity-50 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#B76E79]/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Header Typography elements */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <span className="inline-block px-3 py-1 mb-6 border border-[#B76E79] text-[#B76E79] dark:text-[#E8A5B2] text-[10px] uppercase font-bold tracking-widest bg-white/40 dark:bg-black/30">
              The Gold Standard of Wellness
            </span>
            <h1 className="text-[48px] md:text-[64px] font-serif font-light text-[#1A1A1A] dark:text-white leading-[1.05] tracking-tight mb-6">
              Reveal Your <span className="italic text-[#B76E79]">Beauty</span>.<br />
              Transform Your <span className="font-bold">Body</span>.
            </h1>
            <p className="text-sm md:text-base text-stone-500 dark:text-gray-400 mt-2 leading-relaxed max-w-xl">
              Unleash your ultimate self under one roof. Zara's Laser & Fitness Studio integrates premium sapphire-cooled hair removal, localized Hydrafacials, bridal skin brighteners, private ladies muscle toning, and results-focused weight loss training.
            </p>

            {/* Quick action buttons */}
            <div className="flex flex-wrap gap-4 mt-8 w-full sm:w-auto">
              <button
                id="hero-book-now"
                onClick={() => scrollToSection("booking-section")}
                className="px-8 py-4 bg-[#B76E79] hover:bg-[#1A1A1A] dark:hover:bg-[#FAF7F6] dark:hover:text-[#1A1A1A] text-white font-display text-[11px] font-bold uppercase tracking-widest transition-colors duration-200 shadow-md flex items-center space-x-2"
              >
                <span>Book Consultation</span>
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </button>
              
              <a
                href="https://wa.me/923337558600"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-stone-200 dark:border-stone-800 text-[#1A1A1A] dark:text-white text-xs font-bold uppercase tracking-widest hover:bg-stone-50 dark:hover:bg-stone-900/30 transition-colors"
              >
                WhatsApp Now
              </a>

              <a
                href="tel:+923337558600"
                className="flex items-center justify-center py-4 px-4 text-[#1A1A1A] dark:text-gray-300 font-display text-xs font-bold uppercase tracking-widest hover:bg-[#FDF2F0] dark:hover:bg-[#B76E79]/10 transition-colors"
              >
                Call Unit
              </a>
            </div>

            {/* Quick Facts from design */}
            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-[#E5E1DE] dark:border-stone-900 pt-8 w-full">
              <div>
                <div className="text-2xl font-serif text-[#D4AF37] font-semibold">500+</div>
                <div className="text-[10px] uppercase tracking-wider text-stone-400 dark:text-stone-500 font-semibold mt-1">Transformations</div>
              </div>
              <div>
                <div className="text-2xl font-serif text-[#D4AF37] font-semibold">12+</div>
                <div className="text-[10px] uppercase tracking-wider text-stone-400 dark:text-stone-500 font-semibold mt-1">Global Tech</div>
              </div>
              <div>
                <div className="text-2xl font-serif text-[#D4AF37] font-semibold">100%</div>
                <div className="text-[10px] uppercase tracking-wider text-stone-400 dark:text-stone-500 font-semibold mt-1">Certified Care</div>
              </div>
            </div>
          </div>

          {/* Right Bento Grid Visualization representing procedures */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4">
            
            {/* Main procedure representation (Laser facial) */}
            <div className="col-span-8 bg-white dark:bg-luxury-charcoal rounded-3xl p-6 border border-gold/10 shadow-xl transition hover:border-gold/20 duration-300 relative overflow-hidden group">
              <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-tr from-rose-gold/10 to-transparent rounded-full opacity-60"></div>
              <span className="text-[10px] font-display uppercase tracking-wider text-rose-gold font-bold">Procedure Portfolio</span>
              <h3 className="text-xl font-serif text-gray-950 dark:text-white font-semibold mt-1">Laser Skin Brightener</h3>
              <p className="text-xs text-gray-400 mt-1 pb-4 border-b border-gray-50 dark:border-gray-900 leading-relaxed">
                Breaks apart hyperpigmentation caused by intense summer heat, restoring natural clear radiance.
              </p>
              
              <div className="flex justify-between items-center pt-4">
                <span className="text-xs font-mono font-bold text-gold">PKR 5,000/Session</span>
                <span className="text-[10px] bg-rose-light text-rose-gold px-2.5 py-1 rounded-full font-display">Fast results</span>
              </div>
            </div>

            {/* Secondary: Gym representations */}
            <div className="col-span-4 bg-white dark:bg-luxury-charcoal rounded-3xl p-5 border border-gold/10 shadow-xl transition hover:border-gold/20 duration-300 flex flex-col justify-between">
              <div className="bg-gold/10 w-9 h-9 rounded-xl flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-gold" />
              </div>
              <div className="mt-8">
                <span className="text-[9px] font-display uppercase tracking-wider text-gold font-bold block">Fitness Class</span>
                <h4 className="text-sm font-display font-medium text-gray-900 dark:text-white mt-1">Ladies Toning</h4>
                <p className="text-[10px] text-gray-400 mt-1 lines-2">Private female guides.</p>
              </div>
            </div>

            {/* Slider Showcase box */}
            <div className="col-span-12 relative overflow-hidden bg-gradient-to-r from-luxury-charcoal to-black rounded-3xl p-6 text-white border border-rose-gold/20 shadow-xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-gold font-semibold">Transformation Showcase</span>
                  <h4 className="text-base font-serif text-amber-50 mt-1">Acne Clear before & after logs</h4>
                  <p className="text-xs text-gray-400 mt-1 max-w-sm">Observe real results generated here under expert dermatologists.</p>
                </div>
                <button
                  id="bento-scroll-gallery"
                  onClick={() => scrollToSection("gallery-section")}
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition text-xs font-display flex items-center gap-2"
                >
                  View Interactive Sliders ↔
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. Custom Services Tabs Segment */}
      <section id="services-section" className="py-24 px-4 bg-white dark:bg-luxury-dark border-t border-gray-50 dark:border-gray-900">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-display uppercase tracking-widest text-rose-gold font-bold bg-rose-gold/10 px-3 py-1 rounded-full">Explore Treatments</span>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-950 dark:text-white font-medium mt-3">Our Advanced Services Matrix</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Certified technologies and highly physical toning structures designed for ultimate safety and results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Laser block */}
            <div className="bg-gray-50 dark:bg-black/20 rounded-3xl p-6 border border-gray-100 dark:border-gray-900 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-display uppercase tracking-widest text-rose-gold font-semibold block mb-2">01. Permanent Clear</span>
                <h3 className="text-xl font-serif text-gray-950 dark:text-white font-semibold">Laser Hair & Pore Therapy</h3>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">Pain-free sapphire cooling techniques tailored specifically for delicate facial and body skin line requirements.</p>
                
                <ul className="mt-4 flex flex-col gap-2 text-xs text-gray-400">
                  <li className="flex items-center gap-2">✓ Advanced Laser Hair Removal</li>
                  <li className="flex items-center gap-2">✓ Melanin Pigmentation Lightener</li>
                  <li className="flex items-center gap-2">✓ Acne Scar Laser Removal</li>
                </ul>
              </div>
              <button
                id="srv-click-laser"
                onClick={() => scrollToSection("booking-section")}
                className="mt-6 w-full py-2.5 bg-white dark:bg-luxury-charcoal text-xs text-gray-700 dark:text-gray-300 font-display font-semibold rounded-xl border border-gray-100 dark:border-gray-800 hover:border-gold transition"
              >
                Reserve Treatment
              </button>
            </div>

            {/* Skincare facial block */}
            <div className="bg-gray-50 dark:bg-black/20 rounded-3xl p-6 border border-gray-100 dark:border-gray-900 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-display uppercase tracking-widest text-gold font-semibold block mb-2">02. Aqua Purification</span>
                <h3 className="text-xl font-serif text-gray-950 dark:text-white font-semibold">Hydrafacials & Bridal Luxe</h3>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">Integrated Vortex technology exfoliator combined with specialized skin-brightening serums to lock glowing hydration.</p>
                
                <ul className="mt-4 flex flex-col gap-2 text-xs text-gray-400">
                  <li className="flex items-center gap-2">✓ Hydrafacial Elite Purification</li>
                  <li className="flex items-center gap-2">✓ Deep Pore Pore Cleanser</li>
                  <li className="flex items-center gap-2">✓ Bridal Special Glow Packages</li>
                </ul>
              </div>
              <button
                id="srv-click-beauty"
                onClick={() => scrollToSection("booking-section")}
                className="mt-6 w-full py-2.5 bg-white dark:bg-luxury-charcoal text-xs text-gray-700 dark:text-gray-300 font-display font-semibold rounded-xl border border-gray-100 dark:border-gray-800 hover:border-gold transition"
              >
                Reserve Treatment
              </button>
            </div>

            {/* Fitness block */}
            <div className="bg-gray-50 dark:bg-black/20 rounded-3xl p-6 border border-gray-100 dark:border-gray-900 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-display uppercase tracking-widest text-indigo-500 font-semibold block mb-2">03. Body Toning</span>
                <h3 className="text-xl font-serif text-gray-950 dark:text-white font-semibold"> ladies Fitness & Gym</h3>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">Completely private, ultra hygienic space with certified female personal trainers for athletic shaping & sculpting.</p>
                
                <ul className="mt-4 flex flex-col gap-2 text-xs text-gray-400">
                  <li className="flex items-center gap-2">✓ Core Shaping & Muscle Toning</li>
                  <li className="flex items-center gap-2">✓ High-burn Cardio Metabolism</li>
                  <li className="flex items-center gap-2">✓ Private Strength Coaching tracks</li>
                </ul>
              </div>
              <button
                id="srv-click-fitness"
                onClick={() => scrollToSection("booking-section")}
                className="mt-6 w-full py-2.5 bg-white dark:bg-luxury-charcoal text-xs text-gray-700 dark:text-gray-300 font-display font-semibold rounded-xl border border-gray-100 dark:border-gray-800 hover:border-gold transition"
              >
                Reserve Treatment
              </button>
            </div>

            {/* Wellness block */}
            <div className="bg-gray-50 dark:bg-black/20 rounded-3xl p-6 border border-gray-100 dark:border-gray-900 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-display uppercase tracking-widest text-teal-600 font-semibold block mb-2">04. Lifestyle Calibration</span>
                <h3 className="text-xl font-serif text-gray-950 dark:text-white font-semibold">Nutrition & Bio Analysis</h3>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">Tailored nutritional plans matching Pakistani lifestyles. Clear guidelines to align eating with body recompositions.</p>
                
                <ul className="mt-4 flex flex-col gap-2 text-xs text-gray-400">
                  <li className="flex items-center gap-2">✓ Advanced Body Fat Bio-Analysis</li>
                  <li className="flex items-center gap-2">✓ Personal Dietician blueprints</li>
                  <li className="flex items-center gap-2">✓ Daily lifestyle advice guidance</li>
                </ul>
              </div>
              <button
                id="srv-click-wellness"
                onClick={() => scrollToSection("booking-section")}
                className="mt-6 w-full py-2.5 bg-white dark:bg-luxury-charcoal text-xs text-gray-700 dark:text-gray-300 font-display font-semibold rounded-xl border border-gray-100 dark:border-gray-800 hover:border-gold transition"
              >
                Reserve Treatment
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 6. BEFORE & AFTER TRANSFORMATION SLIDER SECTION */}
      <section id="gallery-section" className="py-24 px-4 bg-[#faf8f5] dark:bg-luxury-charcoal border-t border-gray-50 dark:border-gray-950">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <span className="text-xs font-display uppercase tracking-widest text-gold font-bold bg-gold/10 px-3 py-1 rounded-full">Visual Evidence</span>
              <h2 className="text-3xl md:text-4xl font-serif text-gray-950 dark:text-white font-medium mt-3">Advanced Results Slider Gallery</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Slide the white handle divider left and right to observe verified results.</p>
            </div>
            
            {/* Category Filter tabs */}
            <div className="flex gap-2 mt-6 md:mt-0 overflow-x-auto pb-1 max-w-full">
              {(["all", "laser", "slimming", "skincare", "toning"] as const).map((tab) => (
                <button
                  key={tab}
                  id={`gallery-tab-${tab}`}
                  onClick={() => setActiveGalleryTab(tab)}
                  className={`px-4 py-2 rounded-lg font-display text-xs uppercase tracking-wider font-semibold transition ${
                    activeGalleryTab === tab
                      ? "bg-luxury-charcoal dark:bg-gold text-white dark:text-black shadow-md"
                      : "bg-white dark:bg-luxury-dark text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 border border-gray-100 dark:border-gray-900"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Draggable Slider List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BEFORE_AFTER_GALLERY.filter(entry => activeGalleryTab === "all" || entry.category === activeGalleryTab).map((entry) => (
              <div key={entry.id}>
                <BeforeAfterSlider entry={entry} />
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white dark:bg-luxury-dark/50 p-6 rounded-2xl border border-gold/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-left">
              <span className="text-xs text-rose-gold font-semibold uppercase tracking-wider block">Ready for your transformation?</span>
              <p className="text-xs text-gray-400 mt-1">Speak with Dr. Zara directly on WhatsApp or book your physical consultation spot today.</p>
            </div>
            <div className="flex gap-3">
              <button
                id="gallery-btn-book"
                onClick={() => scrollToSection("booking-section")}
                className="py-2.5 px-5 bg-gold hover:bg-gold-dark text-white font-display text-xs font-semibold rounded-lg transition"
              >
                Reserve Session
              </button>
              <a
                href="https://wa.me/923337558600"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-display text-xs font-semibold rounded-lg transition text-center"
              >
                Send WhatsApp
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 7. SMART AI HUB - BEAUTY AND TRAINING VIRTUAL COACH */}
      <section id="ai-hub-section" className="py-24 px-4 bg-white dark:bg-luxury-dark border-t border-gray-50 dark:border-gray-950">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-display uppercase tracking-widest text-indigo-500 font-bold bg-indigo-500/10 px-3 py-1 rounded-full">AI Studio suite</span>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-950 dark:text-white font-medium mt-3">Zara's Virtual Skin & Fitness Advisory</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Interact with our high-end neural core models trained directly on Dr. Zara's clinical beauty and health protocols.</p>
          </div>

          <AIAdvisorHub />

        </div>
      </section>

      {/* 8. ONLINE APPOINTMENT BOOKING PORTAL */}
      <section id="booking-section" className="py-24 px-4 bg-gradient-to-b from-[#faf8f5] to-white dark:from-luxury-charcoal dark:to-luxury-dark border-t border-gray-50 dark:border-gray-950">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-display uppercase tracking-widest text-gold font-bold bg-gold/10 px-3 py-1 rounded-full">Booking portal</span>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-950 dark:text-white font-medium mt-3">Reserve Your Session Online</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Confirm your time slot instantly in our Larkana studio. Earn valuable loyalty rewards points for every transaction.</p>
          </div>

          <AppointmentBooking onBookingSuccess={handleBookingTriggerDashboard} />

        </div>
      </section>

      {/* 9. EXCLUSIVE MEMBERSHIPS & PLANS SECTION */}
      <section id="pricing-section" className="py-24 px-4 bg-white dark:bg-luxury-dark border-t border-gray-50 dark:border-gray-950">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-display uppercase tracking-widest text-rose-gold font-bold bg-rose-gold/10 px-3 py-1 rounded-full">Members Club</span>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-950 dark:text-white font-medium mt-3">Exclusive Studio Packages & Plans</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Unlock ongoing discounts, seasonal custom treatments, and priority certified guidance monthly.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Plan 1: Beauty Membership */}
            <div className="bg-[#faf8f5] dark:bg-luxury-charcoal/30 rounded-3xl p-8 border border-gray-100 dark:border-gray-900 flex flex-col justify-between transition-all duration-300 hover:border-gold">
              <div>
                <span className="text-[10px] uppercase font-display tracking-widest text-rose-gold font-bold">Standard Skin</span>
                <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-white mt-1">Beauty Membership</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">Perfect recurring monthly skin renewal targeting pigmentation and deep dirt extraction.</p>
                
                <div className="my-6">
                  <span className="text-3xl font-serif font-bold text-gray-950 dark:text-white">PKR 7,500</span>
                  <span className="text-xs text-gray-400 font-display"> / Month</span>
                </div>

                <ul className="text-xs text-gray-500 dark:text-gray-300 flex flex-col gap-3 pt-6 border-t border-gray-100 dark:border-gray-800">
                  <li className="flex items-center gap-2">✓ 1x Hydrafacial Elite monthly session</li>
                  <li className="flex items-center gap-2">✓ 15% discount on all laser procedures</li>
                  <li className="flex items-center gap-2">✓ Custom monthly skin assessments</li>
                  <li className="flex items-center gap-2">✓ Welcome bonus: 250 Loyalty points</li>
                </ul>
              </div>
              <button
                id="btn-sub-beauty"
                onClick={() => scrollToSection("booking-section")}
                className="mt-8 w-full py-3 bg-white dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-xs font-display font-semibold uppercase tracking-wider rounded-xl hover:border-gold transition"
              >
                Select standard
              </button>
            </div>

            {/* Plan 2: Fitness Training */}
            <div className="bg-[#faf8f5] dark:bg-luxury-charcoal/30 rounded-3xl p-8 border border-gray-100 dark:border-gray-900 flex flex-col justify-between transition-all duration-300 hover:border-gold">
              <div>
                <span className="text-[10px] uppercase font-display tracking-widest text-gold font-bold">Standard Gym</span>
                <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-white mt-1">Fitness Club Plan</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">Continuous ladies gym workout or hybrid strength toning logs under trained supervision.</p>
                
                <div className="my-6">
                  <span className="text-3xl font-serif font-bold text-gray-950 dark:text-white">PKR 5,000</span>
                  <span className="text-xs text-gray-400 font-display"> / Month</span>
                </div>

                <ul className="text-xs text-gray-500 dark:text-gray-300 flex flex-col gap-3 pt-6 border-t border-gray-100 dark:border-gray-800">
                  <li className="flex items-center gap-2">✓ Full modern gym setups daily access</li>
                  <li className="flex items-center gap-2">✓ Dedicated female trainers (ladies wing)</li>
                  <li className="flex items-center gap-2">✓ Weekly visceral body bio-analysis</li>
                  <li className="flex items-center gap-2">✓ 1x complete personalized nutrition blueprint</li>
                </ul>
              </div>
              <button
                id="btn-sub-fitness"
                onClick={() => scrollToSection("booking-section")}
                className="mt-8 w-full py-3 bg-white dark:bg-luxury-dark border border-gray-200 dark:border-gray-800 text-xs font-display font-semibold uppercase tracking-wider rounded-xl hover:border-gold transition"
              >
                Select standard
              </button>
            </div>

            {/* Plan 3: Bridal Royale Transform Package */}
            <div className="bg-gradient-to-b from-gray-950 to-luxury-charcoal text-white rounded-3xl p-8 border-2 border-gold flex flex-col justify-between shadow-2xl relative">
              <span className="absolute top-4 right-4 bg-gold text-black text-[8px] font-bold py-1 px-2.5 rounded-full uppercase tracking-widest font-display">Most Popular</span>
              
              <div>
                <span className="text-[10px] uppercase font-display tracking-widest text-gold font-bold">Royale Special</span>
                <h3 className="text-xl font-serif font-bold text-amber-100 mt-1">Royale Bridal Transform</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">Integrated beauty glow routines + posture shaping for brides-to-be over 12 comprehensive weeks.</p>
                
                <div className="my-6">
                  <span className="text-3xl font-serif font-bold text-white">PKR 25,000</span>
                  <span className="text-xs text-gray-500 font-display"> / Pre-Wedding Course</span>
                </div>

                <ul className="text-xs text-gray-300 flex flex-col gap-3 pt-6 border-t border-white/5">
                  <li className="flex items-center gap-2">📅 12-Week complete dual transformation course</li>
                  <li className="flex items-center gap-2">✓ 3x Laser Facials & 3x Hydrafacial Elite</li>
                  <li className="flex items-center gap-2">✓ 24 sessions private strength shaping conditioning</li>
                  <li className="flex items-center gap-2">⭐ Unlimited body analysis tracking + VIP 500 Loyalty points</li>
                </ul>
              </div>
              <button
                id="btn-sub-bridal"
                onClick={() => {
                  scrollToSection("booking-section");
                }}
                className="mt-8 w-full py-3 bg-gold text-black font-display text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-white transition"
              >
                Register Bridal Course
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 10. CLIENT ACCOUNT ACCESS HUB SECTION */}
      <section id="client-hub-section" className="py-24 px-4 bg-gradient-to-b from-white to-[#faf8f5] dark:from-luxury-dark dark:to-luxury-charcoal border-t border-gray-50 dark:border-gray-950">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-display uppercase tracking-widest text-gold font-bold bg-gold/10 px-3 py-1 rounded-full">Secure Customer Hub</span>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-950 dark:text-white font-medium mt-3">My Reward Wallet & Progress Tracker</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Manage scheduled slots, record physical bio-parameters, check loyalty ranks, and fetch referral bonuses.</p>
          </div>

          <ClientDashboard />

        </div>
      </section>

      {/* 11. WHY CHOOSE US & BADGES SECTION */}
      <section className="py-20 px-4 bg-white dark:bg-luxury-dark border-t border-gray-50 dark:border-gray-950">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-xs font-display uppercase tracking-widest text-rose-gold font-bold bg-rose-gold/10 px-3 py-1 rounded-full">Studio excellence</span>
          <h2 className="text-3xl font-serif text-gray-950 dark:text-white font-medium mt-4">Why Larkana Trusts Zara's Studio</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12 text-left">
            <div className="p-5 border border-gray-50 dark:border-gray-900 rounded-2xl bg-gray-50/50 dark:bg-black/10">
              <span className="text-3xl text-gold font-serif font-bold">100%</span>
              <h4 className="text-sm font-display font-medium text-gray-900 dark:text-white mt-1">Ladies Wing Privacy</h4>
              <p className="text-xs text-gray-400 mt-1 lines-2">Highly secure private workouts led strictly by professional female trainers styling confident steps.</p>
            </div>
            <div className="p-5 border border-gray-50 dark:border-gray-900 rounded-2xl bg-gray-50/50 dark:bg-black/10">
              <span className="text-3xl text-gold font-serif font-bold">Sapphire</span>
              <h4 className="text-sm font-display font-medium text-gray-900 dark:text-white mt-1">No-Pain Laser Facials</h4>
              <p className="text-xs text-gray-400 mt-1 lines-2">We apply advanced localized cooling plate techniques to eliminate heat discomfort entirely.</p>
            </div>
            <div className="p-5 border border-gray-50 dark:border-gray-900 rounded-2xl bg-gray-50/50 dark:bg-black/10">
              <span className="text-3xl text-gold font-serif font-bold">Verified</span>
              <h4 className="text-sm font-display font-medium text-gray-900 dark:text-white mt-1">Certified Aesthetic Practitioners</h4>
              <p className="text-xs text-gray-400 mt-1 lines-2">All treatments are configured and overseen by Dr. Zara following medical hygiene guidelines.</p>
            </div>
            <div className="p-5 border border-gray-50 dark:border-gray-900 rounded-2xl bg-gray-50/50 dark:bg-black/10">
              <span className="text-3xl text-gold font-serif font-bold">Larkana</span>
              <h4 className="text-sm font-display font-medium text-gray-900 dark:text-white mt-1">Local Climate Formulation</h4>
              <p className="text-xs text-gray-400 mt-1 lines-2">Our skin brighteners address Sindh-specific heat and extreme peak sun dehydration protocols.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. GUEST CHRONICLES & TESTIMONIALS */}
      <section className="py-24 px-4 bg-[#faf8f5] dark:bg-luxury-charcoal border-t border-gray-50 dark:border-gray-950">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-display uppercase tracking-widest text-gold font-bold bg-gold/10 px-3 py-1 rounded-full">Client Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-950 dark:text-white font-medium mt-3">Verified Google Business Reviews</h2>
            <div className="flex justify-center items-center gap-1 mt-2 text-gold">
              <Star className="w-4.5 h-4.5 fill-gold text-gold" />
              <Star className="w-4.5 h-4.5 fill-gold text-gold" />
              <Star className="w-4.5 h-4.5 fill-gold text-gold" />
              <Star className="w-4.5 h-4.5 fill-gold text-gold" />
              <Star className="w-4.5 h-4.5 fill-gold text-gold" />
              <span className="text-xs text-gray-400 ml-2 font-semibold">4.9/5 Average Score</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((r) => (
              <div
                key={r.id}
                className="p-6 bg-white dark:bg-luxury-dark rounded-3xl border border-gray-50 dark:border-gray-900 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-display font-bold text-gray-900 dark:text-white">{r.name}</span>
                    <span className="text-[10px] bg-amber-500/10 text-amber-600 px-2 py-0.5 rounded-full font-mono font-bold text-xxs">
                      {r.source}
                    </span>
                  </div>
                  
                  <div className="flex text-amber-400 gap-0.5 mb-3">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed font-serif italic">
                    "{r.text}"
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-50 dark:border-gray-900 flex justify-between items-center text-[10px] text-gray-400">
                  <span>Treatment: <strong className="text-gray-600 dark:text-gray-300">{r.treatment}</strong></span>
                  <span>{r.date}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 13. PROFESSIONAL BLOG / SKINCARE ACADEMY */}
      <section id="blog-link-section" className="py-24 px-4 bg-white dark:bg-luxury-dark border-t border-gray-50 dark:border-gray-950">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-display uppercase tracking-widest text-indigo-500 font-bold bg-indigo-500/10 px-3 py-1 rounded-full font-semibold">Wellness Blog</span>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-950 dark:text-white font-medium mt-3">Zara's Skincare & Aesthetics Journal</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-sans">Read medical skin guides and localized physical conditioning logs created by Dr. Zara.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOGS.map((blog) => (
              <div
                key={blog.id}
                className="bg-gray-50 dark:bg-black/30 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-900 flex flex-col justify-between"
              >
                <img
                  src={blog.imageUrl}
                  alt={blog.title}
                  className="h-44 w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-display uppercase tracking-wider text-rose-gold font-bold block mb-2">{blog.category}</span>
                    <h3 className="text-lg font-serif font-bold text-[#1A1A1A] dark:text-white lines-2 leading-snug">{blog.title}</h3>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed lines-3">{blog.summary}</p>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center text-[10px] text-gray-400">
                    <span>By {blog.author}</span>
                    <button
                      id={`btn-read-blog-${blog.id}`}
                      onClick={() => setSelectedBlog(blog)}
                      className="text-gold font-display font-bold uppercase tracking-widest hover:text-rose-gold transition"
                    >
                      Read full article
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Blog Article Lightbox modal */}
        {selectedBlog && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm transition-all duration-300">
            <div className="bg-white dark:bg-luxury-charcoal max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl relative border border-gold/15 max-h-[90vh] flex flex-col">
              <button
                id="btn-close-blog-modal"
                onClick={() => setSelectedBlog(null)}
                className="absolute right-4 top-4 bg-black/60 hover:bg-black text-white p-2.5 rounded-full z-10 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <img
                src={selectedBlog.imageUrl}
                alt={selectedBlog.title}
                className="h-56 w-full object-cover"
                referrerPolicy="no-referrer"
              />

              <div className="p-6 md:p-8 overflow-y-auto flex-grow text-left">
                <span className="text-xs font-display font-bold uppercase text-rose-gold tracking-widest">{selectedBlog.category}</span>
                <h3 className="text-2xl md:text-3xl font-serif text-gray-950 dark:text-white font-semibold mt-1 leading-snug">
                  {selectedBlog.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-gray-400 mt-2 mb-6">
                  <span>Author: {selectedBlog.author}</span>
                  <span>Published: {selectedBlog.date}</span>
                  <span>{selectedBlog.readTime}</span>
                </div>

                <div className="prose dark:prose-invert prose-sm text-sm text-gray-500 dark:text-gray-300 leading-relaxed font-sans whitespace-pre-line border-t border-gray-100 dark:border-gray-800 pt-6">
                  {selectedBlog.content}
                </div>
              </div>

              <div className="p-4 bg-gray-50 dark:bg-black/30 border-t border-gray-100 dark:border-gray-800 flex justify-end">
                <button
                  id="btn-close-blog-modal-footer"
                  onClick={() => setSelectedBlog(null)}
                  className="py-2.5 px-6 bg-gold text-white font-display text-xs font-semibold rounded-xl"
                >
                  Close Read Mode
                </button>
              </div>
            </div>
          </div>
        )}

      </section>

      {/* 14. ACCORDION FAQ SECTION */}
      <section className="py-24 px-4 bg-[#faf8f5] dark:bg-luxury-luxury border-t border-gray-50 dark:border-gray-950 text-left">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-display uppercase tracking-widest text-gold font-bold bg-gold/10 px-3 py-1 rounded-full">FAQ Solutions</span>
            <h2 className="text-3xl font-serif text-gray-950 dark:text-white font-medium mt-3">Frequently Asked Questions</h2>
            <p className="text-sm text-gray-400 mt-2">Answers to key skincare queries, workout formats, or packages protocols.</p>
          </div>

          <div className="flex flex-col gap-4">
            {/* FAQ 1 */}
            <details className="bg-white dark:bg-luxury-charcoal p-5 rounded-2xl border border-gray-100 dark:border-gray-900 group cursor-pointer transition">
              <summary className="flex justify-between items-center text-sm font-display font-bold text-gray-900 dark:text-white list-none">
                <span>Is Laser Hair Removal completely safe and painless?</span>
                <ChevronDown className="w-4 h-4 text-gold group-open:rotate-180 transition-transform duration-200" />
              </summary>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 leading-relaxed font-sans">
                Yes! We utilize advanced laser modules with sapphire touch freezing cooling technology. The sapphire plate cools skin down to 4 degrees which numbs local nerve triggers while energy pulses target hair root melanin. It is fully safe for Pakistani skin tones and delivers durable outcomes.
              </p>
            </details>

            {/* FAQ 2 */}
            <details className="bg-white dark:bg-luxury-charcoal p-5 rounded-2xl border border-gray-100 dark:border-gray-900 group cursor-pointer transition">
              <summary className="flex justify-between items-center text-sm font-display font-bold text-gray-900 dark:text-white list-none">
                <span>Are there private hours or safe facilities dedicated to ladies?</span>
                <ChevronDown className="w-4 h-4 text-gold group-open:rotate-180 transition-transform duration-200" />
              </summary>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 leading-relaxed font-sans">
                Absolutely. Zara's Laser & Fitness Studio has dedicated private wings and private training schedules. Our fitness classes are led exclusively by professional female coaches, providing absolute comfort and certified results.
              </p>
            </details>

            {/* FAQ 3 */}
            <details className="bg-white dark:bg-luxury-charcoal p-5 rounded-2xl border border-gray-100 dark:border-gray-900 group cursor-pointer transition">
              <summary className="flex justify-between items-center text-sm font-display font-bold text-gray-900 dark:text-white list-none">
                <span>How many sessions are typically required before seeing Hydrafacial results?</span>
                <ChevronDown className="w-4 h-4 text-gold group-open:rotate-180 transition-transform duration-200" />
              </summary>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 leading-relaxed font-sans">
                You will notice massive instant pore purification and glowing brightness directly after the first 60-minute session. For sustainable melanin regulation or acne therapy, we recommend monthly touchups.
              </p>
            </details>

            {/* FAQ 4 */}
            <details className="bg-white dark:bg-luxury-charcoal p-5 rounded-2xl border border-gray-100 dark:border-gray-900 group cursor-pointer transition">
              <summary className="flex justify-between items-center text-sm font-display font-bold text-gray-900 dark:text-white list-none">
                <span>Where are you located in Larkana and how can I navigate there?</span>
                <ChevronDown className="w-4 h-4 text-gold group-open:rotate-180 transition-transform duration-200" />
              </summary>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 leading-relaxed font-sans">
                We are situated at Larkana location: **H55X+QJR, Larkana, Pakistan** near the Bypass road and main medical institutional hub. Scroll down to the interactive maps module to secure click-directions!
              </p>
            </details>
          </div>

        </div>
      </section>

      {/* 15. LOCALIZED INTERACTIVE MAP & CONTACT METAS */}
      <section className="py-24 px-4 bg-white dark:bg-luxury-dark border-t border-gray-50 dark:border-gray-950 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Contact and address details */}
          <div>
            <span className="text-xs font-display uppercase tracking-widest text-rose-gold font-bold bg-rose-gold/10 px-3 py-1 rounded-full">Visit Larkana Studio</span>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-1000 dark:text-white font-medium mt-4">Connect With Zara's</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
              We look forward to welcoming you physically into the clinic. Access state-of-the-art wellness technology with certified hygiene.
            </p>

            <div className="flex flex-col gap-6 mt-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-gray-400 font-display">Address Locality</h4>
                  <p className="text-sm font-sans font-medium text-gray-950 dark:text-white mt-1">
                    H55X+QJR, Larkana, Sindh, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-gray-400 font-display">Client Hotline</h4>
                  <p className="text-sm font-sans font-semibold text-rose-gold mt-1">
                    +92 333 7558600
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-gray-400 font-display">Studio Calendar Hours</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-200 mt-1">
                    Open Daily Call Slots (including Sunday): <strong className="text-emerald-500">10:00 AM – 10:00 PM</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick action maps trigger */}
            <div className="mt-8 flex gap-3">
              <a
                href="https://google.com/maps/search/?api=1&query=Zara+Laser+Fitness+Larkana+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-6 bg-luxury-charcoal dark:bg-gold text-white dark:text-black font-display text-xs font-semibold rounded-xl hover:opacity-90 transition flex items-center gap-2"
              >
                <Map className="w-4 h-4" /> Get Real Directions 🗺️
              </a>
            </div>
          </div>

          {/* Interactive Simulated Map UI with customizable directions */}
          <div className="relative bg-[#faf8f5] dark:bg-luxury-charcoal rounded-3xl p-6 border border-gold/15 shadow-2xl h-[380px] overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-800 pointer-events-none opacity-40"></div>
            
            {/* Grid overlay for map design */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

            {/* Custom pins design */}
            <div className="relative z-10 mx-auto my-auto text-center">
              <div className="w-16 h-16 bg-rose-gold/15 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse border border-rose-gold/30">
                <MapPin className="w-8 h-8 text-rose-gold animate-bounce" />
              </div>
              <h4 className="text-sm font-display font-semibold text-gray-950 dark:text-white">Zara's Laser & Fitness Studio</h4>
              <p className="text-[11px] text-gray-400 mt-0.5">Near Larkana Bypass & Medical College bypass, Larkana, Pakistan</p>
              
              {/* Fake navigation coordinates */}
              <span className="text-[10px] font-mono bg-luxury-charcoal text-gold px-2.5 py-1 rounded-md mt-4 inline-block shadow-lg">
                LAT: 27.5606 °N | LNG: 68.2111 °E
              </span>
            </div>

            {/* Simulated Live Directions Indicator */}
            <div className="relative z-10 bg-white/90 dark:bg-black/80 backdrop-blur border border-gold/10 p-4 rounded-2xl flex justify-between items-center">
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-widest text-emerald-500 font-bold">Transit details</span>
                <p className="text-xs text-gray-900 dark:text-gray-100 font-sans mt-0.5">Larkana City bypass Road — 3 min drive from main campus</p>
              </div>
              <a
                href="https://google.com/maps/search/?api=1&query=Zara+Laser+Fitness+Larkana+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold text-white dark:text-black py-2 px-3 text-xs font-display font-semibold rounded-lg flex items-center gap-1 hover:bg-gold-dark transition"
              >
                Launch Map
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 16. FOOTER */}
      <footer className="bg-luxury-charcoal dark:bg-black text-white pt-20 pb-28 px-4 text-left border-t border-gold/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center font-serif text-white font-bold">
                  Z
                </div>
                <span className="text-lg font-serif font-bold uppercase tracking-wider text-white">Zara's Studio</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Zara's Laser & Fitness Studio delivers premium beauty, skin, slimming, and ladies fitness solutions under certified practitioners and female personal guides in Larkana, Pakistan.
              </p>
            </div>
            
            <div className="flex gap-3 mt-6">
              <a href="https://facebook.com" className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-xs text-gray-400 hover:text-white transition">fb</a>
              <a href="https://instagram.com" className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-xs text-gray-400 hover:text-white transition">ig</a>
              <a href="https://wa.me/923337558600" className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center text-xs text-gray-400 hover:text-white transition">wa</a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-widest text-gold font-display font-semibold mb-6">Our Services</h4>
            <ul className="text-xs text-gray-400 flex flex-col gap-3">
              <li><button onClick={() => scrollToSection("services-section")} className="hover:text-gold text-left transition">Advanced Laser Hair Removal</button></li>
              <li><button onClick={() => scrollToSection("services-section")} className="hover:text-gold text-left transition">Hydrafacial Elite Treatment</button></li>
              <li><button onClick={() => scrollToSection("services-section")} className="hover:text-gold text-left transition">Acne Scar Thermo-Erasing</button></li>
              <li><button onClick={() => scrollToSection("services-section")} className="hover:text-gold text-left transition">Ladies Private Gym Toning</button></li>
              <li><button onClick={() => scrollToSection("services-section")} className="hover:text-gold text-left transition">Personal Weight Loss Plans</button></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-widest text-gold font-display font-semibold mb-6">Explore</h4>
            <ul className="text-xs text-gray-400 flex flex-col gap-3">
              <li><button onClick={() => scrollToSection("hero-section")} className="hover:text-gold transition text-left">Home</button></li>
              <li><button onClick={() => scrollToSection("gallery-section")} className="hover:text-gold transition text-left">Before / After</button></li>
              <li><button onClick={() => scrollToSection("ai-hub-section")} className="hover:text-gold transition text-left">AI Consultation</button></li>
              <li><button onClick={() => scrollToSection("pricing-section")} className="hover:text-gold transition text-left">Memberships</button></li>
              <li><button onClick={() => scrollToSection("client-hub-section")} className="hover:text-gold transition text-left">My Dashboard</button></li>
            </ul>
          </div>

          {/* Newsletter / contact */}
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-widest text-gold font-display font-semibold mb-6 font-display">Special Circular</h4>
            <p className="text-xs text-gray-400 leading-normal mb-4">Subscribe to receive first access to seasonal beauty coupons and skincare advice.</p>
            <div className="flex gap-1.5">
              <input
                id="input-newsletter-email"
                type="email"
                placeholder="Your email address"
                className="p-3 text-xs flex-grow bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-gold text-white"
              />
              <button
                id="btn-subscribe-newsletter"
                onClick={() => alert("Thank you! You are now subscribed to Zara's Laser & Fitness Special Circular. Verification sent to your inbox.")}
                className="bg-gold text-black font-display font-bold text-xs px-4 rounded-xl hover:opacity-90 transition"
              >
                Join
              </button>
            </div>
          </div>

        </div>

        {/* copyright notes */}
        <div className="max-w-7xl mx-auto pt-8 mt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500">
          <span>© 1998 - 2026 Zara's Laser & Fitness Studio. Larkana District, Pakistan. All rights reserved.</span>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span>Verified Local SEO Optimized</span>
            <span>Hygiene certified</span>
          </div>
        </div>

      </footer>

      {/* 17. CONVERSION OPTIMIZATION: STICKY MOBILE CONVERSION BAR & FLOATING WIDGETS */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-luxury-charcoal/95 backdrop-blur border-t border-gray-100 dark:border-gray-900 py-3.5 px-4 shadow-2xl flex md:hidden justify-between items-center gap-3">
        
        {/* Telephone Call Dial Option */}
        <a
          href="tel:+923337558600"
          className="flex-1 py-3 bg-luxury-charcoal hover:bg-black text-white text-center rounded-xl text-xs font-display font-bold tracking-widest uppercase flex justify-center items-center gap-1.5"
        >
          <Phone className="w-3.5 h-3.5" /> Call Now
        </a>

        {/* Online Booking Option */}
        <button
          id="btn-sticky-booking"
          onClick={() => scrollToSection("booking-section")}
          className="flex-1 py-3 bg-gold hover:bg-gold-dark text-white text-center rounded-xl text-xs font-display font-bold tracking-widest uppercase"
        >
          Book Online
        </button>

        {/* WhatsApp Chat Floating widget */}
        <a
          href="https://wa.me/923337558600"
          target="_blank"
          rel="noopener noreferrer"
          className="w-11 h-11 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl flex items-center justify-center shadow-lg"
          aria-label="Chat on WhatsApp"
        >
          <span className="font-bold text-xs">WA</span>
        </a>

      </div>

      {/* 18. DESKTOP FLOATING WHATSAPP BUTTON (Always present bottom-right on large screens) */}
      <a
        href="https://wa.me/923337558600"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed right-6 bottom-6 z-40 w-14 h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full items-center justify-center shadow-2xl hover:scale-110 duration-200 cursor-pointer"
        aria-label="Direct WhatsApp Support"
      >
        <span className="font-bold text-sm">WA</span>
      </a>

    </div>
  );
}
