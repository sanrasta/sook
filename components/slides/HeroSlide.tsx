'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroSlide() {
  const iconRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    
    tl.from(iconRef.current, {
      scale: 0,
      rotation: -180,
      duration: 1,
      ease: 'back.out(1.7)',
    })
    .from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5')
    .from(subtitleRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.4');
  }, []);

  return (
    <section className="slide relative bg-gradient-to-br from-gray-900 via-black to-gray-900 animated-gradient">
      {/* Decorative circles */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-[#47C0B6] rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#A855F7] rounded-full opacity-10 blur-3xl"></div>
      
      <div className="relative z-10 text-center px-16">
        {/* App Icon */}
        <div ref={iconRef} className="mb-16 flex justify-center">
          <div className="w-72 h-72 rounded-[3rem] bg-gradient-to-br from-[#47C0B6] via-[#5BCCBF] to-[#A855F7] flex items-center justify-center shadow-2xl shadow-[#47C0B6]/20">
            <div className="text-white text-8xl font-black">sook</div>
          </div>
        </div>
        
        {/* Main Title */}
        <div ref={titleRef}>
          <h1 className="text-[12rem] font-black mb-6 leading-none">
            <span className="bg-gradient-to-r from-[#47C0B6] to-[#7DD8CE] bg-clip-text text-transparent">
              Sook
            </span>
          </h1>
        </div>
        
        {/* Subtitle */}
        <div ref={subtitleRef}>
          <p className="text-5xl mb-6 text-gray-300 font-light">
            Bridging Cultures with
          </p>
          <p className="text-6xl font-bold bg-gradient-to-r from-[#EC4899] to-[#A855F7] bg-clip-text text-transparent">
            Video Commerce
          </p>
          
          {/* Author */}
          <p className="text-gray-500 mt-20 text-xl">
            Adnan Aziz, Oct 2025
          </p>
        </div>
      </div>
    </section>
  );
}

