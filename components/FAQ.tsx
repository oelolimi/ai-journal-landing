import React from 'react';

const FAQItem = ({ q, a }: { q: string, a: string }) => (
  <div className="border-b border-gray-100 py-6 last:border-0">
    <h4 className="text-lg font-bold text-dark mb-2">{q}</h4>
    <p className="text-gray-500">{a}</p>
  </div>
);

export const FAQ: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-dark mb-4">Quick Answers</h2>
          <p className="text-gray-500">Everything you need to know about ChatJournal.</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <FAQItem 
            q="How long does syncing take?"
            a="Less than a minute! Scanning the QR code and importing your messages is super quick, even for long chat histories."
          />
          <FAQItem 
            q="Is my data private?"
            a="Absolutely. Your journal is 100% private. We use industry-standard encryption and do not sell your personal data to anyone."
          />
          <FAQItem 
            q="What happens after I use my 365 credits?"
            a="You can purchase another year pack or continue viewing your existing entries forever. You never lose access to your memories."
          />
          <FAQItem 
            q="Can I use this on my phone?"
            a="Yes! The web app is fully responsive and works beautifully on mobile, tablet, and desktop."
          />
        </div>
      </div>
    </section>
  );
};