'use client';

import { Lightbulb } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function OpportunitySlide() {
  const { theme } = useTheme();
  
  return (
    <section className={`slide relative ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900' 
        : 'bg-white'
    }`}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(71,192,182,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.15),transparent_50%)]"></div>
      
      <div className="relative z-10 px-20 py-20 h-full flex flex-col justify-center">
        {/* Title */}
        <h2 className="text-7xl font-black mb-8 leading-tight">
          <span className="text-[#47C0B6]">Our Opportunity: </span>
          <span className="bg-gradient-to-r from-[#EC4899] to-[#A855F7] bg-clip-text text-transparent">
            The Power of Ignored Niches
          </span>
        </h2>

        <p className={`text-3xl mb-16 max-w-5xl font-light ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Video commerce is projected to explode globally, reaching{' '}
          <span className="font-bold text-[#47C0B6]">$3.7 trillion by 2029</span>
          —a remarkable <span className="font-bold">32% annual growth rate</span>
        </p>

        {/* Stats - Large and Bold */}
        <div className="grid grid-cols-3 gap-12 mb-16">
          <div className="relative group">
            <div className={`absolute inset-0 bg-gradient-to-br from-[#47C0B6]/10 to-[#47C0B6]/5 rounded-3xl transform group-hover:scale-105 transition-transform ${
              theme === 'dark' ? 'from-[#47C0B6]/20 to-[#47C0B6]/10' : ''
            }`}></div>
            <div className="relative text-center p-12">
              <h3 className="text-[7rem] font-black bg-gradient-to-br from-[#47C0B6] to-[#3BA99F] bg-clip-text text-transparent mb-4 leading-none">
                $1.3T
              </h3>
              <p className={`text-2xl font-bold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>Global Live Commerce</p>
              <p className={`text-xl ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>in 2025</p>
            </div>
          </div>
          
          <div className="relative group">
            <div className={`absolute inset-0 bg-gradient-to-br from-[#A855F7]/10 to-[#A855F7]/5 rounded-3xl transform group-hover:scale-105 transition-transform ${
              theme === 'dark' ? 'from-[#A855F7]/20 to-[#A855F7]/10' : ''
            }`}></div>
            <div className="relative text-center p-12">
              <h3 className="text-[7rem] font-black bg-gradient-to-br from-[#A855F7] to-[#EC4899] bg-clip-text text-transparent mb-4 leading-none">
                $480B
              </h3>
              <p className={`text-2xl font-bold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>Asia Shopping Festivals</p>
              <p className={`text-xl ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>Hyper-Efficient Events</p>
            </div>
          </div>
          
          <div className="relative group">
            <div className={`absolute inset-0 bg-gradient-to-br from-[#EC4899]/10 to-[#EC4899]/5 rounded-3xl transform group-hover:scale-105 transition-transform ${
              theme === 'dark' ? 'from-[#EC4899]/20 to-[#EC4899]/10' : ''
            }`}></div>
            <div className="relative text-center p-12">
              <h3 className="text-[7rem] font-black bg-gradient-to-br from-[#EC4899] to-[#A855F7] bg-clip-text text-transparent mb-4 leading-none">
                $680B
              </h3>
              <p className={`text-2xl font-bold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>U.S. Live Shopping</p>
              <p className={`text-xl ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>GMV by 2030</p>
            </div>
          </div>
        </div>

        {/* Callout Box - More dramatic */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#EC4899] to-[#A855F7] rounded-[2rem] blur-xl opacity-50"></div>
          <div className="relative bg-gradient-to-r from-[#EC4899] to-[#A855F7] rounded-[2rem] p-12">
            <div className="flex items-center gap-8">
              <div className="flex-shrink-0">
                <Lightbulb className="w-16 h-16 text-white fill-white" strokeWidth={2} />
              </div>
              <p className="text-4xl font-bold text-white">
                In the US, big platforms are losing. Winners focus on <span className="underline decoration-4">communities & culture</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

