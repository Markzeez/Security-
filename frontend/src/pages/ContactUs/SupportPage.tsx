import React from 'react';
import { Mail, Phone, LifeBuoy } from 'lucide-react';

const SupportPage = () => {
  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      

      <main className="max-w-6xl mx-auto px-6 py-16">
        <section className="text-center space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Support Center
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-950">
            Get the help you need for payments, registration, and community safety.
          </h1>
          <p className="mx-auto max-w-3xl text-base text-neutral-600 leading-8">
            SecureSanctuary support is designed to help residents, community leaders, and administrators manage levy payments,
            verify residency, and resolve questions about platform access or security services.
            Use this page to find answers quickly or contact our team directly.
          </p>
        </section>

        <section className="grid gap-6 mt-16 md:grid-cols-3">
          <div className="card p-8 space-y-4 border border-[#e5e7eb] bg-white shadow-sm">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary">
              <LifeBuoy size={24} />
            </div>
            <h2 className="text-xl font-semibold">Platform Support</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Questions about onboarding, account setup, and system navigation are handled here.
              We’ll help you complete registration and access every community feature.
            </p>
          </div>

          <div className="card p-8 space-y-4 border border-[#e5e7eb] bg-white shadow-sm">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary">
              <Mail size={24} />
            </div>
            <h2 className="text-xl font-semibold">Payment Assistance</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Need help with levy payments, receipts, or renewal? Contact support for transaction details,
              payment confirmation, and troubleshooting.
            </p>
          </div>

          <div className="card p-8 space-y-4 border border-[#e5e7eb] bg-white shadow-sm">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary">
              <Phone size={24} />
            </div>
            <h2 className="text-xl font-semibold">Community Safety</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Report concerns, ask about security patrols, or verify community access policies.
              Our team supports your safety needs and responds promptly.
            </p>
          </div>
        </section>

        <section className="mt-16 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold">How we support you</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Registration & verification',
                  description:
                    'Need help signing up or confirming your resident status? We make it easy to complete the process and stay verified.',
                },
                {
                  title: 'Payment questions',
                  description:
                    'From first-time payments to renewals and receipts, support is available for every transaction.',
                },
                {
                  title: 'Account access',
                  description:
                    'Can’t log in or need to update your information? We help keep your account secure and accessible.',
                },
                {
                  title: 'Security concerns',
                  description:
                    'Report safety issues or ask about community monitoring so your neighborhood stays protected.',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl border border-[#e5e7eb] p-5 bg-white shadow-sm">
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-[#e5e7eb] bg-[#f8fbfc] p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold">
              Contact support
            </p>
            <h3 className="mt-4 text-2xl font-semibold">Reach us directly</h3>
            <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
              We’re committed to fast, helpful responses for all SecureSanctuary users.
              Share your issue and we’ll guide you through the next steps.
            </p>

            <div className="mt-8 space-y-5 text-sm text-neutral-700">
              <div>
                <p className="font-semibold">Email</p>
                <p className="mt-1 text-neutral-600">support@securesanctuary.com</p>
              </div>
              <div>
                <p className="font-semibold">Phone</p>
                <p className="mt-1 text-neutral-600">+1 (800) 123-4567</p>
              </div>
              <div>
                <p className="font-semibold">Hours</p>
                <p className="mt-1 text-neutral-600">Monday - Friday, 8:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      
    </div>
  );
};

export default SupportPage;
