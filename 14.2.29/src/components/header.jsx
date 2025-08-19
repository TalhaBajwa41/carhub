'use client';

import React, { useState, useEffect } from 'react';

const CarHubHeader = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const carCategories = [
    { icon: '🏎️', name: 'Sports Cars', type: 'High Performance' },
    { icon: '🚙', name: 'SUVs', type: 'Family & Adventure' },
    { icon: '⚡', name: 'Electric', type: 'Future Ready' }
  ];

  const floatingElements = Array.from({ length: 9 }, (_, i) => ({
    id: i,
    left: `${10 + i * 10}%`,
    delay: -5 - i * 5
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-blue-900 overflow-hidden relative">
      {/* Animated Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 48, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(120, 119, 198, 0.2) 0%, transparent 50%)
          `,
          animation: 'float 20s ease-in-out infinite'
        }}
      />

      {/* Navigation */}
      <nav className="relative z-50 flex justify-between items-center p-8 backdrop-blur-lg bg-black/50">
        <div className="text-3xl font-extrabold text-white tracking-tight">
          Auto<span className="bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent">Verse</span>
        </div>
        
        <ul className="hidden md:flex space-x-10">
          {['Home', 'Cars', 'Services', 'About', 'Contact'].map((item) => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase()}`}
                className="text-white/80 hover:text-white font-medium transition-all duration-300 relative group hover:-translate-y-1"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-400 to-purple-500 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        
        <button className="bg-gradient-to-r from-orange-400 to-purple-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-orange-400/30 hover:shadow-orange-400/40 hover:-translate-y-1 transition-all duration-300">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center min-h-[85vh] px-8 relative z-10">
        <div 
          className="flex-1 max-w-2xl text-center lg:text-left"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`
          }}
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full text-white/90 text-sm mb-8 border border-white/10">
            <span className="text-xl">🚀</span>
            New Experience Available
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6 bg-gradient-to-r from-white via-purple-400 to-orange-400 bg-clip-text text-transparent tracking-tight">
            Discover Your Dream Car
          </h1>
          
          <p className="text-xl text-white/80 mb-10 leading-relaxed">
            Experience the future of automotive excellence with our curated collection of premium vehicles, cutting-edge technology, and unparalleled service.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
            <button className="bg-gradient-to-r from-orange-400 to-purple-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg shadow-orange-400/30 hover:shadow-orange-400/40 hover:-translate-y-1 transition-all duration-300">
              Explore Collection
            </button>
            <button className="bg-white/10 backdrop-blur-lg text-white px-8 py-4 rounded-full font-semibold text-lg border border-white/20 hover:bg-white/20 hover:-translate-y-1 transition-all duration-300">
              Watch Demo
            </button>
          </div>
        </div>

        {/* 3D Car Showcase */}
        <div 
          className="flex-1 flex justify-center items-center mt-16 lg:mt-0"
          style={{
            transform: `translateY(${scrollY * -0.1}px)`
          }}
        >
          <div className="relative w-full max-w-2xl h-96 perspective-1000">
            {carCategories.map((car, index) => (
              <div
                key={index}
                className="absolute w-72 h-44 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-6 cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-orange-400/30 group"
                style={{
                  top: `${index * 60}px`,
                  left: `${index === 0 ? 0 : index === 1 ? 160 : 80}px`,
                  transform: `rotateY(${index === 0 ? -15 : index === 1 ? 0 : 15}deg) rotateX(${index === 1 ? -5 : 5}deg)`,
                  zIndex: 3 - index
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 119, 48, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-purple-500 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {car.icon}
                </div>
                <h3 className="text-white font-bold text-xl mb-2">{car.name}</h3>
                <p className="text-white/60 text-sm">{car.type}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingElements.map((element) => (
          <div
            key={element.id}
            className={`absolute w-2 h-2 rounded-full ${
              element.id % 2 === 0 ? 'bg-orange-400/60' : 'bg-purple-400/60'
            }`}
            style={{
              left: element.left,
              animation: `floatParticle ${element.id % 2 === 0 ? 15 : 20}s infinite linear`,
              animationDelay: `${element.delay}s`
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(1deg); }
          66% { transform: translateY(10px) rotate(-1deg); }
        }

        @keyframes floatParticle {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }

        .perspective-1000 {
          perspective: 1000px;
        }

        @media (max-width: 768px) {
          .perspective-1000 > div {
            position: relative !important;
            transform: none !important;
            margin-bottom: 1rem;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 280px;
            margin-left: auto;
            margin-right: auto;
          }
        }
      `}</style>
    </div>
  );
};

export default CarHubHeader;