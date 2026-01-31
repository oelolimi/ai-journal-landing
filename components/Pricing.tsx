import React from 'react';
import { Button } from './Button';
import { Check } from 'lucide-react';

export const Pricing: React.FC = () => {
  const features = [
    "Import unlimited WhatsApp messages",
    "Create journal entries in seconds",
    "Calendar and list views",
    "Automatic organization with hashtags",
    "Secure and private encryption",
    "Future AI chat feature included"
  ];

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-white rounded-[3rem] shadow-2xl border border-pink-100 overflow-hidden">
          <div className="grid md:grid-cols-2">
            
            {/* Left: Pitch */}
            <div className="p-12 md:p-16 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-dark mb-4">Journal Your Entire Year</h2>
              <p className="text-gray-500 mb-8">Pay once, own your memories forever. No monthly subscriptions that you forget to cancel.</p>
              
              <ul className="space-y-4 mb-8">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <p className="text-xs text-gray-400">Secure payments via Stripe</p>
            </div>

            {/* Right: Price */}
            <div className="bg-gradient-to-br from-primary via-primary-hover to-secondary p-12 md:p-16 flex flex-col items-center justify-center text-center text-white">
              <span className="text-white/80 uppercase tracking-widest text-sm font-bold mb-2">One-time payment</span>
              <div className="flex items-start justify-center gap-1 mb-2">
                <span className="text-2xl font-medium mt-2">$</span>
                <span className="text-7xl font-bold">25</span>
              </div>
              <p className="text-white/90 mb-8">365 credits = 365 days of memories</p>
              
              <Button variant="secondary" fullWidth className="mb-4">
                Start with 3 Free Entries
              </Button>
              <p className="text-xs text-white/70">No credit card required for trial.</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};