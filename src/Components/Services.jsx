import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Services() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isEstimateModalOpen, setIsEstimateModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentPath = '/services';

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
  const brandNavy = "#1F3D2E";
  const brandOrange = "#C8A04A";
  const brandCharcoal = "#16241C";

  // Contact Details
  const phone = "210-432-9056";
  const phoneRaw = "2104329056";
  const email = "admin@refinedpropertycarellc.com";
  const address = "38 East St, Windsor, CT 06095, United States";

  // Services with details (Updated to match screenshot)
  const services = [
    {
      name: 'Air Conditioning',
      icon: 'ac_unit',
      tagline: 'Stay cool and comfortable all summer.',
      description: 'Complete AC repair, seasonal maintenance, and new system installations for homes and businesses. We keep your air cold and your energy bills reasonable.',
      features: ['AC repair & diagnostics', 'New system installation', 'Seasonal tune-ups', 'Ductwork & airflow checks']
    },
    {
      name: 'General Maintenance',
      icon: 'home_repair_service',
      tagline: 'Routine upkeep that protects your investment.',
      description: 'Scheduled property inspections and preventative care. We catch the small issues before they turn into expensive emergencies.',
      features: ['Seasonal property checks', 'Preventative upkeep', 'Multi-property scheduling', 'Exterior & interior care']
    },
    {
      name: 'General Repairs',
      icon: 'build',
      tagline: 'The to-do list, handled in one visit.',
      description: 'From drywall patching and painting to minor carpentry and fixture replacements. If it needs fixing, we have the tools and the expertise.',
      features: ['Drywall & painting', 'Door & window fixes', 'Deck & trim repairs', 'Fixture replacements']
    },
    {
      name: 'Heating',
      icon: 'hvac',
      tagline: 'Reliable warmth when you need it most.',
      description: 'Furnace and boiler repairs, maintenance, and replacements. We ensure your heating system is running safely and efficiently before the cold hits.',
      features: ['Furnace repair & install', 'Boiler servicing', 'Heating tune-ups', 'Thermostat upgrades']
    },
    {
      name: 'Plumbing',
      icon: 'plumbing',
      tagline: 'Fast fixes for leaks, clogs, and breaks.',
      description: 'Leaky faucets, running toilets, clogged drains, or burst pipes — our team handles plumbing issues quickly to prevent water damage.',
      features: ['Leak detection & repair', 'Drain clearing', 'Water heater service', 'Fixture installation']
    },
    {
      name: 'Remodeling',
      icon: 'format_paint',
      tagline: 'Transform your space without the stress.',
      description: 'Kitchen and bathroom updates, basement finishing, and full interior remodels. We handle the project from demo to final walkthrough.',
      features: ['Kitchen & bath remodels', 'Basement finishing', 'Flooring & tile', 'Interior build-outs']
    }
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
                <Link to="/" className="transition-colors uppercase hover:opacity-70">Home</Link>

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
                          key={service.name}
                          to={`/services/${toSlug(service.name)}`}
                          onClick={() => handleNavClick(`/services/${toSlug(service.name)}`)}
                          className="block px-5 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors font-medium"
                        >
                          {service.name}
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
                      <Link to="/services" onClick={() => handleNavClick('/services')} className="text-sm font-bold hover:opacity-70" style={{ color: brandOrange }}>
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
                            key={service.name}
                            to={`/services/${toSlug(service.name)}`}
                            onClick={() => handleNavClick(`/services/${toSlug(service.name)}`)}
                            className="block px-2 py-2 text-sm text-slate-600 hover:text-slate-900 font-medium"
                          >
                            {service.name}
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
          <section className="relative px-4 sm:px-10 lg:px-20 py-24 lg:py-28 overflow-hidden text-center" style={{ backgroundColor: brandNavy }}>
            <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
            <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: brandOrange }}></div>

            <div className="max-w-4xl mx-auto relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 mb-6">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: brandOrange }}></span>
                <span className="text-xs font-bold tracking-widest uppercase text-white">What We Offer</span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-6">
                Services built around<br />
                <span style={{ color: brandOrange }}>your property.</span>
              </h1>
              <p className="mt-6 text-slate-300 text-lg max-w-2xl mx-auto mb-10">
                A focused menu of property care services — done consistently, priced clearly, and delivered by a team that shows up on time.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button onClick={openEstimateModal} className="flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-white transition-all hover:opacity-90 shadow-lg" style={{ backgroundColor: brandOrange }}>
                  Request a Quote <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </button>
                <a href={`tel:${phoneRaw}`} className="flex items-center gap-2 px-8 py-3.5 bg-white/10 border border-white/20 rounded-full text-base font-bold text-white hover:bg-white/20 transition-colors">
                  <span className="material-symbols-outlined text-lg">call</span> {phone}
                </a>
              </div>
            </div>
          </section>

          {/* Quick Service Nav Pills */}
          <section className="px-4 sm:px-10 lg:px-20 py-10 bg-white border-b border-slate-200">
            <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-3">
              {services.map((service) => (
                <a
                  key={service.name}
                  href={`#${toSlug(service.name)}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-[#f6f7f5] text-sm font-semibold text-slate-700 hover:border-slate-300 hover:shadow-sm transition-all"
                >
                  <span className="material-symbols-outlined text-base" style={{ color: brandOrange }}>{service.icon}</span>
                  {service.name}
                </a>
              ))}
            </div>
          </section>

          {/* Services Detail Section */}
          <section className="px-4 sm:px-10 lg:px-20 py-20 bg-white">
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

              <div className="space-y-8">
                {services.map((service, i) => (
                  <div
                    key={service.name}
                    id={toSlug(service.name)}
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-slate-100 p-8 lg:p-10 ${
                      i % 2 === 0 ? 'bg-[#f6f7f5]' : 'bg-white'
                    }`}
                  >
                    <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${brandOrange}22` }}>
                          <span className="material-symbols-outlined text-2xl" style={{ color: brandOrange }}>{service.icon}</span>
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: brandOrange }}>Service {String(i + 1).padStart(2, '0')}</p>
                          <h3 className="text-2xl md:text-3xl font-extrabold" style={{ color: brandNavy }}>{service.name}</h3>
                        </div>
                      </div>
                      <p className="text-lg font-semibold mb-2" style={{ color: brandNavy }}>{service.tagline}</p>
                      <p className="text-slate-600 leading-relaxed mb-6">{service.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-sm text-slate-700">
                            <span className="material-symbols-outlined text-base" style={{ color: brandOrange }}>check_circle</span>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                        <div className="flex items-center gap-2 mb-4">
                          <span className="material-symbols-outlined text-lg" style={{ color: brandOrange }}>bolt</span>
                          <p className="text-sm font-bold" style={{ color: brandNavy }}>Ready to get started?</p>
                        </div>
                        <p className="text-sm text-slate-600 mb-4">
                          Get a clear, upfront quote for {service.name.toLowerCase()} — no pressure, no surprises.
                        </p>
                        <div className="space-y-2">
                          <button onClick={openEstimateModal} className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-white transition-all hover:opacity-90" style={{ backgroundColor: brandOrange }}>
                            Request a Quote <span className="material-symbols-outlined text-base">arrow_outward</span>
                          </button>
                          <a href={`tel:${phoneRaw}`} className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-slate-100 rounded-full text-sm font-bold hover:bg-slate-200 transition-colors" style={{ color: brandNavy }}>
                            <span className="material-symbols-outlined text-base" style={{ color: brandOrange }}>call</span>
                            {phone}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="px-4 sm:px-10 lg:px-20 py-24" style={{ backgroundColor: brandNavy }}>
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <p className="font-bold tracking-widest text-xs mb-4 uppercase" style={{ color: brandOrange }}>WHY REFINED PROPERTY CARE</p>
                <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                  Built on reliability, not promises.
                </h2>
                <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                  Every service we offer is delivered by the same standards that earned us our reputation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                  <span className="material-symbols-outlined text-3xl mb-4" style={{ color: brandOrange }}>schedule</span>
                  <h3 className="text-xl font-bold text-white mb-3">Always On Time</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    We schedule clearly and show up when we say we will. No vague arrival windows or missed appointments.
                  </p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                  <span className="material-symbols-outlined text-3xl mb-4" style={{ color: brandOrange }}>payments</span>
                  <h3 className="text-xl font-bold text-white mb-3">Clear, Upfront Pricing</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    The quote you receive is the price you pay. No surprise add-ons, no hidden fees, no pressure.
                  </p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                  <span className="material-symbols-outlined text-3xl mb-4" style={{ color: brandOrange }}>verified_user</span>
                  <h3 className="text-xl font-bold text-white mb-3">Licensed & Insured</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Fully licensed and insured in Connecticut, so your property is protected on every job we take on.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Banner */}
          <section className="py-20 px-4 sm:px-10 lg:px-20 bg-[#f6f7f5]">
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4" style={{ color: brandNavy }}>
                Not sure which service you need?
              </h2>
              <p className="text-slate-500 text-lg mb-8 max-w-2xl mx-auto">
                Call us or request a quote — we'll help you figure out exactly what your property needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={openEstimateModal} className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-white transition-all hover:opacity-90 shadow-lg" style={{ backgroundColor: brandOrange }}>
                  Request a Quote <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </button>
                <a href={`tel:${phoneRaw}`} className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white border border-slate-200 rounded-full text-base font-bold hover:bg-slate-100 transition-colors" style={{ color: brandNavy }}>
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

              <div>
                <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Services</h3>
                <ul className="space-y-3 text-sm font-semibold">
                  {services.slice(0, 4).map((s) => (
                    <li key={s.name}><Link to={`/services/${toSlug(s.name)}`} className="hover:text-white transition-colors">{s.name}</Link></li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Company</h3>
                <ul className="space-y-3 text-sm font-semibold">
                  <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
                  <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
                  <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Legal & Policies</h3>
                <ul className="space-y-3 text-sm font-semibold">
                  <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Statement</Link></li>
                  <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                  <li><Link to="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link></li>
                </ul>
              </div>
            </div>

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
                        <option key={s.name}>{s.name}</option>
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

export default Services;