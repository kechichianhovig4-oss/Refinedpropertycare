import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isEstimateModalOpen, setIsEstimateModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentPath = '/';

  const handleNavClick = (path) => {
    setIsMobileMenuOpen(false);
    setIsServicesDropdownOpen(false);
    navigate(path);
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleServicesDropdown = () => setIsServicesDropdownOpen(!isServicesDropdownOpen);

  const openEstimateModal = () => {
    setIsEstimateModalOpen(true);
    setIsMobileMenuOpen(false);
    setIsServicesDropdownOpen(false);
  };
  const closeEstimateModal = () => {
    setIsEstimateModalOpen(false);
    setIsSubmitted(false);
  };

  // Brand Colors
  const brandNavy = "#1F3D2E";      // deep forest green
  const brandOrange = "#C8A04A";    // warm gold
  const brandCharcoal = "#16241C";  // dark evergreen

  // Contact Details
  const phone = "210-432-9056";
  const phoneRaw = "2104329056";
  const email = "admin@refinedpropertycarellc.com";
  const address = "38 East St, Windsor, CT 06095, United States";

  // Services (Updated to match screenshot)
  const services = [
    'Air Conditioning',
    'General Maintenance',
    'General Repairs',
    'Heating',
    'Plumbing',
    'Remodeling'
  ];

  const toSlug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const handleModalSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="bg-[#f6f7f5] font-sans text-slate-800 min-h-screen flex flex-col">
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />

      <style>{`
        html, body { font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
      `}</style>

      <div className="relative w-full overflow-x-hidden flex-1 flex flex-col">

        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
          <div className="flex items-center justify-between whitespace-nowrap px-4 sm:px-10 lg:px-20 py-4">

            {/* Logo */}
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center shadow-sm"
                  style={{ backgroundColor: brandNavy }}
                >
                  <span className="material-symbols-outlined text-2xl text-white">domain</span>
                </div>
                <div className="leading-tight">
                  <p className="text-lg font-extrabold tracking-tight" style={{ color: brandNavy }}>
                    Refined<span style={{ color: brandOrange }}> Property Care</span>
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Windsor, Connecticut
                  </p>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex flex-1 justify-end items-center gap-8">
              <div className="flex items-center gap-8 text-sm font-semibold tracking-wide" style={{ color: brandNavy }}>
                <Link
                  to="/"
                  className="transition-colors uppercase hover:opacity-70"
                  style={{ color: currentPath === '/' ? brandOrange : brandNavy }}
                >
                  Home
                </Link>

                {/* Services Dropdown */}
                <div className="relative flex items-center gap-1">
                  <Link
                    to="/services"
                    onClick={() => handleNavClick('/services')}
                    className="transition-colors uppercase hover:opacity-70"
                    style={{ color: currentPath.startsWith('/services') ? brandOrange : brandNavy }}
                  >
                    Services
                  </Link>
                  <button
                    onClick={toggleServicesDropdown}
                    className="flex items-center justify-center transition-colors hover:opacity-70"
                    style={{ color: currentPath.startsWith('/services') ? brandOrange : brandNavy }}
                    aria-label="Toggle Services Dropdown"
                  >
                    <span className="material-symbols-outlined text-base">
                      {isServicesDropdownOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  {isServicesDropdownOpen && (
                    <div className="absolute top-full left-0 mt-4 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50">
                      {services.map((service) => (
                        <Link
                          key={service}
                          to={`/services/${toSlug(service)}`}
                          onClick={() => handleNavClick(`/services/${toSlug(service)}`)}
                          className="block px-5 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors font-medium"
                        >
                          {service}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link to="/projects" className="transition-colors uppercase hover:opacity-70" style={{ color: currentPath === '/projects' ? brandOrange : brandNavy }}>Projects</Link>
                <Link to="/about" className="transition-colors uppercase hover:opacity-70" style={{ color: currentPath === '/about' ? brandOrange : brandNavy }}>About</Link>
                <Link to="/contact" className="transition-colors uppercase hover:opacity-70" style={{ color: currentPath === '/contact' ? brandOrange : brandNavy }}>Contact</Link>
              </div>

              <div className="flex items-center gap-3">
                <a href={`tel:${phoneRaw}`} className="flex items-center gap-2 px-5 py-3 bg-slate-100 rounded-full text-sm font-bold transition-colors hover:bg-slate-200" style={{ color: brandNavy }}>
                  <span className="material-symbols-outlined text-base" style={{ color: brandOrange }}>call</span>
                  {phone}
                </a>
                <button onClick={openEstimateModal} className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 shadow-md" style={{ backgroundColor: brandOrange }}>
                  Get a Quote
                  <span className="material-symbols-outlined text-base">arrow_outward</span>
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button onClick={toggleMobileMenu} className="p-2" style={{ color: brandNavy }}>
                <span className="material-symbols-outlined text-3xl">
                  {isMobileMenuOpen ? 'close' : 'menu'}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-white border-b border-slate-200 shadow-2xl absolute w-full">
              <div className="px-4 py-6 space-y-4">
                <div className="space-y-3">
                  <Link to="/" onClick={() => handleNavClick('/')} className="block px-2 py-3 text-sm font-bold" style={{ color: brandOrange }}>Home</Link>

                  <div className="border-t border-slate-100">
                    <div className="flex items-center justify-between w-full px-2 py-3">
                      <Link to="/services" onClick={() => handleNavClick('/services')} className="text-sm font-bold hover:opacity-70" style={{ color: brandNavy }}>
                        Services
                      </Link>
                      <button onClick={toggleServicesDropdown} className="p-1 hover:opacity-70" style={{ color: brandNavy }} aria-label="Toggle Services Dropdown">
                        <span className="material-symbols-outlined text-base">
                          {isServicesDropdownOpen ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>
                    </div>
                    {isServicesDropdownOpen && (
                      <div className="pl-4 space-y-2 border-l-2 ml-2" style={{ borderColor: brandOrange }}>
                        {services.map((service) => (
                          <Link
                            key={service}
                            to={`/services/${toSlug(service)}`}
                            onClick={() => handleNavClick(`/services/${toSlug(service)}`)}
                            className="block px-2 py-2 text-sm text-slate-600 hover:text-slate-900 font-medium"
                          >
                            {service}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link to="/projects" onClick={() => handleNavClick('/projects')} className="block px-2 py-3 text-sm font-bold border-t border-slate-100 hover:opacity-70" style={{ color: brandNavy }}>Projects</Link>
                  <Link to="/about" onClick={() => handleNavClick('/about')} className="block px-2 py-3 text-sm font-bold border-t border-slate-100 hover:opacity-70" style={{ color: brandNavy }}>About</Link>
                  <Link to="/contact" onClick={() => handleNavClick('/contact')} className="block px-2 py-3 text-sm font-bold border-t border-slate-100 hover:opacity-70" style={{ color: brandNavy }}>Contact</Link>

                  <div className="pt-2 space-y-2">
                    <a href={`tel:${phoneRaw}`} className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-slate-100 rounded-full text-sm font-bold" style={{ color: brandNavy }}>
                      <span className="material-symbols-outlined text-base" style={{ color: brandOrange }}>call</span>
                      {phone}
                    </a>
                    <button onClick={openEstimateModal} className="w-full px-4 py-3 rounded-full text-sm font-bold text-white" style={{ backgroundColor: brandOrange }}>
                      Get a Quote
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </header>

        <main className="flex-1">

          {/* Hero Section */}
          <section className="relative px-4 sm:px-10 lg:px-20 py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: brandNavy }}>
            <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
            <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: brandOrange }}></div>

            <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 mb-6">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: brandOrange }}></span>
                  <span className="text-xs font-bold tracking-widest uppercase text-white">Comprehensive Property Care</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.08] tracking-tight mb-6">
                  Refined care for<br />
                  <span style={{ color: brandOrange }}>every property.</span>
                </h1>
                <p className="mt-6 text-slate-300 text-lg mb-10 max-w-xl">
                  From HVAC and plumbing to complete remodels, we deliver reliable maintenance, repairs, and improvements for homes and businesses across Windsor and the greater Hartford area.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button onClick={openEstimateModal} className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-white transition-all hover:opacity-90 shadow-lg" style={{ backgroundColor: brandOrange }}>
                    Request a Quote <span className="material-symbols-outlined text-lg">arrow_outward</span>
                  </button>
                  <a href={`tel:${phoneRaw}`} className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 border border-white/20 rounded-full text-base font-bold text-white hover:bg-white/20 transition-colors">
                    <span className="material-symbols-outlined text-lg">call</span> {phone}
                  </a>
                </div>
                <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-lg" style={{ color: brandOrange }}>verified_user</span> Licensed & Insured</span>
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-lg" style={{ color: brandOrange }}>schedule</span> On-Time Service</span>
                  <span className="flex items-center gap-2"><span className="material-symbols-outlined text-lg" style={{ color: brandOrange }}>payments</span> Fair, Upfront Pricing</span>
                </div>
              </div>

              <div className="relative">
                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/3]">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
                    alt="Refined property care"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3 border border-slate-100">
                  <div className="w-11 h-11 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${brandOrange}22` }}>
                    <span className="material-symbols-outlined" style={{ color: brandOrange }}>thumb_up</span>
                  </div>
                  <div>
                    <p className="text-sm font-extrabold" style={{ color: brandNavy }}>200+ Properties</p>
                    <p className="text-xs text-slate-500">Cared for this year</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What We Do Section */}
          <section className="px-4 sm:px-10 lg:px-20 py-24 bg-white">
            <div className="max-w-6xl mx-auto text-center">
              <p className="font-bold tracking-widest text-sm mb-4 uppercase" style={{ color: brandOrange }}>WHAT WE DO</p>
              <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4" style={{ color: brandNavy }}>
                A single, reliable partner<br />for your property.
              </h2>
              <p className="text-slate-500 text-lg mb-16 max-w-2xl mx-auto">
                From routine upkeep to major system replacements, we handle the work with care, consistency, and clear communication.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-12">
                <div className="bg-[#f6f7f5] rounded-2xl p-8 border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-2xl" style={{ color: brandOrange }}>home_repair_service</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>General Maintenance</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Interior and exterior upkeep handled on a schedule that works for you — so small issues never become big ones.
                  </p>
                </div>
                <div className="bg-[#f6f7f5] rounded-2xl p-8 border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-2xl" style={{ color: brandOrange }}>ac_unit</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>HVAC Services</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Complete heating and air conditioning repair, replacement, and seasonal maintenance to keep you comfortable.
                  </p>
                </div>
                <div className="bg-[#f6f7f5] rounded-2xl p-8 border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-2xl" style={{ color: brandOrange }}>handyman</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>Repairs & Remodeling</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Plumbing fixes, drywall, painting, and full-scale updates handled by our own trained professionals.
                  </p>
                </div>
              </div>

              <div className="flex justify-center gap-4">
                <button onClick={openEstimateModal} className="flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 shadow-md" style={{ backgroundColor: brandOrange }}>
                  Request a Quote <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </button>
                <a href={`tel:${phoneRaw}`} className="flex items-center gap-2 px-8 py-3.5 bg-slate-100 border border-slate-200 rounded-full text-sm font-bold hover:bg-slate-200 transition-colors" style={{ color: brandNavy }}>
                  {phone} <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </a>
              </div>
            </div>
          </section>

          {/* Stats / Proof Section */}
          <section className="px-4 sm:px-10 lg:px-20 py-24" style={{ backgroundColor: brandNavy }}>
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
              <div className="flex-1">
                <p className="font-bold tracking-widest text-xs mb-4 uppercase" style={{ color: brandOrange }}>PROVEN, EVERY SEASON</p>
                <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
                  Work that holds up.<br />
                  <span style={{ color: brandOrange }}>Service you can rely on.</span>
                </h2>
                <p className="text-slate-300 text-base leading-relaxed mb-8">
                  We show up when we say we will, communicate clearly, and leave your property better than we found it. That's the standard behind every visit — no shortcuts, no surprises.
                </p>

                <div className="grid grid-cols-3 gap-6 mb-10">
                  <div>
                    <p className="text-5xl md:text-6xl font-extrabold" style={{ color: brandOrange }}>200+</p>
                    <p className="text-xs font-bold text-white uppercase tracking-widest mt-2">Properties Served</p>
                  </div>
                  <div>
                    <p className="text-5xl md:text-6xl font-extrabold" style={{ color: brandOrange }}>4.9</p>
                    <p className="text-xs font-bold text-white uppercase tracking-widest mt-2">Avg. Rating</p>
                  </div>
                  <div>
                    <p className="text-5xl md:text-6xl font-extrabold" style={{ color: brandOrange }}>100%</p>
                    <p className="text-xs font-bold text-white uppercase tracking-widest mt-2">Licensed & Insured</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={openEstimateModal} className="flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 shadow-md" style={{ backgroundColor: brandOrange }}>
                    Request a Quote <span className="material-symbols-outlined text-lg">arrow_outward</span>
                  </button>
                  <a href={`tel:${phoneRaw}`} className="flex items-center gap-2 px-6 py-3.5 bg-white/10 border border-white/20 rounded-full text-sm font-bold text-white hover:bg-white/20 transition-colors">
                    {phone} <span className="material-symbols-outlined text-lg">arrow_outward</span>
                  </a>
                </div>
              </div>

              <div className="flex-1 w-full relative">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/10">
                  <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200&auto=format&fit=crop" alt="Property care in progress" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

                  <div className="absolute bottom-6 left-6 right-6 bg-white p-6 rounded-xl shadow-2xl">
                    <div className="flex gap-1 text-yellow-400 mb-3">
                      <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    </div>
                    <p className="text-slate-700 font-medium italic mb-4">"Consistent, professional, and easy to work with. They keep our property looking sharp year-round and always communicate before they arrive."</p>
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold" style={{ color: brandNavy }}>— Property Manager, Windsor</p>
                      <p className="text-xs text-slate-400 font-semibold uppercase">Recent Review</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* About / Approach Section */}
          <section className="py-24 px-4 sm:px-10 lg:px-20 bg-[#f6f7f5]">
            <div className="max-w-4xl mx-auto text-center">
              <p className="font-bold tracking-widest text-sm mb-4 uppercase" style={{ color: brandOrange }}>OUR APPROACH</p>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-[1.1] mb-6" style={{ color: brandNavy }}>
                Detail-driven.<br />Dependable. Refined.
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-3xl mx-auto">
                Refined Property Care was built on a simple idea: property care should be easy to schedule, clearly priced, and consistently excellent. We focus on a defined set of services, do them well, and communicate every step of the way — so you can trust the work without having to manage it.
              </p>

              <div className="flex flex-wrap justify-center gap-6 mb-12">
                <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-full shadow-sm border border-slate-100">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: brandOrange }}></span>
                  <span className="text-sm font-bold" style={{ color: brandNavy }}>Locally Owned & Operated</span>
                </div>
                <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-full shadow-sm border border-slate-100">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: brandOrange }}></span>
                  <span className="text-sm font-bold" style={{ color: brandNavy }}>Licensed & Insured in Connecticut</span>
                </div>
                <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-full shadow-sm border border-slate-100">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: brandOrange }}></span>
                  <span className="text-sm font-bold" style={{ color: brandNavy }}>Transparent, Upfront Quotes</span>
                </div>
              </div>

              <div className="flex justify-center gap-4">
                <a href={`tel:${phoneRaw}`} className="flex items-center gap-2 px-8 py-3.5 bg-white border border-slate-200 rounded-full text-sm font-bold hover:bg-slate-100 transition-colors" style={{ color: brandNavy }}>
                  {phone} <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </a>
                <button onClick={openEstimateModal} className="flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 shadow-md" style={{ backgroundColor: brandOrange }}>
                  Get a Quote <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </button>
              </div>
            </div>
          </section>

          {/* Services Grid (Updated to match the 6 specific services) */}
          <section className="py-24 px-4 sm:px-10 lg:px-20 bg-white">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <p className="font-bold tracking-widest text-sm mb-4 uppercase" style={{ color: brandOrange }}>OUR SERVICES</p>
                <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4" style={{ color: brandNavy }}>
                  Everything your property needs
                </h2>
                <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                  A focused menu of services delivered with the same care and attention every time.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, i) => {
                  // Map specific icons to the updated services
                  const icons = {
                    'Air Conditioning': 'ac_unit',
                    'General Maintenance': 'home_repair_service',
                    'General Repairs': 'build',
                    'Heating': 'hvac',
                    'Plumbing': 'plumbing',
                    'Remodeling': 'format_paint'
                  };
                  return (
                    <Link
                      key={service}
                      to={`/services/${toSlug(service)}`}
                      className="group bg-[#f6f7f5] rounded-2xl p-8 border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all"
                    >
                      <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                        <span className="material-symbols-outlined text-2xl" style={{ color: brandOrange }}>
                          {icons[service] || 'check_circle'}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold mb-2" style={{ color: brandNavy }}>{service}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">Reliable, professional service with clear pricing.</p>
                      <span className="inline-flex items-center gap-1 mt-4 text-sm font-bold" style={{ color: brandOrange }}>
                        Learn more <span className="material-symbols-outlined text-base">arrow_forward</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-24 px-4 sm:px-10 lg:px-20 bg-[#f6f7f5]">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <p className="font-bold tracking-widest text-sm mb-4 uppercase" style={{ color: brandOrange }}>CLIENT FEEDBACK</p>
                <h2 className="text-3xl md:text-5xl font-extrabold leading-tight" style={{ color: brandNavy }}>
                  What property owners are saying
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-2xl border border-slate-100">
                  <div className="flex gap-1 text-yellow-400 mb-4">
                    {[1,2,3,4,5].map(i => <span key={i} className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                  </div>
                  <p className="text-slate-700 font-medium italic mb-6">"They handle our seasonal maintenance and repairs. Always on time, always tidy, and the communication is excellent. Exactly what we needed."</p>
                  <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                    <p className="text-sm font-bold" style={{ color: brandNavy }}>— Daniel R.</p>
                    <p className="text-xs text-slate-400 font-semibold uppercase">Windsor, CT</p>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl border border-slate-100">
                  <div className="flex gap-1 text-yellow-400 mb-4">
                    {[1,2,3,4,5].map(i => <span key={i} className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                  </div>
                  <p className="text-slate-700 font-medium italic mb-6">"Quick to respond and the quote was exactly what I paid. They fixed a handful of things in one visit and left the place spotless. Highly recommend."</p>
                  <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                    <p className="text-sm font-bold" style={{ color: brandNavy }}>— Rachel M.</p>
                    <p className="text-xs text-slate-400 font-semibold uppercase">Hartford, CT</p>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl border border-slate-100">
                  <div className="flex gap-1 text-yellow-400 mb-4">
                    {[1,2,3,4,5].map(i => <span key={i} className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                  </div>
                  <p className="text-slate-700 font-medium italic mb-6">"Refined Property Care is now our go-to for landscape and handyman work. Professional, reliable, and genuinely easy to deal with."</p>
                  <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                    <p className="text-sm font-bold" style={{ color: brandNavy }}>— Michael T.</p>
                    <p className="text-xs text-slate-400 font-semibold uppercase">Bloomfield, CT</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Banner */}
          <section className="py-20 px-4 sm:px-10 lg:px-20" style={{ backgroundColor: brandNavy }}>
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                Ready for a property you don't have to worry about?
              </h2>
              <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                Get a straightforward quote from Refined Property Care today. No pressure, no surprises.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={openEstimateModal} className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-white transition-all hover:opacity-90 shadow-lg" style={{ backgroundColor: brandOrange }}>
                  Request a Quote <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </button>
                <a href={`tel:${phoneRaw}`} className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 border border-white/20 rounded-full text-base font-bold text-white hover:bg-white/20 transition-colors">
                  <span className="material-symbols-outlined text-lg">call</span> {phone}
                </a>
              </div>
            </div>
          </section>

        </main>

        {/* Footer */}
        <footer className="text-slate-400" style={{ backgroundColor: brandCharcoal }}>
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {/* Company Info */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined" style={{ color: brandOrange }}>domain</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-tight">
                    Refined Property Care LLC<br />
                    Professional property services.
                  </p>
                </div>
                <div className="space-y-3 text-sm text-slate-300">
                  <p className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-sm" style={{ color: brandOrange }}>call</span>
                    {phone}
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-sm" style={{ color: brandOrange }}>mail</span>
                    {email}
                  </p>
                  <p className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-sm mt-0.5" style={{ color: brandOrange }}>location_on</span>
                    {address}
                  </p>
                </div>
              </div>

              {/* Services Links */}
              <div>
                <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Services</h3>
                <ul className="space-y-3 text-sm font-semibold">
                  {services.slice(0, 4).map((s) => (
                    <li key={s}><Link to={`/services/${toSlug(s)}`} className="hover:text-white transition-colors">{s}</Link></li>
                  ))}
                </ul>
              </div>

              {/* Company Links */}
              <div>
                <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Company</h3>
                <ul className="space-y-3 text-sm font-semibold">
                  <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
                  <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
                  <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                </ul>
              </div>

              {/* Legal & Policies */}
              <div>
                <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Legal & Policies</h3>
                <ul className="space-y-3 text-sm font-semibold">
                  <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Statement</Link></li>
                  <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                  <li><Link to="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link></li>
                </ul>
              </div>
            </div>

            {/* Footer Bottom */}
            <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
              <p>© {new Date().getFullYear()} Refined Property Care LLC. All rights reserved.</p>
              <div className="flex items-center gap-6">
                <p className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">verified_user</span>
                  Licensed & Insured in Connecticut
                </p>
              </div>
            </div>
          </div>
        </footer>

      </div>

      {/* Quote Request Modal */}
      {isEstimateModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl relative border border-slate-200">
            <button onClick={closeEstimateModal} className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>

            {isSubmitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: `${brandOrange}22` }}>
                  <span className="material-symbols-outlined text-3xl" style={{ color: brandOrange }}>check_circle</span>
                </div>
                <h2 className="text-2xl font-bold mb-2" style={{ color: brandNavy }}>Request Received</h2>
                <p className="text-slate-500 text-sm mb-6">Thank you! We'll be in touch shortly to confirm the details.</p>
                <button onClick={closeEstimateModal} className="px-6 py-3 rounded-full text-sm font-bold text-white" style={{ backgroundColor: brandOrange }}>
                  Done
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-2" style={{ color: brandNavy }}>Request a Quote</h2>
                <p className="text-slate-500 text-sm mb-6">Fill out the form and we'll get back to you promptly.</p>
                <form className="space-y-4" onSubmit={handleModalSubmit}>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                    <input type="text" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-slate-900 placeholder-slate-400 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
                    <input type="email" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-slate-900 placeholder-slate-400 outline-none transition-all" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-slate-900 placeholder-slate-400 outline-none transition-all" placeholder="(860) 000-0000" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Service Needed</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-slate-900 outline-none transition-all appearance-none">
                      {services.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea rows="3" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-slate-900 placeholder-slate-400 outline-none transition-all resize-none" placeholder="Tell us about the project..."></textarea>
                  </div>
                  <button type="submit" className="w-full py-3.5 text-white font-bold rounded-lg transition-colors mt-2 hover:opacity-90" style={{ backgroundColor: brandOrange }}>
                    Submit Request
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default HomePage;