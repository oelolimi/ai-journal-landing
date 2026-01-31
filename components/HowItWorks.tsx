import React from 'react';
import { UserPlus, QrCode, Wand2 } from 'lucide-react';

const StepCard = ({ icon: Icon, step, title, description }: { icon: any, step: string, title: string, description: string }) => (
  <div className="flex flex-col items-center text-center p-8 bg-white rounded-3xl shadow-sm border border-pink-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
      <Icon className="w-8 h-8" />
    </div>
    <span className="text-sm font-bold text-primary tracking-wider uppercase mb-2">{step}</span>
    <h3 className="text-xl font-bold text-dark mb-3">{title}</h3>
    <p className="text-gray-500 leading-relaxed">{description}</p>
  </div>
);

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">From Chats to Memories in 3 Simple Steps</h2>
          <p className="text-lg text-gray-500">No complicated setup. Just connect and let us do the magic.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <StepCard 
            icon={UserPlus}
            step="Step 1"
            title="Sign Up Free"
            description="Create your account with Google securely. It takes less than 5 seconds to get started."
          />
          <StepCard 
            icon={QrCode}
            step="Step 2"
            title="Scan QR Code"
            description="Open WhatsApp on your phone and scan the code displayed on your screen to connect securely."
          />
          <StepCard 
            icon={Wand2}
            step="Step 3"
            title="Watch the Magic"
            description="Sit back as your messages transform into beautiful, organized journal entries instantly."
          />
        </div>
      </div>
    </section>
  );
};