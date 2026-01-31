import React from 'react';
import { Button } from './Button';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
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
    <footer className="bg-white pt-24 pb-12 border-t border-pink-100">
      <div className="container mx-auto px-6 text-center">
        
        <div className="max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">Ready to Preserve Your Memories?</h2>
          <p className="text-gray-500 mb-8 text-lg">Don't let your best moments get lost in the chat history scroll.</p>
          <Button 
            className="text-lg px-10 py-4 shadow-xl shadow-primary/40 hover:shadow-2xl hover:-translate-y-1"
            onClick={scrollToPricing}
          >
            Get 3 Free Entries Now
          </Button>
          <p className="mt-4 text-sm text-gray-400">No credit card required for free trial</p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-gray-100 text-sm text-gray-400">
          <div className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} ChatJournal. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="mt-8 flex justify-center items-center gap-2 text-xs text-gray-300">
          <span>Made with</span>
          <Heart className="w-3 h-3 text-red-300 fill-current" />
          <span>for journalers everywhere</span>
        </div>
      </div>
    </footer>
  );
};