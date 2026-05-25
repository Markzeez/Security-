import React from 'react';
// import { useNavigate } from 'react-router-dom';
import { Shield, CheckCircle, Lock} from 'lucide-react';



const LandingPage = () => {
  // const navigate = useNavigate();

  return (
    <div className="min-h-fit flex flex-col bg-[#f6fafd]">
      

      {/* ── Hero ── */}
      <section className="max-w-7xl mx-auto w-full px-6 pt-8 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#bce9ff] text-primary text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-8">
              <Lock size={12} /> Verified Access
            </div>
            <h1
              className="text-5xl lg:text-5xl font-extrabold text-primary leading-tight mb-6"
            >
              Secure Your<br />Sanctuary.<br />
              <span className="text-(--on-background)">Simplified.</span>
            </h1>
            <p className="text-(--on-surface-variant) text-lg leading-relaxed mb-10 max-w-md">
              Register your residency and settle community security fees in seconds. Our editorial approach to transparency keeps your home safe and your data private.
            </p>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 mt-3">
              {[
                { icon: CheckCircle, label: 'AES-256 Encrypted' },
                { icon: Shield, label: 'Monnify Secured' },
                { icon: Lock, label: 'Zero Data Breach' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-(--on-surface-variant)">
                  <Icon size={14} className="text-primary" />
                  <span className="text-xs font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Hero Image */}
          <div className="relative hidden lg:block">
            
            {/* Floating card */}
           <div className="hidden lg:block rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"
              alt="Community"
              className="w-full h-80 object-cover"
            />
          </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;
