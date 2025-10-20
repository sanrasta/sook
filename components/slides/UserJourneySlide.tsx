'use client';

import { Share2, Globe, Smartphone } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function UserJourneySlide() {
  const { theme } = useTheme();
  
  const stages = [
    {
      title: 'Social Media',
      description: 'Publish video and re-streams of Sook live shows on social media',
      color: 'from-[#47C0B6] to-[#3BA99F]',
      icon: Share2,
    },
    {
      title: 'Seamless Web',
      description: 'Users experience Sook Live Shows on mobile web with seamless buying',
      color: 'from-[#5BCCBF] to-[#47C0B6]',
      icon: Globe,
    },
    {
      title: 'Sook Mobile App',
      description: 'Over time, users from web shows opt to get the Sook app',
      color: 'from-[#7DD8CE] to-[#5BCCBF]',
      icon: Smartphone,
    },
  ];

  return (
    <section className={`slide relative ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900' 
        : 'bg-gradient-to-br from-gray-50 to-white'
    }`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(71,192,182,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.15),transparent_50%)]"></div>
      
      <div className="relative z-10 px-20 py-20 h-full flex flex-col justify-center">
        <h2 className="text-7xl font-black mb-8 leading-tight">
          <span className="text-[#47C0B6]">User Journey to Sook</span>
        </h2>
        
        <div className="flex items-center gap-4 mb-16 text-6xl font-black">
          <span className="text-[#47C0B6]">Social</span>
          <span className={theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}>→</span>
          <span className="bg-gradient-to-r from-[#EC4899] to-[#A855F7] bg-clip-text text-transparent">Web</span>
          <span className={theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}>→</span>
          <span className="bg-gradient-to-r from-[#A855F7] to-[#7C3AED] bg-clip-text text-transparent">App</span>
        </div>

        <p className={`text-3xl mb-20 font-light ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
        }`}>
          Our strategy: distribute widely into all channels, seamlessly accessible to viewers
        </p>

        {/* Journey Flow */}
        <div className="flex items-center gap-8">
          {stages.map((stage, index) => {
            const IconComponent = stage.icon;
            return (
              <div key={index} className="flex items-center flex-1">
                <div className="relative group flex-1">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stage.color} rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                  <div className={`relative bg-gradient-to-br ${stage.color} rounded-3xl p-10 transform hover:scale-105 transition-transform`}>
                    <IconComponent className="w-16 h-16 text-white mb-6" strokeWidth={2} />
                    <h3 className="text-3xl font-black text-white mb-4">{stage.title}</h3>
                    <p className="text-xl text-white/90 leading-relaxed">{stage.description}</p>
                  </div>
                </div>
                
                {index < stages.length - 1 && (
                  <div className="px-4">
                    <svg width="60" height="40" viewBox="0 0 60 40" fill="none">
                      <path d="M0 20H50M50 20L35 5M50 20L35 35" stroke="#47C0B6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
