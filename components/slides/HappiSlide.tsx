'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, Users, Gift, Trophy, Package, TrendingUp, Target, Repeat } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HappiSlide() {
  const happiRef = useRef(null);
  const letterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const benefitsRef = useRef(null);

  const happiLetters = [
    { letter: 'H', word: 'Host', icon: User, description: 'Trusted & trained person conducting the show' },
    { letter: 'A', word: 'Audience', icon: Users, description: 'Live viewers with common interest from variety of sources' },
    { letter: 'P', word: 'Products', icon: Gift, description: 'Interesting products for context, not merch or drop-shipped' },
    { letter: 'P', word: 'Promotions', icon: Trophy, description: 'Limited quantities, exclusive bundles, seasonal pricing' },
    { letter: 'I', word: 'Inventory', icon: Package, description: 'Items & interaction to meet demand' },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'High Engagement',
      description: 'Viewers stay longer and participate actively',
      gradient: 'from-[#47C0B6] via-[#5BCCBF] to-[#3BA99F]',
    },
    {
      icon: Target,
      title: 'Strong Conversion',
      description: 'Trust and relevance drive purchase decisions',
      gradient: 'from-[#A855F7] via-[#C084FC] to-[#EC4899]',
    },
    {
      icon: Repeat,
      title: 'Superior LTV',
      description: 'Sustainable unit economics with low CAC',
      gradient: 'from-[#EC4899] via-[#F472B6] to-[#F97316]',
    },
  ];

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: happiRef.current,
        start: 'top 60%',
        end: 'center center',
        toggleActions: 'play none none reverse',
      },
    });

    // Animate each letter appearing and expanding - Slower
    letterRefs.current.forEach((letter, index) => {
      if (letter) {
        tl.from(letter, {
          scale: 0,
          opacity: 0,
          rotation: -180,
          duration: 0.9,
          ease: 'back.out(1.7)',
        }, index * 0.25);
      }
    });

    // Animate benefits - Slower and more delayed
    tl.from(benefitsRef.current, {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    }, '+=0.3');

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="slide relative bg-gradient-to-br from-gray-900 via-gray-900 to-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(71,192,182,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.15),transparent_50%)]"></div>
      
      <div ref={happiRef} className="relative z-10 h-full flex items-center justify-center">
        <div className="w-full max-w-[1600px] px-20 py-16 flex flex-col gap-16">
          {/* Title - Moved up */}
          <div className="text-center">
            <p className="text-3xl text-gray-400 mb-3 font-light">The Essential Drivers to</p>
            <p className="text-4xl font-bold bg-gradient-to-r from-[#EC4899] to-[#A855F7] bg-clip-text text-transparent">
              Livestream Shopping
            </p>
          </div>

          {/* H.A.P.P.I. Letters with reveals - More spacing and contained */}
          <div className="flex justify-center gap-8 max-w-[1400px] mx-auto">
            {happiLetters.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  ref={el => { letterRefs.current[index] = el; }}
                  className="relative group"
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#47C0B6]/30 to-[#A855F7]/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Card */}
                  <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 w-56 h-80 flex flex-col items-center justify-between">
                    {/* Letter */}
                    <div className="text-8xl font-black bg-gradient-to-br from-[#47C0B6] to-[#7DD8CE] bg-clip-text text-transparent mb-4">
                      {item.letter}
                    </div>
                    
                    {/* Divider */}
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-[#47C0B6] to-transparent mb-4"></div>
                    
                    {/* Icon */}
                    <IconComponent className="w-12 h-12 text-[#47C0B6] mb-4" strokeWidth={2} />
                    
                    {/* Word */}
                    <h3 className="text-2xl font-bold text-white mb-3 text-center">{item.word}</h3>
                    
                    {/* Description */}
                    <p className="text-xs text-gray-400 text-center leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Benefits - Redesigned - Much more space from letters */}
          <div ref={benefitsRef} className="grid grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={index}
                className="relative group overflow-hidden rounded-3xl"
              >
                {/* Animated gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                {/* Content */}
                <div className="relative p-12 flex items-center gap-6">
                  {/* Icon container */}
                  <div className="flex-shrink-0 pl-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComponent className="w-8 h-8 text-white" strokeWidth={2.5} />
                    </div>
                  </div>
                  
                  {/* Text */}
                  <div className="flex-1">
                    <h4 className="text-3xl font-black text-white mb-3 leading-tight">
                      {benefit.title}
                    </h4>
                    <p className="text-lg text-white/95 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
