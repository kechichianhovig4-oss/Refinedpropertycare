import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Contact() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isEstimateModalOpen, setIsEstimateModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentPath = '/contact';

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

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

  const handleModalSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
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

  // Form Handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        message: ''
      });
      setTimeout(() => setSubmitSuccess(false), 6000);
    }, 1500);
  };

  // Service areas — real CT towns
  const serviceAreas = [
    'Windsor', 'Hartford', 'Bloomfield', 'South Windsor',
    'East Hartford', 'Windsor Locks', 'Wethersfield', 'Manchester',
    'Farmington', 'Simsbury', 'Avon', 'Rocky Hill'
  ];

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
                  <Link to="/about" onClick={() => handleNavClick('/about')} className="block px-2 py-3 text-sm font-bold border-t border-slate-100 hover:opacity-70" style={{ color: brandNavy }}>About</Link>
                  <Link to="/contact" onClick={() => handleNavClick('/contact')} className="block px-2 py-3 text-sm font-bold border-t border-slate-100" style={{ color: brandOrange }}>Contact</Link>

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
                <span className="text-xs font-bold tracking-widest uppercase text-white">Get In Touch</span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-6">
                Let's talk about<br />
                <span style={{ color: brandOrange }}>your property.</span>
              </h1>
              <p className="mt-6 text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
                Request a quote, schedule service, or just ask a question. We respond promptly and never pressure you into anything.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#contact-form" className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-white transition-all hover:opacity-90 shadow-lg" style={{ backgroundColor: brandOrange }}>
                  Request a Quote <span className="material-symbols-outlined text-lg">arrow_downward</span>
                </a>
                <a href={`tel:${phoneRaw}`} className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 border border-white/20 rounded-full text-base font-bold text-white hover:bg-white/20 transition-colors">
                  <span className="material-symbols-outlined text-lg">call</span> {phone}
                </a>
              </div>
            </div>
          </section>

          {/* Quick Contact Bar */}
          <section className="bg-white py-10 px-4 sm:px-10 lg:px-20 border-b border-slate-200">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${brandOrange}22` }}>
                  <span className="material-symbols-outlined text-2xl" style={{ color: brandOrange }}>call</span>
                </div>
                <div>
                  <p className="font-bold text-xs tracking-widest uppercase mb-1" style={{ color: brandOrange }}>Phone</p>
                  <a href={`tel:${phoneRaw}`} className="font-bold text-lg hover:opacity-70 transition-opacity" style={{ color: brandNavy }}>{phone}</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${brandOrange}22` }}>
                  <span className="material-symbols-outlined text-2xl" style={{ color: brandOrange }}>mail</span>
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs tracking-widest uppercase mb-1" style={{ color: brandOrange }}>Email</p>
                  <a href={`mailto:${email}`} className="font-bold text-sm sm:text-base hover:opacity-70 transition-opacity break-all" style={{ color: brandNavy }}>{email}</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${brandOrange}22` }}>
                  <span className="material-symbols-outlined text-2xl" style={{ color: brandOrange }}>location_on</span>
                </div>
                <div>
                  <p className="font-bold text-xs tracking-widest uppercase mb-1" style={{ color: brandOrange }}>Office</p>
                  <p className="font-bold text-sm sm:text-base leading-snug" style={{ color: brandNavy }}>{address}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Form Section */}
          <section id="contact-form" className="px-4 sm:px-10 lg:px-20 py-24 bg-[#f6f7f5]">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">

              {/* Form Area */}
              <div className="flex-1">
                <p className="font-bold tracking-widest text-sm mb-3 uppercase" style={{ color: brandOrange }}>REQUEST A QUOTE</p>
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: brandNavy }}>Send us the details</h2>
                <p className="text-slate-600 text-lg mb-10">
                  Fill out the form and one of our team members will follow up promptly to confirm scope and pricing.
                </p>

                {/* Success Message */}
                {submitSuccess && (
                  <div className="mb-6 p-4 bg-white border border-slate-200 rounded-lg flex items-center gap-3 shadow-sm">
                    <span className="material-symbols-outlined" style={{ color: brandOrange }}>check_circle</span>
                    <p className="font-medium text-slate-700">Thank you! Your request has been submitted. We'll be in touch shortly.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: brandNavy }}>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-slate-900 placeholder-slate-400 outline-none transition-all"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: brandNavy }}>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-slate-900 placeholder-slate-400 outline-none transition-all"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: brandNavy }}>Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-slate-900 placeholder-slate-400 outline-none transition-all"
                        placeholder="(860) 000-0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: brandNavy }}>Service Type *</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-slate-900 outline-none transition-all appearance-none"
                      >
                        <option value="" disabled>Select Service</option>
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: brandNavy }}>Preferred Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-slate-500 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: brandNavy }}>Tell us about the project</label>
                    <textarea
                      rows="5"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent text-slate-900 placeholder-slate-400 outline-none transition-all resize-none"
                      placeholder="Describe what your property needs..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 text-white font-bold rounded-lg transition-colors text-lg shadow-md flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`}
                    style={{ backgroundColor: brandOrange }}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="material-symbols-outlined animate-spin">refresh</span>
                        Submitting...
                      </>
                    ) : (
                      'Submit Request'
                    )}
                  </button>
                </form>
              </div>

              {/* Sidebar Area */}
              <div className="lg:w-[380px] flex flex-col gap-8">

                {/* Hours Card */}
                <div className="rounded-2xl p-8 border border-slate-200 bg-white">
                  <h3 className="text-xl font-bold mb-6" style={{ color: brandNavy }}>Hours of Operation</h3>
                  <div className="space-y-4 text-slate-600 text-sm">
                    <div className="flex justify-between items-center border-b border-slate-200 pb-4">
                      <span>Monday – Friday</span>
                      <span className="font-bold" style={{ color: brandNavy }}>7:00 AM – 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-200 pb-4">
                      <span>Saturday</span>
                      <span className="font-bold" style={{ color: brandNavy }}>8:00 AM – 2:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Sunday</span>
                      <span className="font-bold" style={{ color: brandOrange }}>Closed</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <p className="text-xs text-slate-500 leading-relaxed">
                      For urgent property issues outside regular hours, call us directly — we'll do our best to respond.
                    </p>
                  </div>
                </div>

                {/* Address / Directions Card */}
                <div className="rounded-2xl p-8 border border-slate-200 bg-white">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="material-symbols-outlined" style={{ color: brandOrange }}>location_on</span>
                    <h3 className="text-lg font-bold" style={{ color: brandNavy }}>Our Location</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">
                    {address}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-white text-sm font-bold rounded-lg transition-colors hover:opacity-90"
                    style={{ backgroundColor: brandOrange }}
                  >
                    GET DIRECTIONS <span className="material-symbols-outlined text-base">arrow_outward</span>
                  </a>
                </div>

                {/* Trust Card */}
                <div className="rounded-2xl p-8 border border-slate-200 bg-white">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="material-symbols-outlined" style={{ color: brandOrange }}>verified_user</span>
                    <h3 className="text-lg font-bold" style={{ color: brandNavy }}>Clear & Upfront</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Licensed & insured in Connecticut. You receive a clear quote before work begins — no hidden fees, no surprises.
                  </p>
                </div>

              </div>

            </div>
          </section>

          {/* Service Areas Section */}
          <section className="py-24 px-4 sm:px-10 lg:px-20 bg-white">
            <div className="max-w-6xl mx-auto text-center">
              <p className="font-bold tracking-widest text-sm mb-4 uppercase" style={{ color: brandOrange }}>WHERE WE SERVE</p>
              <h2 className="text-3xl md:text-5xl font-extrabold leading-[1.1] mb-6" style={{ color: brandNavy }}>
                Local to Windsor.<br />Serving Greater Hartford.
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                Based in Windsor, Connecticut, we serve surrounding communities across Hartford County. Not sure if we cover your area? Just reach out.
              </p>

              <div className="flex flex-wrap justify-center gap-3 mb-12">
                {serviceAreas.map((area) => (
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
                Straightforward service starts here.
              </h2>
              <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                Call, email, or submit a request — whichever is easiest for you.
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

export default Contact;