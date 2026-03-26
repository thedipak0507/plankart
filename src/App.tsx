import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Search, Menu, X, ArrowRight, Download, Check, Star, Filter, ChevronRight, Layers } from 'lucide-react';
import { PRODUCTS, Product, cn } from './lib/utils';

// --- Components ---

const Navbar = ({ cartCount, onOpenCart, onSelectCategory }: { cartCount: number, onOpenCart: () => void, onSelectCategory: (cat: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-4 flex items-center justify-between",
      isScrolled ? "glass py-3 shadow-sm" : "bg-transparent"
    )}>
      <div className="flex items-center gap-8">
        <a href="/" className="text-2xl font-serif tracking-tight font-semibold">PLANKART.IN</a>
        <div className="hidden md:flex items-center gap-6 text-sm uppercase tracking-widest font-medium opacity-70">
          <button onClick={() => onSelectCategory('Floor Plans')} className="hover:opacity-100 transition-opacity">Floor Plans</button>
          <button onClick={() => onSelectCategory('Commercial')} className="hover:opacity-100 transition-opacity">Commercial</button>
          <button onClick={() => onSelectCategory('Structural')} className="hover:opacity-100 transition-opacity">Structural</button>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="p-2 hover:bg-ink/5 rounded-full transition-colors">
          <Search size={20} />
        </button>
        <button 
          onClick={onOpenCart}
          className="relative p-2 hover:bg-ink/5 rounded-full transition-colors"
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 bg-accent text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
              {cartCount}
            </span>
          )}
        </button>
        <button className="md:hidden p-2 hover:bg-ink/5 rounded-full transition-colors">
          <Menu size={20} />
        </button>
      </div>
    </nav>
  );
};

const Hero = ({ onOpenSample, onExplore }: { onOpenSample: () => void, onExplore: () => void }) => {
  return (
    <section className="relative min-h-screen pt-28 pb-12 px-6 md:px-12 flex items-center overflow-hidden bg-paper">
      {/* Subtle CAD Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }} 
      />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-ink/10 text-xs font-mono uppercase tracking-widest mb-8 bg-white/50 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            8+ Years of Excellence
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif leading-[1.05] mb-6 tracking-tight">
            Precision <br />
            <span className="italic text-ink/60">CAD Drafting</span> <br />
            & Floor Plans.
          </h1>
          
          <p className="text-lg text-ink/60 mb-10 max-w-md leading-relaxed">
            Professional .dwg designs for Architects, Engineers, and Contractors. Ready-to-use architectural blueprints starting from India.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-16">
            <button onClick={onExplore} className="bg-ink text-paper px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-accent transition-colors group">
              Explore Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={onOpenSample} className="border border-ink/20 bg-white/50 backdrop-blur-sm px-8 py-4 rounded-full font-medium hover:bg-ink/5 transition-colors flex items-center gap-2">
              <Download size={18} />
              Free Sample
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 border-t border-ink/10 pt-8 max-w-lg">
            <div>
              <div className="text-3xl font-serif mb-1">100%</div>
              <div className="text-[10px] uppercase tracking-widest text-ink/50 font-bold">Editable .DWG</div>
            </div>
            <div>
              <div className="text-3xl font-serif mb-1">500+</div>
              <div className="text-[10px] uppercase tracking-widest text-ink/50 font-bold">Ready Plans</div>
            </div>
            <div>
              <div className="text-3xl font-serif mb-1">Vastu</div>
              <div className="text-[10px] uppercase tracking-widest text-ink/50 font-bold">Compliant</div>
            </div>
          </div>
        </motion.div>

        {/* Right Visuals */}
        <motion.div 
          className="relative h-[600px] hidden lg:block"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Main Image */}
          <div className="absolute inset-0 rounded-[2rem] overflow-hidden border border-ink/10 shadow-2xl bg-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&w=1200&q=80" 
              alt="CAD Floor Plan" 
              loading="lazy"
              className="w-full h-full object-cover grayscale contrast-125 opacity-90 mix-blend-multiply" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-paper/40 to-transparent" />
          </div>

          {/* Floating Element 1 */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-ink/10 w-64"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <Layers size={24} />
              </div>
              <div>
                <div className="text-sm font-bold">Organized Layers</div>
                <div className="text-xs text-ink/60">Standard naming</div>
              </div>
            </div>
            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-accent w-3/4 rounded-full" />
            </div>
          </motion.div>

          {/* Floating Element 2 */}
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute -top-8 -right-8 bg-white p-2 rounded-2xl shadow-xl border border-ink/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=80" 
              alt="Detail" 
              loading="lazy"
              className="w-40 h-40 object-cover rounded-xl grayscale contrast-125 mix-blend-multiply opacity-80" 
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Testimonial Box */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute top-1/2 -translate-y-1/2 -left-12 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-ink/10 max-w-[220px]"
          >
            <div className="flex gap-1 mb-3">
              {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-accent text-accent" />)}
            </div>
            <p className="text-sm font-medium italic leading-snug">"The most precise floor plans for my projects. Er. Nitin's expertise is evident."</p>
            <p className="text-[10px] mt-3 opacity-50 uppercase tracking-widest font-bold">— Rajesh K., Civil Engineer</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

interface ProductCardProps {
  product: Product;
  onOpen: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onOpen }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group cursor-pointer"
      onClick={() => onOpen(product)}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100 mb-4">
        <img 
          src={product.image} 
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 will-change-transform grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
          {product.format}
        </div>
        <div className="absolute inset-0 bg-ink/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="bg-paper text-ink px-6 py-3 rounded-full font-medium text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform">
            View Details
          </button>
        </div>
      </div>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-accent font-bold mb-1">{product.category}</p>
          <h3 className="text-lg font-serif leading-tight group-hover:text-accent transition-colors">{product.title}</h3>
        </div>
        <p className="font-medium">₹{product.price.toLocaleString('en-IN')}</p>
      </div>
    </motion.div>
  );
};

const ProductModal = ({ product, onClose, onAddToCart }: { product: Product | null, onClose: () => void, onAddToCart: (p: Product) => void }) => {
  if (!product) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12"
    >
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div 
        layoutId={`product-${product.id}`}
        className="relative bg-paper w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 glass rounded-full hover:bg-accent hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="md:w-1/2 h-[300px] md:h-auto overflow-hidden bg-gray-100">
          <img 
            src={product.image} 
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
          <span className="text-accent font-bold tracking-[0.2em] uppercase text-xs mb-2 block">{product.category}</span>
          <h2 className="text-4xl font-serif mb-6 leading-tight">{product.title}</h2>
          
          <div className="flex items-center gap-4 mb-8">
            <p className="text-3xl font-light">₹{product.price.toLocaleString('en-IN')}</p>
            <div className="h-6 w-px bg-ink/10" />
            <div className="flex items-center gap-1 text-xs opacity-60">
              <Download size={14} />
              <span>{product.fileSize}</span>
            </div>
          </div>

          <p className="text-ink/60 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="space-y-4 mb-10">
            <div className="flex items-center gap-3 text-sm">
              <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <Check size={12} />
              </div>
              <span>Layer-organized .dwg file</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <Check size={12} />
              </div>
              <span>Standard scale & units (Metric/Imperial)</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <Check size={12} />
              </div>
              <span>Lifetime access to updates</span>
            </div>
          </div>

          <button 
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="w-full bg-ink text-paper py-5 rounded-full font-medium hover:bg-accent transition-colors flex items-center justify-center gap-3"
          >
            <ShoppingCart size={20} />
            Add to Collection
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const SampleModal = ({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12"
    >
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative bg-paper w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 glass rounded-full hover:bg-accent hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="md:w-1/2 h-[300px] md:h-auto overflow-hidden bg-gray-100">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" 
            alt="Free CAD Sample"
            loading="lazy"
            className="w-full h-full object-cover grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto flex flex-col justify-center">
          <span className="text-accent font-bold tracking-[0.2em] uppercase text-xs mb-2 block">Free Demo</span>
          <h2 className="text-4xl font-serif mb-6 leading-tight">Sample 2BHK Floor Plan</h2>
          
          <p className="text-ink/60 leading-relaxed mb-8">
            Download this free sample to evaluate our drafting quality. Check our layer organization, block quality, line weights, and dimensioning standards before making a purchase.
          </p>

          <div className="space-y-4 mb-10">
            <div className="flex items-center gap-3 text-sm">
              <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <Check size={12} />
              </div>
              <span>Fully editable .dwg format</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <Check size={12} />
              </div>
              <span>Standard Indian plot size (30x40)</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <Check size={12} />
              </div>
              <span>Includes furniture & electrical layout</span>
            </div>
          </div>

          <button 
            onClick={() => {
              // In a real app, this would trigger a file download
              const link = document.createElement('a');
              link.href = '#';
              link.download = 'sample-2bhk-plan.dwg';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              onClose();
            }}
            className="w-full bg-ink text-paper py-5 rounded-full font-medium hover:bg-accent transition-colors flex items-center justify-center gap-3"
          >
            <Download size={20} />
            Download Free .DWG (2.1 MB)
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CartDrawer = ({ isOpen, onClose, cart, onRemove }: { isOpen: boolean, onClose: () => void, cart: Product[], onRemove: (id: string) => void }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm z-[110]"
            onClick={onClose}
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-paper z-[120] shadow-2xl flex flex-col"
          >
            <div className="p-8 flex items-center justify-between border-bottom border-ink/5">
              <h2 className="text-2xl font-serif">Your Collection</h2>
              <button onClick={onClose} className="p-2 hover:bg-ink/5 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-30">
                  <ShoppingCart size={64} strokeWidth={1} className="mb-4" />
                  <p className="font-serif italic">Your collection is empty</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item, idx) => (
                    <motion.div 
                      key={`${item.id}-${idx}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-4"
                    >
                      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm line-clamp-1">{item.title}</h4>
                        <p className="text-accent text-xs font-bold mt-1">₹{item.price.toLocaleString('en-IN')}</p>
                        <button 
                          onClick={() => onRemove(item.id)}
                          className="text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100 mt-2 transition-opacity"
                        >
                          Remove
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-8 border-t border-ink/5 bg-accent/5">
              <div className="flex justify-between items-end mb-6">
                <span className="text-sm opacity-60 uppercase tracking-widest">Subtotal</span>
                <span className="text-2xl font-light">₹{total.toLocaleString('en-IN')}</span>
              </div>
              <button 
                disabled={cart.length === 0}
                className="w-full bg-ink text-paper py-5 rounded-full font-medium hover:bg-accent transition-colors disabled:opacity-50 disabled:hover:bg-ink"
              >
                Proceed to Checkout
              </button>
              <p className="text-[10px] text-center mt-4 opacity-40 uppercase tracking-widest">Secure checkout powered by Razorpay</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isSampleOpen, setIsSampleOpen] = useState(false);

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);
    document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExplore = () => {
    document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const categories = ['All', 'Floor Plans', 'Commercial', 'Structural', 'Interior'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const addToCart = (product: Product) => {
    setCart(prev => [...prev, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen">
      <Navbar cartCount={cart.length} onOpenCart={() => setIsCartOpen(true)} onSelectCategory={handleSelectCategory} />
      
      <main>
        <Hero onOpenSample={() => setIsSampleOpen(true)} onExplore={handleExplore} />

        {/* Featured Section */}
        <section id="marketplace" className="px-6 md:px-12 py-24 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Marketplace</span>
              <h2 className="text-5xl font-serif">Featured Designs</h2>
            </div>
            
            <div className="flex items-center gap-4 overflow-x-auto pb-2 no-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                    activeCategory === cat 
                      ? "bg-ink text-paper" 
                      : "bg-ink/5 text-ink/60 hover:bg-ink/10"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            <AnimatePresence>
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onOpen={setSelectedProduct} 
                />
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* Value Prop */}
        <section className="bg-ink text-paper py-32 px-6 md:px-12 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-px bg-white" />
            <div className="absolute top-20 left-0 w-full h-px bg-white" />
            <div className="absolute top-40 left-0 w-full h-px bg-white" />
            <div className="absolute top-0 left-20 w-px h-full bg-white" />
            <div className="absolute top-0 left-40 w-px h-full bg-white" />
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl font-serif mb-8 leading-tight">Expertise by <br /><span className="italic text-accent">Er. Nitin Vinche.</span></h2>
              <p className="text-paper/60 text-lg mb-12 leading-relaxed">
                With over 8 years of experience in the industry, Plankart.in provides high-quality, readymade floor plans designed for Indian standard plot sizes and building regulations.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-3xl font-serif text-accent mb-2">8+ Years</h4>
                  <p className="text-xs uppercase tracking-widest opacity-50">Industry Experience</p>
                </div>
                <div>
                  <h4 className="text-3xl font-serif text-accent mb-2">1000+</h4>
                  <p className="text-xs uppercase tracking-widest opacity-50">Happy Clients</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-full border border-paper/20 flex items-center justify-center p-12">
                <div className="aspect-square rounded-full border border-paper/40 w-full flex items-center justify-center p-12">
                  <div className="aspect-square rounded-full bg-accent w-full flex items-center justify-center overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=80" 
                      alt="CAD Detail" 
                      loading="lazy"
                      className="w-full h-full object-cover opacity-80 grayscale contrast-125 mix-blend-multiply"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 glass text-ink p-6 rounded-2xl max-w-[180px] rotate-6">
                <p className="text-xs font-bold uppercase tracking-widest mb-2">Trusted by Pros</p>
                <p className="text-[10px] opacity-60">Engineered for Civil Engineers, Contractors, and Students.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-32 px-6 md:px-12 text-center max-w-3xl mx-auto">
          <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Join the Circle</span>
          <h2 className="text-5xl font-serif mb-8">Weekly Design Drops</h2>
          <p className="text-ink/60 mb-12">Get notified about new architectural sets and exclusive discounts for professionals.</p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your professional email" 
              className="flex-1 bg-ink/5 border-none rounded-full px-8 py-4 focus:ring-2 focus:ring-accent outline-none"
            />
            <button className="bg-ink text-paper px-10 py-4 rounded-full font-medium hover:bg-accent transition-colors">
              Subscribe
            </button>
          </form>
        </section>
      </main>

      <footer className="bg-paper border-t border-ink/5 py-20 px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <h3 className="text-2xl font-serif mb-6 tracking-tight">PLANKART.IN</h3>
            <p className="text-ink/50 max-w-xs text-sm leading-relaxed">
              Premium readymade floor plans in DWG format. 8+ years of expertise by Er. Nitin Vinche. Serving architects, engineers, and contractors across India.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Marketplace</h4>
            <ul className="space-y-4 text-sm text-ink/60">
              <li><a href="#" className="hover:text-accent transition-colors">Floor Plans</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Commercial</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Structural</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Interior</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-ink/60">
              <li><a href="#" className="hover:text-accent transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">License Agreement</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Custom Drafting</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact Er. Nitin</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-ink/5 gap-6">
          <p className="text-[10px] uppercase tracking-widest opacity-40">© 2026 PLANKART.IN. All Rights Reserved.</p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest opacity-40">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Terms of Service</a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
            onAddToCart={addToCart}
          />
        )}
        {isSampleOpen && (
          <SampleModal onClose={() => setIsSampleOpen(false)} />
        )}
      </AnimatePresence>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onRemove={removeFromCart}
      />
    </div>
  );
}
