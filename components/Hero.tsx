import React from 'react';
import { Button } from './Button';
import { Sparkles, ArrowRight } from 'lucide-react';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full fill-white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

export const Hero: React.FC = () => {
  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-gradient-to-b from-pink-50 via-white to-white">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/20 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left: Copy */}
        <div className="text-center md:text-left space-y-8">
          <div className="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-sm border border-pink-100 mb-4 animate-fade-in-up">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
            <span className="text-sm font-medium text-gray-500">Generate in under a minute</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-dark tracking-tight">
            Your Life, <br />
            <span className="text-primary relative inline-block">
              Journaled
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/30" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C2.00025 6.99997 23.6888 1.40266 58.7402 2.68037C94.5165 3.98457 151.722 9.00446 198.001 2.99998" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
            </span>
            <br /> Automatically
          </h1>
          
          <p className="text-xl text-gray-600 max-w-lg mx-auto md:mx-0 leading-relaxed">
            Turn your WhatsApp chats into beautiful journal entries in seconds. No writing required—just memories preserved.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button showIcon onClick={scrollToPricing}>Get 3 Free Entries</Button>
            <div className="flex items-center justify-center text-sm text-gray-400 font-medium pt-2 sm:pt-0">
               <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="Google" className="w-5 h-5 mr-2 opacity-70"/>
               Sign up with Google
            </div>
          </div>
          
          <div className="pt-4 flex items-center justify-center md:justify-start space-x-2 text-sm text-gray-400">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span>Join 2,000+ happy journalers</span>
          </div>
        </div>

        {/* Right: Visual */}
        <div className="relative flex justify-center items-center h-full min-h-[500px]">
          
          {/* WhatsApp Message Bubble (Incoming) */}
          <div className="absolute top-24 -left-4 md:-left-8 z-30 animate-float" style={{ animationDelay: '1s' }}>
            <div className="bg-[#DCF8C6] p-4 rounded-2xl rounded-tl-none shadow-xl border border-green-100 max-w-[220px] transform -rotate-3 hover:rotate-0 transition-transform duration-300">
               <div className="flex items-center gap-2 mb-2 border-b border-green-200/50 pb-2">
                  <div className="w-6 h-6 bg-[#25D366] rounded-full p-1 flex items-center justify-center shadow-sm">
                    <WhatsAppIcon />
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">WhatsApp Import</span>
               </div>
               <p className="text-xs font-medium text-gray-800 leading-snug">
                  "Omg the sunset was amazing! 🌅 Taking photos for the journal! 📸"
               </p>
               <span className="text-[9px] text-gray-400 block text-right mt-1">16:19</span>
            </div>
            {/* Visual connector */}
            <div className="absolute top-1/2 -right-8 text-primary/30 hidden md:block">
               <ArrowRight className="w-8 h-8 animate-pulse" />
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="relative z-20 w-64 md:w-72 bg-white rounded-[3rem] shadow-2xl border-8 border-white animate-float">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-white rounded-b-2xl z-30"></div>
            <div className="h-full w-full bg-gray-50 rounded-[2.5rem] overflow-hidden relative">
              <img src="https://picsum.photos/400/800" alt="Journal App UI" className="object-cover w-full h-full opacity-90" />
              
              {/* Overlay UI Elements simulated */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent flex flex-col justify-end p-6">
                 {/* Journal Entry Card */}
                 <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg mb-4 transform translate-y-2 border border-pink-100">
                    <div className="flex items-center gap-3 mb-2">
                       <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">J</div>
                       <div className="flex flex-col">
                         <span className="text-xs font-bold text-dark">Tuesday, Oct 15</span>
                         <span className="text-[10px] text-gray-400">Imported from WhatsApp</span>
                       </div>
                    </div>
                    <p className="text-sm text-gray-700 leading-snug">
                      Went to the beach with Sarah! The sunset was absolutely unreal... 🌅🌊 
                    </p>
                    <div className="mt-2 flex gap-1">
                      <span className="text-[10px] bg-pink-50 text-primary px-2 py-0.5 rounded-full">#BestDay</span>
                      <span className="text-[10px] bg-pink-50 text-primary px-2 py-0.5 rounded-full">#Sunset</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>

          {/* Floating 'Magic' Particles */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none z-10">
             <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-ping opacity-50"></div>
             <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-primary rounded-full animate-ping opacity-50" style={{ animationDelay: '0.5s' }}></div>
          </div>
          
        </div>
      </div>
    </section>
  );
};