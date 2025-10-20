'use client';

import { DollarSign, CreditCard, Handshake } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function BusinessModelSlide() {
  const { theme } = useTheme();
  
  const modelSteps = [
    {
      number: '01',
      title: 'Build Show Templates',
      description: 'Create executable livestream show templates combining all HAPPI framework elements',
      color: 'from-[#47C0B6] to-[#3BA99F]',
    },
    {
      number: '02',
      title: 'Partners Run Shows',
      description: 'Partners receive templates, production support, and platform access to execute shows',
      color: 'from-[#A855F7] to-[#EC4899]',
    },
    {
      number: '03',
      title: 'Scale Quickly',
      description: 'Proven templates scale to other partners or create variations for rapid growth',
      color: 'from-[#EC4899] to-[#F97316]',
    },
  ];

  const revenueStreams = [
    {
      icon: DollarSign,
      title: 'Platform Fee',
      percentage: '10%',
      description: 'Standard commission on all transactions through Sook',
    },
    {
      icon: CreditCard,
      title: 'Payment Processing',
      percentage: '2.9%',
      description: 'Transaction fees for seamless checkout experience',
    },
    {
      icon: Handshake,
      title: 'Revenue Share',
      percentage: 'Variable',
      description: 'Licensing fees and revenue sharing from partner shows',
    },
  ];

  return (
    <section className={`slide relative ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900' 
        : 'bg-white'
    }`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(71,192,182,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.15),transparent_50%)]"></div>
      
      <div className="relative z-10 px-20 py-16 h-full flex flex-col justify-center">
        {/* Business Model */}
        <h2 className="text-7xl font-black mb-14 leading-tight">
          <span className="text-[#47C0B6]">Business </span>
          <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Model</span>
        </h2>

        <div className="grid grid-cols-3 gap-8 mb-16">
          {modelSteps.map((step, index) => (
            <div key={index} className="relative group">
              <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-3xl transition-opacity ${
                theme === 'dark' ? 'opacity-10 group-hover:opacity-20' : 'opacity-5 group-hover:opacity-10'
              }`}></div>
              <div className="relative p-8">
                <div className={`text-8xl font-black bg-gradient-to-br ${step.color} bg-clip-text text-transparent mb-6 leading-none`}>
                  {step.number}
                </div>
                <h3 className={`text-2xl font-black mb-4 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>{step.title}</h3>
                <p className={`text-lg leading-relaxed ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                }`}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Revenue Streams */}
        <h2 className="text-7xl font-black mb-12 text-center leading-tight">
          <span className="bg-gradient-to-r from-[#47C0B6] to-[#A855F7] bg-clip-text text-transparent">
            Revenue Streams
          </span>
        </h2>

        <div className="grid grid-cols-3 gap-10">
          {revenueStreams.map((stream, index) => {
            const IconComponent = stream.icon;
            return (
              <div key={index} className="relative group">
                <div className={`absolute inset-0 bg-gradient-to-br from-[#47C0B6]/5 to-[#A855F7]/5 rounded-3xl blur-xl group-hover:scale-110 transition-transform ${
                  theme === 'dark' ? 'from-[#47C0B6]/20 to-[#A855F7]/20' : ''
                }`}></div>
                <div className="relative text-center p-10">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#47C0B6] to-[#A855F7] flex items-center justify-center">
                      <IconComponent className="w-12 h-12 text-white" strokeWidth={2} />
                    </div>
                  </div>
                  <div className="text-5xl font-black bg-gradient-to-br from-[#47C0B6] to-[#A855F7] bg-clip-text text-transparent mb-4">
                    {stream.percentage}
                  </div>
                  <h3 className={`text-2xl font-bold mb-3 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>{stream.title}</h3>
                  <p className={`text-lg leading-relaxed ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>{stream.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
