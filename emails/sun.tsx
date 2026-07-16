import React from 'react';
import { Html, Head, Preview, Body, Tailwind } from '@react-email/components';

export default function Sun() {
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
        <Preview>Unlock Your Potential 🚀 The current planetary transits are creating powerful shifts in career and wealth. Are you ready?</Preview>
        <Body style={{ backgroundColor: '#F4F4F5', padding: '40px 0' }}>
          <div className="max-w-2xl mx-auto bg-[#Fdfbf7] border border-gray-200 shadow-2xl rounded-2xl overflow-hidden font-sans my-10">
            
            {/* 1. Header - Premium Astro Branding */}
            <div className="text-center border-b-4 border-amber-500 flex justify-center py-4">
              <img src="https://cdn.astroved.com/images/images-av/AstroVed-Logo.svg" className='object-contain w-40 h-20' alt="ASTROVED" /> 
            </div>

            {/* 2. Hero Section with Background Image & Overlay */}
            <div className="relative text-center py-16 px-6">
              {/* Background Image (Career/Success Theme) */}
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center opacity-90"
                style={{ backgroundImage: "url('https://phplexus.astroved.com/articles/uploads/news_image/ah_news_38592.jpg')" }}
              ></div>
              {/* Dark Overlay for Text Readability - Changed to Purple/Fuchsia tone for Career */}
              <div className="absolute inset-0 z-0 bg-purple-950/75"></div>
              
              {/* Hero Content */}
              <div className="relative z-10">
                <h2 className="text-4xl font-calibra font-bold text-white mb-4 drop-shadow-md animate-bounce">
                  Unlock Your Potential 🚀
                </h2>
                <p className="text-lg font-calibra text-purple-100 max-w-md mx-auto font-light drop-shadow-sm">
                  The current planetary transits are creating powerful shifts in career and wealth. Are you ready?
                </p>
              </div>
            </div>

            {/* 3. Main Content Area */}
            <div className="p-10">
              <div className="prose font-calibra prose-slate max-w-none text-gray-700 text-base leading-relaxed mb-10 text-center">
                <p>
                  Dear Member, it’s been a while since you visited us! Right now, specific planetary alignments are opening new doors for professional growth, promotions, and financial stability.
                </p>
                <p>
                  Don't miss out on what the universe has planned for your <span className='text-xl font-bold text-purple-900'>Career Path</span>. Let us help you seize these opportunities with clarity.
                </p>
              </div>

              {/* 4. PRIMARY CTA: The Main Offer (Glow Effect) */}
              <div className="text-center mb-5 relative">
                <div className="h-full"></div>
                <a href="https://www.astroved.com/" style={{ textDecoration: 'none' }}>
                  <button className="relative bg-gradient-to-r from-amber-500 to-amber-600 hover:from-purple-500 hover:to-amber-500 text-purple-950 font-extrabold py-4 px-10 rounded-full text-lg transition-all transform hover:-translate-y-1 w-full sm:w-auto border border-gray-300 shadow-lg">
                    Claim 50% OFF: Career Report
                  </button>
                </a>
                <p className="text-xs text-gray-500 mt-4 font-medium uppercase tracking-wider animate-pulse">
                  ⏳ Offer Valid for 48 Hours Only
                </p>
              </div>

              {/* Divider */}
              <div className="flex items-center justify-center gap-4 mb-5 opacity-60">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-300"></div>
                <span className="text-purple-400 text-xl">✦</span>
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-300"></div>
              </div>

              {/* 5. THE UPSELL: Remedy / Pooja (Premium Card) */}
              <div className="bg-white border border-purple-100 rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all">
                
                {/* Decorative Background Element */}
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-50 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500"></div>

                <div className="relative z-10 text-center">
                  <span className="text-xs font-extrabold text-purple-600 bg-purple-50 px-4 py-1.5 rounded-full uppercase tracking-wider mb-4 inline-block border border-purple-100">
                    Recommended Remedy
                  </span>
                  
                  <h3 className="text-2xl font-serif font-bold text-purple-950 mt-2 mb-3">Attract Wealth & Success</h3>
                  <p className="text-gray-600 text-sm mb-8 px-4 leading-relaxed font-calibra">
                    Enhance your career prospects and remove workplace negativity with our powerful, authentic Lakshmi Kubera Homa.
                  </p>
                  
                  <a href="https://www.astroved.com/" style={{ textDecoration: 'none' }}>
                    <button className="bg-amber-300 hover:bg-amber-500 text-white font-semibold font-calibra py-3.5 px-8 rounded-xl shadow-md transition-colors w-full sm:w-auto border border-white-800">
                      Book Lakshmi Kubera Homa
                    </button>
                  </a>
                </div>
              </div>

            </div>

            {/* 6. Footer Area */}
            <div className="bg-gray-50 border-t border-gray-200 text-center py-8 text-xs text-gray-500">
              <p className="font-semibold text-gray-700">© 2026 AstroVed. All rights reserved.</p>
              <p className="mt-3 space-x-4">
                <a href="https://www.astroved.com/" className="hover:text-purple-600 transition-colors">Unsubscribe</a> 
                <span className="text-gray-300">|</span> 
                <a href="https://www.astroved.com/" className="hover:text-purple-600 transition-colors">Privacy Policy</a>
                <span className="text-gray-300">|</span> 
                <a href="https://www.astroved.com/" className="hover:text-purple-600 transition-colors">View in Browser</a>
              </p>
            </div>
            
          </div>
        </Body>
      </Html>
    </Tailwind>
  );
}
