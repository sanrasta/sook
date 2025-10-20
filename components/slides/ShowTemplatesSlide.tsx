'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Monitor, Users, Bot, Sparkles } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

gsap.registerPlugin(ScrollTrigger);

export default function ShowTemplatesSlide() {
  const { theme } = useTheme();
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const cardRef = useRef(null);
  const engineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const benefitRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 60%',
        end: 'center center',
        toggleActions: 'play none none reverse',
      },
    });

    // Animate title
    tl.from(titleRef.current, {
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    // Animate benefits from left
    benefitRefs.current.forEach((benefit, index) => {
      if (benefit) {
        tl.from(benefit, {
          x: -80,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        }, index * 0.15);
      }
    });

    // Animate card from right with rotation
    tl.from(cardRef.current, {
      x: 100,
      opacity: 0,
      scale: 0.9,
      rotation: 5,
      duration: 0.9,
      ease: 'back.out(1.5)',
    }, '-=0.5');

    // Animate engines popping up
    engineRefs.current.forEach((engine, index) => {
      if (engine) {
        tl.from(engine, {
          y: 40,
          scale: 0.8,
          opacity: 0,
          duration: 0.6,
          ease: 'back.out(2)',
        }, `-=${0.3 - index * 0.1}`);
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const benefits = [
    'Solves key gaps in running livestreams',
    'Allows single host to run quality show',
    'AI helps host adapt & control show'
  ];

  const engines = [
    { icon: Monitor, title: 'Show Engine', desc: 'Run-of-show + commerce' },
    { icon: Users, title: 'Audience Engine', desc: 'Multi-streaming' },
    { icon: Bot, title: 'Host Engine', desc: 'Gesture + AI control' }
  ];

  return (
    <section className={`slide relative overflow-hidden ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900' 
        : 'bg-white'
    }`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(71,192,182,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.15),transparent_50%)]"></div>
      
      <div ref={containerRef} className="relative z-10 h-full flex items-center justify-center">
        <div className="w-full max-w-[1600px] px-20 py-16">
          {/* Title */}
          <h2 ref={titleRef} className="text-7xl font-black mb-20 leading-tight text-center">
            <span className="text-[#47C0B6]">Show Templates</span>{' '}
            <span className="bg-gradient-to-r from-[#EC4899] to-[#A855F7] bg-clip-text text-transparent">
              Drive Our Model
            </span>
          </h2>

          <div className="grid grid-cols-2 gap-20 items-center">
            {/* Left - Benefits */}
            <div className="space-y-10">
              <div>
                <h3 className={`text-5xl font-black mb-6 leading-tight ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  Turn-key Live Shopping Shows
                </h3>
                <p className={`text-2xl font-light leading-relaxed ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  Integrate all elements in a ROS (run of show) time-coded script
                </p>
              </div>

              <div className="space-y-6">
                {benefits.map((item, index) => (
                  <div 
                    key={index} 
                    ref={el => { benefitRefs.current[index] = el; }}
                    className="relative group"
                  >
                    <div className={`flex items-start gap-6 bg-gradient-to-r from-[#47C0B6]/5 to-transparent p-6 rounded-2xl hover:from-[#47C0B6]/10 transition-all duration-300 ${
                      theme === 'dark' ? 'hover:from-[#47C0B6]/20' : ''
                    }`}>
                      <div className="flex-shrink-0 pt-1">
                        <Sparkles className="w-7 h-7 text-[#47C0B6]" strokeWidth={2.5} />
                      </div>
                      <p className={`text-2xl leading-relaxed font-medium ${
                        theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
                      }`}>{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Visual Card */}
            <div ref={cardRef} className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-br from-[#47C0B6]/20 via-[#EC4899]/20 to-[#A855F7]/20 rounded-[3rem] blur-3xl"></div>
              
              {/* Main card */}
              <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-[2.5rem] p-20 border border-white/10 shadow-2xl">
                {/* Header */}
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#47C0B6] to-[#A855F7] flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-4xl font-black text-white">S</span>
                  </div>
                  <h3 className="text-5xl font-black text-white">Show Templates</h3>
                </div>
                
                {/* Description */}
                <p className="text-2xl text-gray-300 mb-12 leading-relaxed">
                  Solve key problems in running great livestream commerce shows. Turn-key execution enables rapid scaling.
                </p>

                {/* Engines */}
                <div className="grid grid-cols-3 gap-8">
                  {engines.map((engine, index) => {
                    const IconComponent = engine.icon;
                    return (
                      <div 
                        key={index} 
                        ref={el => { engineRefs.current[index] = el; }}
                        className="relative group"
                      >
                        {/* Card glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#EC4899] to-[#A855F7] rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity"></div>
                        
                        {/* Card */}
                        <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#EC4899] to-[#A855F7] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                            <IconComponent className="w-10 h-10 text-white" strokeWidth={2.5} />
                          </div>
                          <h4 className="font-bold text-white mb-2 text-lg text-center">{engine.title}</h4>
                          <p className="text-sm text-gray-400 leading-relaxed text-center">{engine.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
