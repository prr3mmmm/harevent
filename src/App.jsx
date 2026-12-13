import EventGallery from "./components/EventGallery.jsx";
import Testimonials from "./components/Testimonials.jsx";
import EventPlanner from "./components/EventPlanner.jsx";
import { useMemo, useState } from 'react';
import Navbar from './components/Navbar'; import Hero from './components/Hero'; import VendorCategories from './components/VendorCategories'; import VendorResults from './components/VendorResults'; import EventCategories from './components/EventCategories'; import HowItWorks from './components/HowItWorks'; import WhyChoose from './components/WhyChoose'; import CTASection from './components/CTASection'; import Footer from './components/Footer'; import LoginModal from './components/LoginModal'; import WhatsAppButton from './components/WhatsAppButton'; import { vendors } from './data/vendors';
const initialFilters={event:'All',category:'All',city:'All'};
export default function App(){const [filters,setFilters]=useState(initialFilters);const [loginRole,setLoginRole]=useState(null);
 const filteredVendors=useMemo(()=>vendors.filter(v=>(filters.event==='All'||v.eventTypes.includes(filters.event))&&(filters.category==='All'||v.category===filters.category)&&(filters.city==='All'||v.city===filters.city)),[filters]);
 const search=()=>document.getElementById('vendor-results')?.scrollIntoView({behavior:'smooth',block:'start'});
 const selectCategory=category=>{setFilters(p=>({...p,category}));setTimeout(search,0)};
 const selectEvent=event=>{setFilters(p=>({...p,event}));setTimeout(search,0)};
 const details=v=>window.alert(`${v.name}\nCategory: ${v.category}\nCity: ${v.city}\nRating: ${v.rating}/5\nStarting price: ₹${v.startingPrice.toLocaleString('en-IN')}\n\nDemo listing — contact functionality is not connected.`);
 return (
  <div className="min-h-screen overflow-x-clip bg-white">

    <Navbar onLogin={setLoginRole} />

    <main>

      <Hero
        filters={filters}
        setFilters={setFilters}
        onSearch={search}
      />

      <EventCategories
        onSelect={selectEvent}
      />

      <VendorCategories
        onSelect={selectCategory}
      />

      <VendorResults
        vendors={filteredVendors}
        filters={filters}
        setFilters={setFilters}
        onDetails={details}
      />

      <EventPlanner onDetails={details} />

      <HowItWorks />

      <WhyChoose />

      <EventGallery />

      <Testimonials />

      <CTASection
        onLogin={setLoginRole}
        onExplore={search}
      />

    </main>

    <Footer onLogin={setLoginRole} />

    <WhatsAppButton />

    {loginRole && (
      <LoginModal
        role={loginRole}
        onClose={() => setLoginRole(null)}
      />
    )}

  </div>
);
}
