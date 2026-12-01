import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isEstimateModalOpen, setIsEstimateModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentPath = '/about';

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
                  <Link to="/" onClick={() => handleNavClick('/')} className="block px-2 py-3 text-sm font-bold hover:opacity-70" style={{ color: brandNavy }}>Home</Link>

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
                  <Link to="/about" onClick={() => handleNavClick('/about')} className="block px-2 py-3 text-sm font-bold border-t border-slate-100" style={{ color: brandOrange }}>About</Link>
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

            <div className="max-w-4xl mx-auto relative z-10 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 mb-6">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: brandOrange }}></span>
                <span className="text-xs font-bold tracking-widest uppercase text-white">About Refined Property Care</span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-6">
                Care that shows.<br />
                <span style={{ color: brandOrange }}>Standards that hold.</span>
              </h1>
              <p className="mt-6 text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
                Refined Property Care LLC is a locally owned, Connecticut-based property services company serving Windsor and the greater Hartford area with dependable HVAC, plumbing, maintenance, and remodeling work.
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

          {/* Our Story Section */}
          <section className="px-4 sm:px-10 lg:px-20 py-24 bg-white">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
              <div className="flex-1">
                <p className="font-bold tracking-widest text-sm mb-4 uppercase" style={{ color: brandOrange }}>OUR STORY</p>
                <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6" style={{ color: brandNavy }}>
                  Built on doing the work right.
                </h2>
                <div className="space-y-5 text-slate-600 text-base leading-relaxed">
                  <p>
                    Refined Property Care LLC was founded by Yaakov Schectman with a clear purpose: to offer property owners a service they can actually rely on — one built around clear communication, fair pricing, and work that is done properly the first time.
                  </p>
                  <p>
                    We noticed that property care, for many homeowners and property managers, had become frustrating: inconsistent scheduling, vague quotes, and work that didn't match expectations. Rather than expand into everything, we chose to focus on a defined set of services and deliver them with care and consistency.
                  </p>
                  <p>
                    That focus is what "Refined" means to us. It's not about doing more — it's about doing it better, with attention to detail and respect for your property.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 mt-8">
                  <div className="flex items-center gap-3 bg-[#f6f7f5] px-5 py-3 rounded-full shadow-sm border border-slate-100">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: brandOrange }}></span>
                    <span className="text-sm font-bold" style={{ color: brandNavy }}>Locally Owned & Operated</span>
                  </div>
                  <div className="flex items-center gap-3 bg-[#f6f7f5] px-5 py-3 rounded-full shadow-sm border border-slate-100">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: brandOrange }}></span>
                    <span className="text-sm font-bold" style={{ color: brandNavy }}>Licensed & Insured in Connecticut</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 w-full">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-slate-100 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
                    alt="Refined Property Care work"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 bg-white p-5 rounded-xl shadow-xl flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${brandOrange}22` }}>
                      <span className="material-symbols-outlined" style={{ color: brandOrange }}>verified</span>
                    </div>
                    <div>
                      <p className="text-sm font-extrabold" style={{ color: brandNavy }}>Our Promise</p>
                      <p className="text-xs text-slate-500">Clear pricing. Reliable scheduling. Work done right.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What Guides Us Section */}
          <section className="px-4 sm:px-10 lg:px-20 py-24 bg-[#f6f7f5]">
            <div className="max-w-6xl mx-auto text-center">
              <p className="font-bold tracking-widest text-sm mb-4 uppercase" style={{ color: brandOrange }}>WHAT GUIDES US</p>
              <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4" style={{ color: brandNavy }}>
                The standards behind every visit.
              </h2>
              <p className="text-slate-500 text-lg mb-16 max-w-2xl mx-auto">
                Three principles that shape how we operate, every day and on every job.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-12">
                <div className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-[#f6f7f5] shadow-sm flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-2xl" style={{ color: brandOrange }}>handshake</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>Reliability First</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    We show up when we say we will, keep you informed, and finish the job as scheduled. Consistency is the baseline, not the bonus.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-[#f6f7f5] shadow-sm flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-2xl" style={{ color: brandOrange }}>price_check</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>Upfront Pricing</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    You receive a clear quote before work begins. The price we agree on is the price you pay — no surprises after the fact.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-[#f6f7f5] shadow-sm flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-2xl" style={{ color: brandOrange }}>cleaning_services</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>Respect for Your Property</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    We treat your home or building as if it were our own — clean work areas, careful handling, and a tidy finish at the end of each visit.
                  </p>
                </div>
              </div>

              <div className="flex justify-center gap-4">
                <button onClick={openEstimateModal} className="flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 shadow-md" style={{ backgroundColor: brandOrange }}>
                  Request a Quote <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </button>
                <a href={`tel:${phoneRaw}`} className="flex items-center gap-2 px-8 py-3.5 bg-white border border-slate-200 rounded-full text-sm font-bold hover:bg-slate-100 transition-colors" style={{ color: brandNavy }}>
                  {phone} <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </a>
              </div>
            </div>
          </section>

          {/* How We Work Section */}
          <section className="px-4 sm:px-10 lg:px-20 py-24" style={{ backgroundColor: brandNavy }}>
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <p className="font-bold tracking-widest text-xs mb-4 uppercase" style={{ color: brandOrange }}>HOW WE WORK</p>
                <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                  Simple process. Clear results.
                </h2>
                <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                  We keep the process straightforward so you always know what to expect.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: `${brandOrange}22` }}>
                    <span className="material-symbols-outlined text-xl" style={{ color: brandOrange }}>call</span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: brandOrange }}>Step 01</p>
                  <h3 className="text-xl font-bold text-white mb-3">Get in Touch</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Call, email, or submit a request online. Tell us what your property needs and we'll confirm the details.
                  </p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: `${brandOrange}22` }}>
                    <span className="material-symbols-outlined text-xl" style={{ color: brandOrange }}>request_quote</span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: brandOrange }}>Step 02</p>
                  <h3 className="text-xl font-bold text-white mb-3">Clear Quote</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    You receive a straightforward quote with the scope of work and price — no hidden fees or vague estimates.
                  </p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: `${brandOrange}22` }}>
                    <span className="material-symbols-outlined text-xl" style={{ color: brandOrange }}>task_alt</span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: brandOrange }}>Step 03</p>
                  <h3 className="text-xl font-bold text-white mb-3">Work Completed</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    We arrive on schedule, do the work as agreed, and leave the property clean and finished.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Service Area Section */}
          <section className="py-24 px-4 sm:px-10 lg:px-20 bg-white">
            <div className="max-w-4xl mx-auto text-center">
              <p className="font-bold tracking-widest text-sm mb-4 uppercase" style={{ color: brandOrange }}>WHERE WE SERVE</p>
              <h2 className="text-3xl md:text-5xl font-extrabold leading-[1.1] mb-6" style={{ color: brandNavy }}>
                Local to Windsor.<br />Serving Greater Hartford.
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                We are based in Windsor, Connecticut and serve surrounding communities across Hartford County. If you're nearby and not sure if we cover your area, reach out — we're happy to confirm.
              </p>

              <div className="flex flex-wrap justify-center gap-3 mb-12">
                {['Windsor', 'Hartford', 'Bloomfield', 'South Windsor', 'East Hartford', 'Windsor Locks', 'Wethersfield', 'Manchester'].map((area) => (
                  <span key={area} className="px-5 py-2.5 rounded-full border border-slate-200 bg-[#f6f7f5] text-slate-700 text-sm font-semibold">
                    {area}
                  </span>
                ))}
              </div>

              <div className="flex justify-center gap-4">
                <a href={`tel:${phoneRaw}`} className="flex items-center gap-2 px-8 py-3.5 bg-[#f6f7f5] border border-slate-200 rounded-full text-sm font-bold hover:bg-slate-100 transition-colors" style={{ color: brandNavy }}>
                  {phone} <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </a>
                <button onClick={openEstimateModal} className="flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 shadow-md" style={{ backgroundColor: brandOrange }}>
                  Get a Quote <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </button>
              </div>
            </div>
          </section>

          {/* CTA Banner */}
          <section className="py-20 px-4 sm:px-10 lg:px-20" style={{ backgroundColor: brandNavy }}>
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                Let's take care of your property.
              </h2>
              <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                Request a quote from Refined Property Care and see how straightforward property care can be.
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
                <h3 className="text-white font-bold text-xs tracking-widest uppercase mb-6">Legal & Policies</h3>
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

export default About;