import React from 'react'
import { Shield, FileCheck, Eye, ArrowRight} from 'lucide-react';
import { useNavigate } from 'react-router-dom';



const features = [
  {
    icon: Shield,
    title: '24/7 Monitoring',
    description: 'Your security fees directly fund 24-hour community patrols and advanced perimeter monitoring systems.',
  },
  {
    icon: Eye,
    title: 'Total Transparency',
    description: 'Access detailed spending reports showing exactly how every dollar of your security fee is allocated.',
  },
  {
    icon: FileCheck,
    title: 'Instant Validation',
    description: 'Digital security badges are issued immediately upon payment for seamless community access.',
  },
];


function Feature() {
    const navigate = useNavigate();
  return (
    <div className="min-h-fit flex flex-col ">
       <div className="text-center mb-3">
            <p className="text-xs font-bold text-[var(--primary)] uppercase tracking-widest mb-3">Our Communities</p>
            <h2 className="text-3xl font-bold text-[var(--on-background)]" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
              Properties We Protect
            </h2>
          </div>
        
    {/* ── Registration CTA section ── */}
      <section id="register" className="py-8 bg-[var(--surface)]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs font-bold text-[var(--primary)] uppercase tracking-widest mb-2">Pay Security Levy Seamlessly</p>
          <h2 className="text-4xl font-bold text-[var(--on-background)] mb-2" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
            Start protecting your community today
          </h2>
          <p className="text-(--on-surface-variant) text-lg mb-5 max-w-xl mx-auto">
            Join thousands of residents who have secured their communities through our transparent payment platform.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="btn-primary text-lg px-10 py-4 gap-3"
          >
            Get Started <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="security" className="bg-(--surface-low) py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-4">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card p-8 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-2xl bg-(--primary-fixed) flex items-center justify-center mb-6">
                  <Icon size={22} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold text-[var(--on-background)] mb-3" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  {title}
                </h3>
                <p className="text-[var(--on-surface-variant)] text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Feature