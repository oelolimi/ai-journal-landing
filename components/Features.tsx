import React from 'react';
import { Calendar, Hash, Zap, MessageCircleHeart } from 'lucide-react';

const FeatureItem = ({ icon: Icon, title, description, badge }: { icon: any, title: string, description: string, badge?: string }) => (
  <div className="flex gap-4 items-start p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300">
    <div className="w-12 h-12 rounded-xl bg-pink-50 flex-shrink-0 flex items-center justify-center text-primary">
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <div className="flex items-center gap-2 mb-2">
        <h3 className="text-xl font-bold text-dark">{title}</h3>
        {badge && (
          <span className="bg-secondary/30 text-xs font-bold px-2 py-0.5 rounded-full text-gray-700">
            {badge}
          </span>
        )}
      </div>
      <p className="text-gray-500 leading-relaxed">{description}</p>
    </div>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-gradient-to-br from-pink-50/50 to-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">Everything You Need to <br/>Preserve Your Story</h2>
            <p className="text-lg text-gray-500 mb-12">We handle the boring stuff—organizing, dating, and tagging—so you can just enjoy reliving the moments.</p>
            
            <div className="grid gap-4">
              <FeatureItem 
                icon={Zap}
                title="Instant Journal Entries"
                description="Each day becomes a journal entry with dates, descriptions, and summaries - created in seconds."
              />
              <FeatureItem 
                icon={Calendar}
                title="Calendar View"
                description="See your entire year at a glance. Navigate through your memories by specific dates."
              />
              <FeatureItem 
                icon={Hash}
                title="Easy Organization"
                description="Automatic intelligent hashtags make finding that specific memory effortless."
              />
              <FeatureItem 
                icon={MessageCircleHeart}
                title="Chat with Your Journal"
                description="Ask questions about any day and get instant answers from your personal memory bank."
                badge="Coming Soon"
              />
            </div>
          </div>

          {/* Right: Visual Mockup */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl transform rotate-6"></div>
            <div className="relative bg-white p-6 rounded-3xl shadow-xl border border-pink-100">
              {/* Fake UI Header */}
              <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                 <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-300"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
                    <div className="w-3 h-3 rounded-full bg-green-300"></div>
                 </div>
                 <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">My Journal</div>
              </div>

              {/* Fake Calendar Grid */}
              <div className="grid grid-cols-7 gap-2 text-center mb-6">
                 {['S','M','T','W','T','F','S'].map(d => (
                    <div key={d} className="text-xs font-bold text-gray-400">{d}</div>
                 ))}
                 {Array.from({length: 31}).map((_, i) => (
                    <div key={i} className={`
                       aspect-square rounded-lg flex items-center justify-center text-sm
                       ${i === 14 ? 'bg-primary text-white shadow-md shadow-primary/40' : 'hover:bg-gray-50 text-gray-600'}
                       ${i % 4 === 0 && i !== 14 ? 'bg-pink-50' : ''}
                    `}>
                       {i + 1}
                    </div>
                 ))}
              </div>

              {/* Entry Preview */}
              <div className="bg-gray-50 rounded-xl p-4">
                 <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-dark">October 15th</span>
                    <span className="text-xs text-gray-400">Tuesday</span>
                 </div>
                 <p className="text-sm text-gray-500 mb-3">Coffee date with Amy followed by study session at the library. We laughed so much about...</p>
                 <div className="flex gap-2">
                    <span className="px-2 py-1 bg-white rounded-md text-xs text-primary border border-pink-100">#Friends</span>
                    <span className="px-2 py-1 bg-white rounded-md text-xs text-primary border border-pink-100">#Study</span>
                 </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};