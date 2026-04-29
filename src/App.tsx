import { motion } from "motion/react";
import { Coffee, MapPin, Clock, Phone, Star, Instagram, Facebook, Utensils, Wifi, Users, MonitorPlay, Bike, Flame, ArrowRight, ChevronRight, Menu as MenuIcon } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleOrderNow = () => {
    const message = encodeURIComponent('Hi Chai Junction, I would like to place an order!');
    window.open(`https://wa.me/923702738235?text=${message}`, '_blank');
  };

  const handleCallNow = () => {
    window.location.href = 'tel:+923702738235';
  };

  return (
    <div className="font-sans min-h-screen bg-chai-50 flex flex-col overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-chai-50/90 backdrop-blur-md border-b border-chai-100 px-4 py-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Coffee className="w-8 h-8 text-chai-600" />
            <div>
              <h1 className="font-serif font-bold text-2xl text-chai-950 tracking-tight leading-none">Chai Junction</h1>
              <p className="text-[10px] uppercase font-semibold text-chai-600 tracking-wider">Har sip mein desi vibe</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium">
            <button onClick={() => scrollToSection('home')} className="text-chai-900 hover:text-chai-600 transition-colors cursor-pointer">Home</button>
            <button onClick={() => scrollToSection('services')} className="text-chai-900 hover:text-chai-600 transition-colors cursor-pointer">Services</button>
            <button onClick={() => scrollToSection('menu')} className="text-chai-900 hover:text-chai-600 transition-colors cursor-pointer">Pricing & Menu</button>
            <button onClick={() => scrollToSection('reviews')} className="text-chai-900 hover:text-chai-600 transition-colors cursor-pointer">Reviews</button>
            <button onClick={() => scrollToSection('contact')} className="text-chai-900 hover:text-chai-600 transition-colors cursor-pointer">Contact Us</button>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={handleOrderNow} className="hidden sm:inline-flex bg-chai-600 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-chai-800 transition-colors shadow-md shadow-chai-600/20 cursor-pointer">
              Order Now
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="sm:hidden text-chai-900 cursor-pointer">
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="sm:hidden absolute top-full left-0 w-full bg-chai-50 border-b border-chai-100 py-4 px-4 flex flex-col gap-2 shadow-lg">
            <button onClick={() => scrollToSection('home')} className="text-left text-chai-900 font-medium py-3 border-b border-chai-100/50">Home</button>
            <button onClick={() => scrollToSection('services')} className="text-left text-chai-900 font-medium py-3 border-b border-chai-100/50">Services</button>
            <button onClick={() => scrollToSection('menu')} className="text-left text-chai-900 font-medium py-3 border-b border-chai-100/50">Pricing & Menu</button>
            <button onClick={() => scrollToSection('reviews')} className="text-left text-chai-900 font-medium py-3 border-b border-chai-100/50">Reviews</button>
            <button onClick={() => scrollToSection('contact')} className="text-left text-chai-900 font-medium py-3 border-b border-chai-100/50">Contact Us</button>
            <button onClick={() => scrollToSection('location')} className="text-left text-chai-900 font-medium py-3">Location</button>
            <button onClick={handleOrderNow} className="bg-chai-600 text-white px-5 py-3 rounded-xl font-bold text-center mt-2 cursor-pointer shadow-md shadow-chai-600/20">
              Order Now
            </button>
          </div>
        )}
      </nav>

      <main className="flex-grow pt-20">
        {/* Special Offer Banner */}
        <div className="bg-gradient-to-r from-red-600 to-chai-600 text-white border-b border-orange-500/30">
          <div className="max-w-5xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-medium">
              <Flame className="w-5 h-5 animate-pulse text-yellow-300" />
              <span>Aaj ka special: <strong className="font-bold">20% OFF</strong> on Kashmiri Chai!</span>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <button onClick={handleOrderNow} className="flex-1 sm:flex-none bg-white text-chai-900 px-4 py-1.5 rounded-full text-xs font-bold hover:bg-chai-50 transition-colors text-center shadow-sm cursor-pointer">
                Grab Offer Now
              </button>
              <button onClick={handleOrderNow} className="flex-1 sm:flex-none bg-chai-800 text-white px-4 py-1.5 rounded-full text-xs font-bold hover:bg-chai-900 transition-colors text-center border border-white/20 cursor-pointer">
                Order Now
              </button>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section id="home" className="relative pt-24 pb-32 lg:pt-32 lg:pb-48 overflow-hidden text-white min-h-[85vh] flex items-center">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=2000&q=80" 
              alt="Chai Background" 
              className="w-full h-full object-cover object-center"
            />
            {/* Dark overlay to make text readable */}
            <div className="absolute inset-0 bg-gradient-to-r from-chai-950/95 via-chai-950/80 to-transparent"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="max-w-2xl">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6">
                  <MapPin className="w-4 h-4" />
                  <span>PECHS Block 6, Karachi</span>
                </div>
                <h2 className="font-serif text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 tracking-tight text-white drop-shadow-lg">
                  Karachi ki best chai,<br />
                  <span className="text-chai-500 italic block mt-2">ab bas ek click door ☕</span>
                </h2>
                <p className="text-lg text-white/80 mb-8 max-w-lg leading-relaxed drop-shadow">
                  Doston ke sath perfect hangout spot – chai, snacks aur vibes sab ek jagah. Ghar jaisi feeling, premium taste ke sath.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button onClick={handleOrderNow} className="bg-chai-600 text-white border-0 px-8 py-4 rounded-full font-semibold text-lg hover:bg-chai-500 transition-all shadow-lg flex items-center justify-center gap-2 group cursor-pointer">
                    Order Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button onClick={() => scrollToSection('location')} className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-colors flex items-center justify-center cursor-pointer">
                    Visit Us Today
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features / Services Section */}
        <section id="services" className="bg-chai-950 text-chai-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: <Wifi className="w-8 h-8" />, title: "Free WiFi", desc: "Work or chill online" },
                { icon: <Users className="w-8 h-8" />, title: "Family Environment", desc: "Safe & comfortable" },
                { icon: <MonitorPlay className="w-8 h-8" />, title: "Live Cricket", desc: "Screening all matches" },
                { icon: <Bike className="w-8 h-8" />, title: "Foodpanda Delivery", desc: "Hot chai to your door" }
              ].map((feature, idx) => (
                <div key={idx} className="flex flex-col items-center text-center gap-3 group">
                  <div className="p-4 bg-chai-800 rounded-2xl group-hover:bg-chai-600 transition-colors text-chai-100">
                    {feature.icon}
                  </div>
                  <h3 className="font-serif font-bold text-lg">{feature.title}</h3>
                  <p className="text-sm text-chai-200/80">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section id="menu" className="py-20 lg:py-32 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-chai-950 mb-4">Our Menu</h2>
              <p className="text-chai-800/80 text-lg">Apni favorite chai aur snacks abhi order karein!</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Category 1 */}
              <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-chai-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="bg-chai-100 w-16 h-16 rounded-2xl flex items-center justify-center text-chai-600 mb-6">
                  <Coffee className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-6 text-chai-950 border-b border-chai-100 pb-4">☕ Chai</h3>
                <ul className="space-y-4 mb-8">
                  <li className="flex justify-between items-center">
                    <span className="font-medium">Doodh Patti</span>
                    <span className="text-chai-600 font-bold border-b border-dashed border-chai-300 w-16 text-right">Rs. 120</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="font-medium">Karak Chai</span>
                    <span className="text-chai-600 font-bold border-b border-dashed border-chai-300 w-16 text-right">Rs. 150</span>
                  </li>
                  <li className="flex justify-between items-center group cursor-pointer">
                    <span className="font-medium group-hover:text-chai-600 transition-colors">Kashmiri Chai <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full ml-2 align-middle">PROMO</span></span>
                    <span className="text-chai-600 font-bold border-b border-dashed border-chai-300 w-16 text-right">Rs. 180</span>
                  </li>
                </ul>
              </div>

              {/* Category 2 */}
              <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-chai-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="bg-chai-100 w-16 h-16 rounded-2xl flex items-center justify-center text-chai-600 mb-6">
                  <Utensils className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-6 text-chai-950 border-b border-chai-100 pb-4">🍔 Snacks</h3>
                <ul className="space-y-4 mb-8">
                  <li className="flex justify-between items-center">
                    <span className="font-medium">Fries</span>
                    <span className="text-chai-600 font-bold border-b border-dashed border-chai-300 w-16 text-right">Rs. 200</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="font-medium">Club Sandwich</span>
                    <span className="text-chai-600 font-bold border-b border-dashed border-chai-300 w-16 text-right">Rs. 380</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="font-medium">Zinger Burger</span>
                    <span className="text-chai-600 font-bold border-b border-dashed border-chai-300 w-16 text-right">Rs. 450</span>
                  </li>
                </ul>
              </div>

              {/* Category 3 */}
              <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-chai-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="bg-chai-100 w-16 h-16 rounded-2xl flex items-center justify-center text-chai-600 mb-6">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-bold mb-6 text-chai-950 border-b border-chai-100 pb-4">🍰 Desserts</h3>
                <ul className="space-y-4 mb-8">
                  <li className="flex justify-between items-center">
                    <span className="font-medium">Gulab Jamun</span>
                    <span className="text-chai-600 font-bold border-b border-dashed border-chai-300 w-16 text-right">Rs. 150</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="font-medium">Chocolate Brownie</span>
                    <span className="text-chai-600 font-bold border-b border-dashed border-chai-300 w-16 text-right">Rs. 250</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
              <button onClick={() => scrollToSection('menu')} className="bg-white text-chai-900 border border-chai-200 px-8 py-4 rounded-full font-semibold hover:bg-chai-100 transition-colors cursor-pointer">
                View Full Menu
              </button>
              <button onClick={() => window.open('https://www.foodpanda.pk', '_blank')} className="bg-[#D70F64] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#b00c52] transition-colors flex items-center justify-center gap-2 cursor-pointer">
                Order via Foodpanda
              </button>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-2 bg-chai-50">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-4">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Cafe Interior" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <h3 className="absolute bottom-6 left-6 text-white font-serif text-2xl">Cozy Interiors</h3>
              </div>
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden group md:-translate-y-8">
                <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Chai Cup" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <h3 className="absolute bottom-6 left-6 text-white font-serif text-2xl">Authentic Taste</h3>
              </div>
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1525610553991-2bede1a236e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Outdoor Seating" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <h3 className="absolute bottom-6 left-6 text-white font-serif text-2xl">Outdoor Seating</h3>
              </div>
           </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="py-20 lg:py-32">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-chai-950 mb-4">Customer Reviews</h2>
            <p className="text-chai-800/80 text-lg mb-12">Aapka experience kaisa raha? Humein zaroor batayein!</p>

            <div className="grid sm:grid-cols-2 gap-8 mb-12 text-left">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-chai-100">
                <div className="flex gap-1 text-yellow-500 mb-4">
                  <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" />
                </div>
                <p className="font-serif text-xl text-chai-950 italic mb-6">"Best chai spot in Karachi! Chill vibes. Doodh patti is a must try here."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-chai-100 rounded-full flex items-center justify-center font-bold text-chai-600">AR</div>
                  <div>
                    <div className="font-bold text-chai-950">Ali Raza</div>
                    <div className="text-sm text-chai-600">Local Guide</div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-chai-100">
                <div className="flex gap-1 text-yellow-500 mb-4">
                  <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 text-gray-300 fill-current" />
                </div>
                <p className="font-serif text-xl text-chai-950 italic mb-6">"Perfect place for late night hangouts. The fries were crispy and chai hitting."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-chai-100 rounded-full flex items-center justify-center font-bold text-chai-600">SK</div>
                  <div>
                    <div className="font-bold text-chai-950">Sana Khan</div>
                    <div className="text-sm text-chai-600">Regular Customer</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button onClick={() => window.open('https://search.google.com/local/writereview?placeid=ChIJr8P3C_6XvjkR9tQz-l4o3uM', '_blank')} className="bg-chai-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-chai-800 transition-colors shadow-lg shadow-chai-600/30 cursor-pointer">
                Leave a Review
              </button>
              <button onClick={() => scrollToSection('location')} className="bg-white text-chai-900 border border-chai-200 px-8 py-4 rounded-full font-semibold hover:bg-chai-100 transition-colors cursor-pointer">
                Share Feedback
              </button>
            </div>
          </div>
        </section>
        {/* Contact Us Section */}
        <section id="contact" className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-chai-950 mb-4">Contact Us</h2>
              <p className="text-chai-800/80 text-lg">Send us a message, and we'll get back to you shortly!</p>
            </div>
            
            <div className="bg-chai-50 rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-chai-100 max-w-3xl mx-auto">
              <form className="space-y-6" onSubmit={(e) => { 
                e.preventDefault(); 
                setFormStatus('submitting');
                setTimeout(() => {
                  setFormStatus('success');
                  setTimeout(() => setFormStatus('idle'), 3000);
                }, 1000);
              }}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-chai-900 mb-2">Name</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-xl border border-chai-200 bg-white focus:ring-2 focus:ring-chai-600 focus:outline-none transition-all" placeholder="Your Name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-chai-900 mb-2">Phone Number</label>
                    <input type="tel" required className="w-full px-4 py-3 rounded-xl border border-chai-200 bg-white focus:ring-2 focus:ring-chai-600 focus:outline-none transition-all" placeholder="03XX XXXXXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-chai-900 mb-2">Message</label>
                  <textarea required rows={4} className="w-full px-4 py-3 rounded-xl border border-chai-200 bg-white focus:ring-2 focus:ring-chai-600 focus:outline-none transition-all" placeholder="Any questions or feedback?"></textarea>
                </div>
                <button type="submit" disabled={formStatus === 'submitting'} className="w-full bg-chai-600 text-white font-bold text-lg py-4 rounded-xl hover:bg-chai-800 transition-colors shadow-lg shadow-chai-600/30 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed">
                  {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
                {formStatus === 'success' && (
                  <div className="text-green-600 bg-green-50 border border-green-200 p-3 rounded-xl text-center font-medium mt-4">
                    Message sent successfully! We will get back to you soon.
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

      </main>

      {/* Footer / Location */}
      <footer id="location" className="bg-chai-950 text-chai-100 py-16 lg:py-24 border-t-8 border-chai-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                 <Coffee className="w-8 h-8 text-chai-500" />
                 <h2 className="font-serif font-bold text-3xl text-white tracking-tight">Chai Junction</h2>
              </div>
              <p className="text-chai-200/80 mb-6 font-serif italic">"Har sip mein desi vibe"</p>
              <p className="text-chai-200 mb-6 font-medium">Late night chai ka mood hai? Hum hamesha ready hain!</p>
              <div className="flex flex-col gap-3">
                 <button onClick={handleOrderNow} className="bg-chai-600 text-white w-full py-3 rounded-full font-semibold hover:bg-chai-500 transition-colors text-center cursor-pointer">
                    Order Now
                 </button>
                 <a href="https://instagram.com/chaijunctionpk" target="_blank" rel="noreferrer" className="bg-white/10 text-white w-full py-3 rounded-full font-semibold hover:bg-white/20 transition-colors flex items-center justify-center gap-2 cursor-pointer">
                    <Instagram className="w-5 h-5" /> Follow on Instagram
                 </a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Visit Us</h3>
              <ul className="space-y-4 text-chai-200/90">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-chai-500 shrink-0 mt-0.5" />
                  <span>PECHS Block 6, Shahrah-e-Faisal,<br/>Karachi</span>
                </li>
                <li className="flex flex-col gap-2 pt-2">
                  <button onClick={() => window.open('https://maps.google.com/?q=PECHS+Block+6,+Shahrah-e-Faisal,+Karachi', '_blank')} className="text-chai-500 font-semibold hover:text-white transition-colors flex items-center gap-1 cursor-pointer">
                    Get Directions <ChevronRight className="w-4 h-4" />
                  </button>
                  <button onClick={handleCallNow} className="text-chai-500 font-semibold hover:text-white transition-colors flex items-center gap-1 cursor-pointer">
                    Call Now <ChevronRight className="w-4 h-4" />
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Opening Hours</h3>
              <ul className="space-y-4 text-chai-200/90">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Mon–Thu</span>
                  <span className="font-medium text-white">4:00 PM – 1:00 AM</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2 text-chai-500 font-medium">
                  <span>Fri–Sat</span>
                  <span className="text-white">4:00 PM – 2:00 AM</span>
                </li>
                <li className="flex justify-between pb-2">
                  <span>Sunday</span>
                  <span className="font-medium text-white">5:00 PM – 1:00 AM</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact</h3>
              <ul className="space-y-4 text-chai-200/90">
                <li className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <Phone className="w-5 h-5 text-chai-500" />
                  <span>0370 2738235</span>
                </li>
                <li className="flex items-center gap-3 pb-3">
                  <svg className="w-5 h-5 text-chai-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>hello@chaijunction.pk</span>
                </li>
              </ul>
              <button onClick={handleCallNow} className="mt-4 text-chai-500 font-semibold hover:text-white transition-colors inline-flex items-center gap-1 cursor-pointer">
                Call Now <ChevronRight className="w-4 h-4" />
              </button>
              <div className="flex gap-4 mt-6">
                <a href="https://instagram.com/chaijunctionpk" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-chai-600 transition-colors text-white cursor-pointer">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://facebook.com/chaijunctionpk" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-chai-600 transition-colors text-white cursor-pointer">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://wa.me/923702738235" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#25D366] transition-colors text-white cursor-pointer" title="WhatsApp Us">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-chai-200/60">
            <p>© {new Date().getFullYear()} Chai Junction. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/923702738235" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_12px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform cursor-pointer" title="Chat on WhatsApp">
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
           <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
