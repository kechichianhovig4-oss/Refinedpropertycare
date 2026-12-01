import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Privacy() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isEstimateModalOpen, setIsEstimateModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentPath = '/privacy';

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

  // Services Navigation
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
                <Link to="/" className="transition-colors uppercase hover:opacity-70">Home</Link>

                {/* Services Dropdown */}
                <div className="relative flex items-center gap-1">
                  <Link
                    to="/services"
                    onClick={() => handleNavClick('/services')}
                    className="transition-colors uppercase hover:opacity-70"
                  >
                    Services
                  </Link>
                  <button
                    onClick={toggleServicesDropdown}
                    className="flex items-center justify-center transition-colors hover:opacity-70"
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

                <Link to="/projects" className="transition-colors uppercase hover:opacity-70">Projects</Link>
                <Link to="/about" className="transition-colors uppercase hover:opacity-70">About</Link>
                <Link to="/contact" className="transition-colors uppercase hover:opacity-70">Contact</Link>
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

        <main className="flex-1 py-24 px-4 sm:px-10 lg:px-20 bg-white">
          <div className="max-w-3xl mx-auto">
            
            <p className="font-bold tracking-widest text-sm mb-4 uppercase" style={{ color: brandOrange }}>LEGAL</p>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6" style={{ color: brandNavy }}>
              Privacy Statement
            </h1>
            <p className="text-slate-500 text-sm mb-12 border-b border-slate-200 pb-8">
              Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            <div className="space-y-8 text-slate-600 leading-relaxed">
              
              <section>
                <h2 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>1. Introduction</h2>
                <p>
                  Refined Property Care LLC ("we," "us," or "our") respects your privacy and is committed to protecting your personal information. This Privacy Statement explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>2. Information We Collect</h2>
                <p className="mb-3">
                  We may collect information about you in a variety of ways. The information we may collect on the Site includes:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, phone number, and property address that you voluntarily give to us when you request a quote or contact us through the website.</li>
                  <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, browser type, operating system, and access times.</li>
                  <li><strong>Financial Data:</strong> Financial information, such as data related to your payment method (e.g., valid credit card number, card brand, expiration date) that we may collect when you purchase services. We store only very limited, if any, financial information that we collect. Otherwise, all financial information is stored by our payment processor.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>3. Use of Your Information</h2>
                <p className="mb-3">
                  Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Fulfill and manage quotes, service requests, and projects.</li>
                  <li>Email you regarding your service request or account.</li>
                  <li>Respond to customer service requests and offer support.</li>
                  <li>Improve our website and service offerings.</li>
                  <li>Send you a newsletter or marketing communications (if you have opted in).</li>
                  <li>Prevent fraudulent transactions, monitor against theft, and protect against criminal activity.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>4. Disclosure of Your Information</h2>
                <p>
                  We may share information we have collected about you in certain situations. Your information may be disclosed to third parties who perform services for us or on our behalf (such as payment processing, data analysis, email delivery, and hosting services). We do not sell, rent, or trade your personal information to third parties for their marketing purposes.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>5. Security of Your Information</h2>
                <p>
                  We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>6. Policy for Children</h2>
                <p>
                  We do not knowingly solicit information from or market to children under the age of 13. If you become aware of any data we have collected from children under age 13, please contact us using the contact information provided below.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-3" style={{ color: brandNavy }}>7. Contact Us</h2>
                <p className="mb-4">
                  If you have questions or comments about this Privacy Statement, please contact us at:
                </p>
                <div className="bg-[#f6f7f5] p-6 rounded-xl border border-slate-200">
                  <p className="font-bold" style={{ color: brandNavy }}>Refined Property Care LLC</p>
                  <p>{address}</p>
                  <p>Phone: {phone}</p>
                  <p>Email: {email}</p>
                </div>
              </section>

            </div>
          </div>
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

export default Privacy;