import { useMemo, useState } from 'react';
import {
  BarChart3,
  Bell,
  ChevronRight,
  Cpu,
  Leaf,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  UtensilsCrossed,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatINR } from '../utils/formatters';

const menuItems = [
  { id: 1, name: 'Burger', price: 325, image: '🍔' },
  { id: 2, name: 'Cake', price: 225, image: '🍰' },
  { id: 3, name: 'Salad', price: 525, image: '🥗' },
  { id: 4, name: 'Biryani', price: 375, image: '🍛' },
];

const features = [
  {
    title: 'AI Waste Prediction',
    description: 'Predict daily food waste using machine learning and historical sales data.',
    icon: '📊',
  },
  {
    title: 'Smart Order Optimization',
    description: 'Get recommended purchase quantities to reduce overstock and spoilage.',
    icon: '🍽️',
  },
  {
    title: 'Weather & Event Intelligence',
    description: 'Understand how weather and local events impact food demand.',
    icon: '🌦',
  },
  {
    title: 'Advanced Analytics Dashboard',
    description: 'Track sales trends, waste percentage, and profitability insights.',
    icon: '📈',
  },
  {
    title: 'Multi-Branch Management',
    description: 'Monitor performance across multiple restaurant locations.',
    icon: '🏢',
  },
  {
    title: 'Automated Reports',
    description: 'Download monthly sustainability and financial impact reports.',
    icon: '📄',
  },
];

function HomePage() {
  const [quantity, setQuantity] = useState(2);
  const [selected, setSelected] = useState(menuItems[2]);
  const [added, setAdded] = useState(false);
  const [demoRequested, setDemoRequested] = useState(false);
  const navigate = useNavigate();

  const total = useMemo(() => selected.price * quantity, [selected.price, quantity]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBuy = () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  const handleDemo = () => {
    setDemoRequested(true);
    scrollToSection('contact');
    window.setTimeout(() => setDemoRequested(false), 1600);
  };

  return (
    <div className="min-h-screen bg-[#e8e8e8] px-3 py-5 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl rounded-[34px] bg-white p-4 shadow-soft sm:p-8">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-lg font-bold text-slate-900">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-emerald-500 text-white">
              <UtensilsCrossed className="h-5 w-5" />
              <Leaf className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-white p-0.5 text-green-600" />
            </div>
            <div>
              <p className="leading-5">ANANTA</p>
              <p className="text-xs font-medium text-slate-500">Smart Kitchen Waste Monitor</p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
            <button onClick={() => scrollToSection('home')} className="hover:text-orange-500">Home</button>
            <button onClick={() => scrollToSection('menu')} className="hover:text-orange-500">Menu</button>
            <button onClick={() => scrollToSection('features')} className="hover:text-orange-500">Service</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-orange-500">Contact</button>
          </nav>

          <div className="flex items-center gap-3">
            <button aria-label="search" className="rounded-full p-2 text-slate-700 hover:bg-slate-100"><Search className="h-4 w-4" /></button>
            <button aria-label="notifications" className="relative rounded-full p-2 text-slate-700 hover:bg-slate-100">
              <Bell className="h-4 w-4" />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-red-500" />
            </button>
            <button onClick={handleDemo} className="rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium hover:bg-slate-50">Sign In</button>
            <button onClick={() => navigate('/dashboard')} className="rounded-full bg-black px-5 py-1.5 text-sm font-medium text-white hover:bg-slate-800">Login</button>
          </div>
        </header>

        <section id="home" className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="animate-fadeUp py-2">
            <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">Ananta Smart Kitchen Waste Monitor</h1>
            <p className="mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
              AI-powered food waste prediction and kitchen optimization platform for modern restaurants.
            </p>
            <p className="mt-2 max-w-xl text-sm font-medium text-slate-700 sm:text-base">
              Predict food waste. Optimize kitchen operations. Build a sustainable future with AI.
            </p>

            <p className="mt-6 text-3xl text-slate-400">Total order: <span className="font-bold text-slate-900">{formatINR(total)}</span></p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-slate-200 bg-white px-2 py-1 shadow-sm">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="rounded-full p-1 hover:bg-slate-100"
                  aria-label="decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="rounded-full p-1 hover:bg-slate-100" aria-label="increase quantity">
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button onClick={handleBuy} className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-2 text-sm font-semibold text-white hover:bg-slate-800">
                <ShoppingCart className="h-4 w-4" />
                Buy Now
              </button>
            </div>

            {added ? <p className="mt-3 text-sm font-medium text-emerald-700">Added to cart successfully.</p> : null}

            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={() => navigate('/upload')} className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Upload Sales Data</button>
              <button onClick={() => navigate('/dashboard')} className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-600">View Dashboard</button>
              <button onClick={handleDemo} className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">Request Demo</button>
            </div>

            <div id="menu" className="mt-8 flex flex-wrap gap-3">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className={`w-24 rounded-2xl px-2 py-3 text-center transition ${
                    selected.id === item.id ? 'bg-orange-100 ring-2 ring-orange-300' : 'bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-2xl">{item.image}</div>
                  <p className="mt-1 text-xs font-semibold text-slate-700">{item.name}</p>
                  <p className="text-xs text-slate-500">{formatINR(item.price)}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[30px] bg-[radial-gradient(circle_at_25%_20%,#3b3f55_0%,#171a25_55%)] p-6 text-white">
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=60"
              alt="Fresh salad bowl"
              className="mx-auto mt-3 h-[330px] w-[330px] rounded-full object-cover shadow-2xl ring-8 ring-white/10"
            />
            <div className="absolute bottom-6 left-6 rounded-2xl bg-orange-500 p-4 shadow-lg">
              <p className="text-lg font-semibold">{selected.name}</p>
              <p className="text-sm">★ 4.7</p>
              <p className="mt-2 rounded-full bg-black/80 px-3 py-1 text-xs">10-18 mins</p>
            </div>
            <div className="absolute right-8 top-8 flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs">
              <Cpu className="h-3.5 w-3.5" />
              AI Forecast Active
            </div>
          </div>
        </section>

        <section id="features" className="mt-14">
          <h3 className="text-2xl font-bold text-slate-900">Powerful AI for Smarter Kitchens</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="text-2xl">{feature.icon}</p>
                <h4 className="mt-2 text-base font-semibold text-slate-900">{feature.title}</h4>
                <p className="mt-1 text-sm text-slate-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-3xl bg-white p-6 ring-1 ring-slate-200">
          <h3 className="text-2xl font-bold text-slate-900">Simple 3-Step Workflow</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-4 text-sm ring-1 ring-slate-200">1. Upload daily POS sales data</div>
            <div className="rounded-xl bg-slate-50 p-4 text-sm ring-1 ring-slate-200">2. AI analyzes patterns and predicts waste</div>
            <div className="rounded-xl bg-slate-50 p-4 text-sm ring-1 ring-slate-200">3. Get insights and optimize ordering</div>
          </div>
        </section>

        <section id="about" className="mt-10 rounded-3xl bg-gradient-to-r from-emerald-50 to-orange-50 p-6 ring-1 ring-emerald-100">
          <h3 className="text-2xl font-bold text-slate-900">Reduce Waste. Increase Profit. Protect the Planet.</h3>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">
            Our AI helps restaurants minimize food waste, reduce operational costs, and improve sustainability.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 ring-1 ring-slate-200"><Leaf className="h-3.5 w-3.5 text-green-600" /> Sustainability</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 ring-1 ring-slate-200"><BarChart3 className="h-3.5 w-3.5 text-orange-600" /> Analytics</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 ring-1 ring-slate-200"><Cpu className="h-3.5 w-3.5 text-emerald-600" /> AI Intelligence</span>
          </div>
        </section>

        <section className="mt-6 rounded-3xl bg-slate-900 p-6 text-slate-100">
          <h3 className="text-2xl font-bold">Start Building a Smarter Kitchen Today</h3>
          <button onClick={() => navigate('/dashboard')} className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-600">
            Get Started
            <ChevronRight className="h-4 w-4" />
          </button>
        </section>

        <section id="contact" className="mt-6 rounded-3xl bg-slate-900 p-6 text-slate-100">
          <h3 className="text-2xl font-bold">Contact Details</h3>
          {demoRequested ? <p className="mt-2 text-sm text-emerald-300">Demo request captured. Our team will reach out.</p> : null}
          <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <p><span className="font-semibold">Restaurant:</span> Ananta's Kitchen & Bar</p>
            <p><span className="font-semibold">Platform:</span> WasteWise AI</p>
            <p><span className="font-semibold">Phone:</span> +91 80 4567 8821</p>
            <p><span className="font-semibold">Email:</span> ops@anantaskitchen.in</p>
            <p className="sm:col-span-2"><span className="font-semibold">Address:</span> 24, Residency Road, Bengaluru, Karnataka 560025, India</p>
          </div>
          <button onClick={() => navigate('/upload')} className="mt-4 rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-600">
            Upload Sales Data
          </button>
        </section>

        <footer className="mt-8 text-center text-xs text-slate-500">
          © 2026 Ananta Smart Kitchen Waste Monitor - AI for Sustainable Restaurants
        </footer>
      </div>
    </div>
  );
}

export default HomePage;
