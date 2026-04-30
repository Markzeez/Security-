import { useNavigate } from 'react-router-dom';
import {
  Shield,
  FileCheck,
  Eye,
  ArrowRight,
  CheckCircle,
  Lock,
  RefreshCw,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const features = [
  {
    icon: Shield,
    title: '24/7 Community Protection',
    description:
      'Your contributions power round-the-clock security patrols, surveillance systems, and rapid response teams — ensuring your neighborhood stays safe at all times.',
  },
  {
    icon: Eye,
    title: 'Full Financial Transparency',
    description:
      'Track how every payment is used with detailed reports and insights. No hidden charges — just clear, accountable community spending.',
  },
  {
    icon: FileCheck,
    title: 'Instant Digital Verification',
    description:
      'Receive your secure digital badge immediately after payment, giving you verified access and recognition within your community.',
  },
];

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      <Navbar />

      {/* ── Hero Section ── */}
      <section className="w-full min-h-screen flex flex-col justify-center items-center px-6 text-center bg-gradient-to-tr from-[#f9f9f9] via-[#6ba8b8] to-[#f9f9f9] text-neutral-900">

        <div className="space-y-8 max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Secure Your Community. Protect What Matters Most.
          </h1>

          <p className="text-base md:text-lg text-neutral-700 leading-relaxed">
            Easily register your residence and pay your community security levy in minutes.
            Our platform combines transparency, efficiency, and modern security solutions
            to keep your neighborhood safe, organized, and accountable.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-3">
            <button
              onClick={() => navigate('/register')}
              className="btn-primary text-lg px-8 py-4 flex items-center gap-2"
            >
              Register & Pay Now <ArrowRight size={20} />
            </button>

            <button
              onClick={() => navigate('/renew')}
              className="btn-secondary text-lg px-8 py-4 flex items-center gap-2"
            >
              <RefreshCw size={18} /> Renew Your Levy
            </button>

            <button
              onClick={() => navigate('/residents')}
              className="btn-secondary text-lg px-8 py-4"
            >
              View Verified Residents
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mt-3 text-sm text-neutral-700">
            {[
              { icon: CheckCircle, label: 'Fast & Seamless Payments' },
              { icon: Shield, label: 'Secure Payment Processing' },
              { icon: Lock, label: 'Advanced Data Protection' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon size={16} className="text-primary" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        {/* <div className="text-center space-y-3 mb-12"> */}
          {/* <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose Our Platform?
          </h2> */}

          {/* <p className="text-neutral-600 max-w-xl mx-auto">
            Built with transparency, security, and ease-of-use at its core —
            giving every resident confidence and peace of mind.
          </p> */}
        {/* </div> */}

        <div className="grid gap-8 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="card w-full p-8 space-y-4 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Icon size={22} className="text-primary" />
              </div>

              <h3 className="text-lg font-semibold mb-4">{title}</h3>

              <p className="text-sm text-neutral-600 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Section ── */}
      {/* <section className="py-20 px-6 bg-neutral-100 text-center">
        <div className="space-y-8 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">
            Take Responsibility for Your Community Today
          </h2>

          <p className="text-neutral-600">
            Join other responsible residents in securing your environment.
            Make your contribution count — quickly, securely, and transparently.
          </p>

          <button
            onClick={() => navigate('/register')}
            className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2"
          >
            Get Started Now <ArrowRight size={20} />
          </button>
        </div>
      </section> */}

      <Footer />
    </div>
  );
};

export default LandingPage;