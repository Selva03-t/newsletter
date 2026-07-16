import React from 'react';
import { Html, Head, Preview, Body, Tailwind } from '@react-email/components';

export default function Astro() {
  return (
    <Tailwind config={{
      theme: {
        extend: {
          fontFamily: {
            calibra: ['Calibri', 'Helvetica', 'Arial', 'sans-serif']
          }
        }
      }
    }}>
      <Html>
        <Head />
        <Preview>We've Missed You! Are unexplained delays or sudden obstacles affecting your progress?</Preview>
        <Body style={{ backgroundColor: '#F4F4F5', padding: '40px 0' }}>
          <div className="max-w-2xl mx-auto bg-[#Fdfbf7] border border-gray-200 shadow-2xl rounded-2xl overflow-hidden font-sans my-10">
            
            {/* 1. Header - Premium Astro Branding */}
            <div className=" text-center border-b-4 border-amber-500 flex justify-center py-4">
              <img src="https://cdn.astroved.com/images/images-av/AstroVed-Logo.svg" className='object-contain w-40 h-20' alt="ASTROVED" /> 
            </div>

            {/* 2. Hero Section with Background Image & Overlay */}
            <div className="relative text-center py-16 px-6">
              {/* Background Image (Stars/Space) */}
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center opacity-90"
                style={{ backgroundImage: "url('https://cdn.astroved.com/images/blogs/2026/07/ascendant-vs-moon-sign-vedic-astrology-featured.png')" }}
              ></div>
              {/* Dark Overlay for Text Readability */}
              <div className="absolute inset-0 z-0 bg-indigo-950/70"></div>
              
              {/* Hero Content */}
              <div className="relative z-10">
                <h2 className="text-4xl font-calibra font-bold text-white mb-4 drop-shadow-md animate-bounce">We've Missed You! </h2>
                <p className="text-lg font-calibra text-indigo-100 max-w-md mx-auto font-light drop-shadow-sm">
                  Are unexplained delays or sudden obstacles affecting your progress? Let the stars reveal why.
                </p>
              </div>
            </div>

            {/* 3. Main Content Area */}
            <div className="p-10">
              <div className="prose font-calibra prose-slate max-w-none text-gray-700 text-base leading-relaxed mb-10 text-center">
                <p>
                  It’s been a while since you checked your cosmic path. Sometimes, sudden shifts in career, finance, or relationships are the direct result of major planetary transits like <span className='text-xl font-bold'>Sade Sati</span> (the 7.5-year cycle of Saturn).
                </p>
                <p>
                  To welcome you back, we want to help you understand your current planetary periods and navigate them with clarity.
                </p>
              </div>

              {/* 4. PRIMARY CTA: The Main Offer (Glow Effect) */}
              <div className="text-center mb-5 relative">
                <div className=" h-full"></div>
                <a href="https://www.astroved.com/" style={{ textDecoration: 'none' }}>
                  <button className="relative bg-gradient-to-r from-amber-500 to-amber-600 hover:from-indigo-400 hover:to-amber-500 text-indigo-950 font-extrabold py-4 px-10 rounded-full text-lg transition-all transform hover:-translate-y-1 w-full sm:w-auto border border-gray-300">
                    Claim 50% OFF: Sade Sati Report
                  </button>
                </a>
                <p className="text-xs text-gray-500 mt-4 font-medium uppercase tracking-wider animate-pulse">⏳ Offer Valid for 48 Hours Only</p>
              </div>

              {/* Divider */}
              <div className="flex items-center justify-center gap-4 mb-5 opacity-60">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-indigo-300"></div>
                <span className="text-indigo-400 text-xl">✦</span>
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-indigo-300"></div>
              </div>

              {/* 5. THE UPSELL: Remedy / Pooja (Premium Card) */}
              <div className="bg-white border border-indigo-100 rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all">
                
                {/* Decorative Background Element */}
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-indigo-50 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500"></div>

                <div className="relative z-10 text-center">
                  <span className="text-xs font-extrabold text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full uppercase tracking-wider mb-4 inline-block">
                    Recommended Remedy
                  </span>
                  
                  <h3 className="text-2xl font-serif font-bold text-indigo-950 mt-2 mb-3 font-serif">Remove Cosmic Obstacles</h3>
                  <p className="text-gray-600 text-sm mb-8 px-4 leading-relaxed font-calibra">
                    Minimize the negative impacts of Saturn and restore peace in your life with our specialized, authentic Vedic Shani Shanti Pooja.
                  </p>
                  
                  <a href="https://www.astroved.com/" style={{ textDecoration: 'none' }}>
                    <button className="bg-amber-300 hover:bg-amber-500 text-white font-semibold font-calibra py-3.5 px-8 rounded-xl shadow-md transition-colors w-full sm:w-auto border border-white-800">
                      Book Shani Shanti Pooja
                    </button>
                  </a>
                </div>
              </div>

            </div>

            {/* 6. Footer Area */}
            <div className="bg-gray-50 border-t border-gray-200 text-center py-8 text-xs text-gray-500">
              <p className="font-semibold text-gray-700">© 2026 AstroVed. All rights reserved.</p>
              <p className="mt-3 space-x-4">
                <a href="https://www.astroved.com/" className="hover:text-indigo-600 transition-colors">Unsubscribe</a> 
                <span className="text-gray-300">|</span> 
                <a href="https://www.astroved.com/" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
                <span className="text-gray-300">|</span> 
                <a href="https://www.astroved.com/" className="hover:text-indigo-600 transition-colors">View in Browser</a>
              </p>
            </div>
            
          </div>
        </Body>
      </Html>
    </Tailwind>
  );
}
