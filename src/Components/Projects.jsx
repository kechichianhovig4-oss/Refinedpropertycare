import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Projects() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isEstimateModalOpen, setIsEstimateModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  const currentPath = '/projects';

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

  // Project Data — 2026, real Connecticut locations (Updated to reflect new services)
  const projects = [
    {
      title: 'Commercial HVAC Upgrade — Day Hill Road',
      location: 'Windsor, CT',
      date: 'April 2026',
      category: 'Air Conditioning',
      img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop',
      desc: 'Complete rooftop unit replacement and ductwork balancing for a commercial office building.'
    },
    {
      title: 'Bathroom Remodel — Asylum Hill',
      location: 'Hartford, CT',
      date: 'May 2026',
      category: 'Remodeling',
      img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop',
      desc: 'Full gut remodel of a historic home bathroom, including new tile, vanity, and modern fixtures.'
    },
    {
      title: 'Furnace Replacement — Bloomfield Center',
      location: 'Bloomfield, CT',
      date: 'May 2026',
      category: 'Heating',
      img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop',
      desc: 'Removed aging oil furnace and installed a high-efficiency natural gas heating system.'
    },
    {
      title: 'Sewer Line Repair — South Windsor',
      location: 'South Windsor, CT',
      date: 'June 2026',
      category: 'Plumbing',
      img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800&auto=format&fit=crop',
      desc: 'Excavation and replacement of a collapsed clay sewer line serving a residential property.'
    },
    {
      title: 'Drywall & Painting — East Hartford',
      location: 'East Hartford, CT',
      date: 'June 2026',
      category: 'General Repairs',
      img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=800&auto=format&fit=crop',
      desc: 'Repaired water-damaged ceilings and repainted the entire first floor of a colonial home.'
    },
    {
      title: 'Central AC Install — Windsor Locks',
      location: 'Windsor Locks, CT',
      date: 'July 2026',
      category: 'Air Conditioning',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
      desc: 'Designed and installed a new central air conditioning system for a 2,400 sq ft home.'
    },
    {
      title: 'Kitchen Renovation — Wethersfield',
      location: 'Wethersfield, CT',
      date: 'August 2026',
      category: 'Remodeling',
      img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop',
      desc: 'Full kitchen remodel featuring new cabinetry, quartz countertops, and updated electrical.'
    },
    {
      title: 'Routine Maintenance — Manchester',
      location: 'Manchester, CT',
      date: 'August 2026',
      category: 'General Maintenance',
      img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
      desc: 'Scheduled preventative maintenance and HVAC tune-ups for a multi-tenant commercial plaza.'
    },
    {
      title: 'Radiator & Boiler Service — Windsor Center',
      location: 'Windsor, CT',
      date: 'October 2026',
      category: 'Heating',
      img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop',
      desc: 'Pre-season boiler cleaning, repair of leaking valves, and radiator bleeding for a vintage home.'
    },
    {
      title: 'Water Heater Replacement — Hartford West End',
      location: 'Hartford, CT',
      date: 'November 2026',
      category: 'Plumbing',
      img: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=800&auto=format&fit=crop',
      desc: 'Emergency replacement of a failed 50-gallon water heater with a new energy-efficient model.'
    },
    {
      title: 'Deck Repair & Rebuild — Bloomfield',
      location: 'Bloomfield, CT',
      date: 'November 2026',
      category: 'General Repairs',
      img: 'https://images.unsplash.com/photo-1595872018818-97555653a011?q=80&w=800&auto=format&fit=crop',
      desc: 'Replaced rotting joists and decking boards, and applied new weather-proof sealant.'
    },
    {
      title: 'Commercial Office Remodel — South Windsor',
      location: 'South Windsor, CT',
      date: 'December 2026',
      category: 'Remodeling',
      img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
      desc: 'Interior build-out and remodeling of a 2,000 sq ft office space, including framing and finishing.'
    }
  ];

  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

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

                  <Link to="/projects" onClick={() => handleNavClick('/projects')} className="block px-2 py-3 text-sm font-bold border-t border-slate-100" style={{ color: brandOrange }}>Projects</Link>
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

            <div className="max-w-4xl mx-auto relative z-10 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 mb-6">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: brandOrange }}></span>
                <span className="text-xs font-bold tracking-widest uppercase text-white">2026 Project Gallery</span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-6">
                Work completed.<br />
                <span style={{ color: brandOrange }}>Properties improved.</span>
              </h1>
              <p className="mt-6 text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
                A look at recent Refined Property Care projects across Windsor and the greater Hartford area — completed throughout 2026.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={openEstimateModal} className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-white transition-all hover:opacity-90 shadow-lg" style={{ backgroundColor: brandOrange }}>
                  Start Your Project <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </button>
                <a href={`tel:${phoneRaw}`} className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 border border-white/20 rounded-full text-base font-bold text-white hover:bg-white/20 transition-colors">
                  <span className="material-symbols-outlined text-lg">call</span> {phone}
                </a>
              </div>
            </div>
          </section>

          {/* Filter Bar */}
          <section className="px-4 sm:px-10 lg:px-20 py-10 bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className="px-5 py-2.5 rounded-full text-sm font-bold transition-all border"
                    style={{
                      backgroundColor: activeFilter === cat ? brandNavy : '#f6f7f5',
                      color: activeFilter === cat ? '#ffffff' : brandNavy,
                      borderColor: activeFilter === cat ? brandNavy : '#e2e8f0'
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Projects Grid */}
          <section className="py-24 px-4 sm:px-10 lg:px-20 bg-[#f6f7f5]">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
                <div>
                  <p className="font-bold tracking-widest text-sm mb-3 uppercase" style={{ color: brandOrange }}>SELECTED PROJECTS</p>
                  <h2 className="text-3xl md:text-4xl font-extrabold leading-tight" style={{ color: brandNavy }}>
                    {activeFilter === 'All' ? 'All 2026 Projects' : activeFilter}
                  </h2>
                </div>
                <p className="text-slate-500 text-sm font-semibold">
                  Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, i) => (
                  <div
                    key={i}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all flex flex-col"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={project.img}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white shadow-md" style={{ backgroundColor: brandOrange }}>
                          {project.category}
                        </span>
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/95 text-slate-700 shadow-md backdrop-blur">
                          {project.date}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-lg font-bold mb-2 leading-tight" style={{ color: brandNavy }}>{project.title}</h3>
                      <p className="text-xs font-semibold mb-3 flex items-center gap-1.5" style={{ color: brandOrange }}>
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        {project.location}
                      </p>
                      <p className="text-slate-600 text-sm leading-relaxed mb-5 flex-1">{project.desc}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Completed</span>
                        <span className="material-symbols-outlined text-lg" style={{ color: brandOrange }}>check_circle</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredProjects.length === 0 && (
                <div className="text-center py-16">
                  <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
                  <p className="text-slate-500 text-lg">No projects in this category yet.</p>
                </div>
              )}
            </div>
          </section>

          {/* CTA Banner */}
          <section className="py-20 px-4 sm:px-10 lg:px-20" style={{ backgroundColor: brandNavy }}>
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                Your property could be next.
              </h2>
              <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                Tell us what you're working on and we'll put together a straightforward quote.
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

export default Projects;