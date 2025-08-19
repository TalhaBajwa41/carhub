'use client';
import React, { useState } from 'react';

const CarHubFooter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = () => {
    if (email.trim() && email.includes('@')) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    'Explore': [
      { name: 'New Cars', href: '#new-cars' },
      { name: 'Used Cars', href: '#used-cars' },
      { name: 'Electric Vehicles', href: '#electric' },
      { name: 'Luxury Collection', href: '#luxury' },
      { name: 'Special Offers', href: '#offers' }
    ],
    'Services': [
      { name: 'Vehicle Financing', href: '#financing' },
      { name: 'Insurance', href: '#insurance' },
      { name: 'Maintenance', href: '#maintenance' },
      { name: 'Trade-In', href: '#trade-in' },
      { name: 'Extended Warranty', href: '#warranty' }
    ],
    'Support': [
      { name: 'Customer Service', href: '#support' },
      { name: 'FAQ', href: '#faq' },
      { name: 'Booking', href: '#booking' },
      { name: 'Service Centers', href: '#centers' },
      { name: 'Roadside Assistance', href: '#roadside' }
    ],
    'Company': [
      { name: 'About Us', href: '#about' },
      { name: 'Careers', href: '#careers' },
      { name: 'Press', href: '#press' },
      { name: 'Investor Relations', href: '#investors' },
      { name: 'Sustainability', href: '#sustainability' }
    ]
  };

  const socialLinks = [
    { icon: '📘', name: 'Facebook', href: '#facebook', color: 'hover:text-blue-400' },
    { icon: '🐦', name: 'Twitter', href: '#twitter', color: 'hover:text-sky-400' },
    { icon: '📷', name: 'Instagram', href: '#instagram', color: 'hover:text-pink-400' },
    { icon: '💼', name: 'LinkedIn', href: '#linkedin', color: 'hover:text-blue-300' },
    { icon: '📺', name: 'YouTube', href: '#youtube', color: 'hover:text-red-400' },
    { icon: '💬', name: 'TikTok', href: '#tiktok', color: 'hover:text-white' }
  ];

  const achievements = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '15+', label: 'Years Experience' },
    { number: '500+', label: 'Car Models' },
    { number: '25+', label: 'Service Centers' }
  ];

  const certifications = [
    { name: 'ISO 9001', description: 'Quality Management' },
    { name: 'BBB A+', description: 'Better Business Bureau' },
    { name: 'ASE', description: 'Automotive Service Excellence' },
    { name: 'NADA', description: 'National Automobile Dealers' }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255, 119, 48, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(120, 119, 198, 0.1) 0%, transparent 50%)`
        }} />
      </div>

      {/* Newsletter Section */}
      <div className="relative z-10 bg-gradient-to-r from-orange-400/10 to-purple-500/10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent">
                Stay in the Fast Lane
              </h3>
              <p className="text-xl text-gray-300 max-w-md">
                Get the latest car news, exclusive deals, and insider updates delivered to your inbox.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
              />
              <button
                onClick={handleNewsletterSubmit}
                className="bg-gradient-to-r from-orange-400 to-purple-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:shadow-orange-400/30 transition-all duration-300 whitespace-nowrap"
              >
                {isSubscribed ? 'Subscribed! ✓' : 'Subscribe'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="text-3xl font-extrabold text-white tracking-tight mb-6">
              Auto<span className="bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent">Verse</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Leading the automotive industry with innovative solutions, premium vehicles, and exceptional customer service since 2009.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center text-gray-300">
                <span className="text-orange-400 mr-3">📍</span>
                <span>123 Auto Boulevard, Car City, CC 12345</span>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="text-orange-400 mr-3">📞</span>
                <span>(555) 123-CARS</span>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="text-orange-400 mr-3">✉️</span>
                <span>info@autoverse.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="text-orange-400 mr-3">🕒</span>
                <span>Mon-Sat: 8AM-8PM, Sun: 10AM-6PM</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`w-12 h-12 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center text-xl border border-white/20 ${social.color} hover:scale-110 hover:border-orange-400/50 transition-all duration-300`}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h5 className="font-bold text-white mb-6 text-lg">{category}</h5>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center group"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <div className="border-t border-white/10 pt-12 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl font-black bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  {achievement.number}
                </div>
                <div className="text-gray-400 font-medium">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-white/10 pt-12 mb-12">
          <h4 className="text-center text-xl font-bold text-white mb-8">
            Trusted & Certified
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 border border-white/10 text-center hover:border-orange-400/30 transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-purple-500 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                  ✓
                </div>
                <h5 className="font-bold text-white text-sm mb-1">{cert.name}</h5>
                <p className="text-gray-400 text-xs">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Services */}
        <div className="bg-gradient-to-r from-red-900/20 to-orange-900/20 rounded-3xl p-8 mb-12 border border-red-400/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h4 className="text-2xl font-bold text-white mb-2 flex items-center justify-center md:justify-start">
                <span className="text-3xl mr-3">🚨</span>
                24/7 Emergency Roadside Assistance
              </h4>
              <p className="text-gray-300">
                Stuck on the road? Our emergency team is always ready to help you get back on track.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:555-911-HELP" className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full font-semibold transition-colors duration-300 text-center">
                📞 Emergency: (555) 911-HELP
              </a>
              <button className="border border-red-400 text-red-400 hover:bg-red-400 hover:text-white px-6 py-3 rounded-full font-semibold transition-all duration-300">
                Track Service
              </button>
            </div>
          </div>
        </div>

        {/* App Download Section */}
        <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 rounded-3xl p-8 mb-12 border border-purple-400/20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h4 className="text-2xl font-bold text-white mb-4">
                📱 Get the AutoVerse Mobile App
              </h4>
              <p className="text-gray-300 mb-6 max-w-md">
                Browse cars, schedule services, track maintenance, and manage your account on the go.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-2xl font-semibold transition-colors duration-300 flex items-center justify-center">
                  <span className="text-2xl mr-3">🍎</span>
                  <div className="text-left">
                    <div className="text-xs text-gray-400">Download on the</div>
                    <div className="font-bold">App Store</div>
                  </div>
                </button>
                <button className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-2xl font-semibold transition-colors duration-300 flex items-center justify-center">
                  <span className="text-2xl mr-3">🤖</span>
                  <div className="text-left">
                    <div className="text-xs text-gray-400">Get it on</div>
                    <div className="font-bold">Google Play</div>
                  </div>
                </button>
              </div>
            </div>
            <div className="text-8xl opacity-20">📱</div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <p className="text-gray-400 text-sm">
                © 2024 AutoVerse Inc. All rights reserved.
              </p>
              <div className="flex items-center space-x-1 text-sm text-gray-400">
                <span>🔒</span>
                <span>Your data is protected with 256-bit SSL encryption</span>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
              {[
                'Privacy Policy',
                'Terms of Service', 
                'Cookie Policy',
                'Accessibility',
                'Sitemap'
              ].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-400 hover:text-orange-400 text-sm transition-colors duration-300 relative group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center text-gray-400 text-sm">
                <span className="text-green-400 mr-2">🛡️</span>
                Secure Payments
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                <span className="text-blue-400 mr-2">🏆</span>
                Award Winning Service
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                <span className="text-yellow-400 mr-2">⭐</span>
                4.9/5 Customer Rating
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-gray-400 text-sm">
              <span>Powered by</span>
              <div className="flex space-x-2">
                <span className="bg-white/10 px-3 py-1 rounded-full">AI</span>
                <span className="bg-white/10 px-3 py-1 rounded-full">Blockchain</span>
                <span className="bg-white/10 px-3 py-1 rounded-full">IoT</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-orange-400 to-purple-500 rounded-full flex items-center justify-center text-2xl shadow-lg hover:shadow-orange-400/30 hover:scale-110 transition-all duration-300 z-50"
        title="Back to Top"
      >
        ⬆️
      </button>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(0.5deg); }
          66% { transform: translateY(5px) rotate(-0.5deg); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse 3s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
};

export default CarHubFooter;