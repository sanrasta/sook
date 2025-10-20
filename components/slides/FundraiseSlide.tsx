'use client';

import { useTheme } from '@/contexts/ThemeContext';

export default function FundraiseSlide() {
  const { theme } = useTheme();
  
  return (
    <section className={`slide relative ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900' 
        : 'bg-white'
    }`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(71,192,182,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.15),transparent_50%)]"></div>
      
      <div className="relative z-10 px-20 py-20 h-full flex flex-col justify-center">
        <h2 className="text-8xl font-black mb-16 leading-tight">
          <span className="text-[#47C0B6]">Fundraise </span>
          <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Details</span>
        </h2>

        {/* Top Section */}
        <div className="grid grid-cols-3 gap-10 mb-12">
          <div className="col-span-2 relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#47C0B6]/5 to-[#A855F7]/5 rounded-3xl"></div>
            <div className={`relative rounded-3xl p-12 ${
              theme === 'dark' 
                ? 'bg-white/5 backdrop-blur-sm border-2 border-white/10' 
                : 'bg-white border-2 border-gray-100'
            }`}>
              <h3 className={`text-4xl font-black mb-5 text-center px-8 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                Build Platform, Test Templates, Scale Events
              </h3>
              <p className={`text-2xl leading-relaxed text-center px-12 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Focus on fine-tuning live show templates with select partners, then roll-out and scale
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#47C0B6] to-[#3BA99F] rounded-3xl blur-xl opacity-30"></div>
            <div className="relative bg-gradient-to-br from-[#47C0B6] to-[#3BA99F] rounded-3xl p-12 text-white">
              <h3 className="text-4xl font-black mb-8 text-center">Funding</h3>
              <div className="space-y-4 text-xl px-12">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                  <span className="font-bold">$500K SAFE Note</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                  <span>25% discount</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                  <span>12+ month runway</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-3 gap-10">
          <div className={`rounded-3xl p-12 ${
            theme === 'dark' 
              ? 'bg-white/5 backdrop-blur-sm border-2 border-white/10' 
              : 'bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100'
          }`}>
            <h3 className={`text-3xl font-black mb-6 text-center ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>Use of Funds</h3>
            <div className={`space-y-4 text-lg px-12 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <div className="flex gap-3">
                <span className="text-[#47C0B6] font-bold">60%</span>
                <span>Platform & Templates</span>
              </div>
              <div className="flex gap-3">
                <span className="text-[#47C0B6] font-bold">25%</span>
                <span>Core team & consultants</span>
              </div>
              <div className="flex gap-3">
                <span className="text-[#47C0B6] font-bold">15%</span>
                <span>Partner development</span>
              </div>
            </div>
          </div>

          <div className={`rounded-3xl p-12 ${
            theme === 'dark' 
              ? 'bg-white/5 backdrop-blur-sm border-2 border-white/10' 
              : 'bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100'
          }`}>
            <h3 className={`text-3xl font-black mb-6 text-center ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>Timeline</h3>
            <div className={`space-y-4 text-base px-12 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <div>
                <div className="font-bold text-[#47C0B6] mb-1">Dec 2025 - Feb 2026</div>
                <div>Build H.A.P.P.I. templates</div>
              </div>
              <div>
                <div className="font-bold text-[#A855F7] mb-1">Mar 2026 - May 2026</div>
                <div>Pilot with 3 partners</div>
              </div>
              <div>
                <div className="font-bold text-[#EC4899] mb-1">Jun 2026+</div>
                <div>Scale to 9 templates</div>
              </div>
            </div>
          </div>

          <div className={`rounded-3xl p-12 ${
            theme === 'dark' 
              ? 'bg-white/5 backdrop-blur-sm border-2 border-white/10' 
              : 'bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100'
          }`}>
            <h3 className={`text-3xl font-black mb-6 text-center ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>Key Metrics</h3>
            <div className="space-y-3 text-lg px-12">
              <div className="flex justify-between">
                <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Year 1 GMV</span>
                <span className="font-bold text-[#47C0B6]">$4.42M</span>
              </div>
              <div className="flex justify-between">
                <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Year 1 Revenue</span>
                <span className="font-bold text-[#A855F7]">$1.38M</span>
              </div>
              <div className="flex justify-between">
                <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Break-even</span>
                <span className="font-bold text-[#EC4899]">Month 8</span>
              </div>
              <div className="flex justify-between">
                <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Live Shows</span>
                <span className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>9 Running</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
