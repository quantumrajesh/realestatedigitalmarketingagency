import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, BarChart3, CheckCircle2, Play } from 'lucide-react';
import VeoPromo from '../components/VeoPromo';
import { generateMarketingImage } from '../services/geminiService';

const Home: React.FC = () => {
  const [heroBg, setHeroBg] = useState<string>('https://picsum.photos/1920/1080?grayscale');

  useEffect(() => {
    // Attempt to generate a unique hero background on load
    const fetchHero = async () => {
       try {
         const img = await generateMarketingImage("Futuristic digital city interface overlaying a luxury skyscraper, dark blue and neon blue color palette, cybersecurity style");
         if (img) setHeroBg(img);
       } catch (e) {
         // Fallback silently
       }
    };
    fetchHero();
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0 z-0">
            <img src={heroBg} alt="Hero Background" className="w-full h-full object-cover opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/90 to-navy"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8 animate-fade-in-up">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-sm text-gray-200 font-medium">Top Rated Real Estate Agency 2025</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-tight">
                We Grow Real Estate <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                    Businesses with Digital Power
                </span>
            </h1>
            
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10">
                Stop chasing leads. Start closing deals. We specialize in high-conversion campaigns for developers, builders, and agents.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/contact" className="w-full sm:w-auto bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_30px_rgba(0,86,255,0.4)] hover:shadow-[0_0_50px_rgba(0,86,255,0.6)] flex items-center justify-center gap-2">
                    Get Proposal <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/case-studies" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center">
                   View Case Studies
                </Link>
            </div>
        </div>
      </section>

      {/* Video Promo Section */}
      <section className="py-20 bg-navyLight">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                          Experience the Future of <br/> <span className="text-primary">Real Estate Marketing</span>
                      </h2>
                      <p className="text-gray-400 mb-6 text-lg">
                          We don't just run ads. We create immersive experiences using cutting-edge AI video technology (Google Veo) to showcase properties before they are even built.
                      </p>
                      <ul className="space-y-4 mb-8">
                          {['AI-Generated Walkthroughs', 'Drone Footage Editing', 'Viral Social Reels'].map((item, i) => (
                              <li key={i} className="flex items-center gap-3 text-gray-300">
                                  <div className="bg-primary/20 p-1 rounded-full">
                                      <CheckCircle2 className="w-4 h-4 text-primary" />
                                  </div>
                                  {item}
                              </li>
                          ))}
                      </ul>
                  </div>
                  <div className="w-full">
                      <VeoPromo />
                  </div>
              </div>
          </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-navy relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Agents & Builders Choose Us</h2>
                  <p className="text-gray-400 max-w-2xl mx-auto">We understand the property market cycle like no other agency.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                  {[
                      { icon: TrendingUp, title: "High-Intent Leads", desc: "We target buyers ready to purchase, not just window shoppers." },
                      { icon: BarChart3, title: "Transparent ROI", desc: "Real-time dashboards showing exactly where your budget goes." },
                      { icon: Users, title: "CRM Automation", desc: "Never miss a follow-up. We automate lead nurturing via WhatsApp & Email." }
                  ].map((feature, idx) => (
                      <div key={idx} className="bg-navyLight p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-all hover:transform hover:-translate-y-2">
                          <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-primary">
                              <feature.icon className="w-7 h-7" />
                          </div>
                          <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                          <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* CTA Strip */}
      <section className="py-20 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to 10x your Property Sales?</h2>
              <p className="text-blue-100 text-xl mb-8">Book a free strategy call with our senior real estate marketing experts.</p>
              <Link to="/contact" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-full font-bold text-lg shadow-xl transition-all">
                  Schedule Consultation
              </Link>
          </div>
      </section>
    </div>
  );
};

export default Home;