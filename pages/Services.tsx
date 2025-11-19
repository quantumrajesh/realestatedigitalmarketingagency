import React from 'react';
import { Check } from 'lucide-react';
import { ServiceTier } from '../types';

const pricingTiers: ServiceTier[] = [
  {
    name: "Starter Agent",
    price: "$999/mo",
    features: [
      "Social Media Management (FB/IG)",
      "5 High-Quality Posts/Month",
      "Basic Lead Gen Campaign",
      "Monthly Performance Report",
      "Email Support"
    ]
  },
  {
    name: "Growth Developer",
    price: "$2,499/mo",
    recommended: true,
    features: [
      "Everything in Starter",
      "Google Ads (Search & Display)",
      "Video Reels Creation (4/mo)",
      "Landing Page Optimization",
      "CRM Integration",
      "Bi-Weekly Strategy Calls"
    ]
  },
  {
    name: "Enterprise Builder",
    price: "Custom",
    features: [
      "Full-Stack Digital Marketing",
      "Dedicated Account Manager",
      "Drone Shoots & 3D Walkthroughs",
      "SEO & Content Strategy",
      "Automated Lead Nurturing (AI)",
      "24/7 Priority Support"
    ]
  }
];

const Services: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Our Services</h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Specialized marketing solutions tailored for the real estate ecosystem.
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
            {/* Detailed Service Cards */}
            {[
                {
                    title: "Lead Generation",
                    desc: "Targeted campaigns on Meta & Google to capture high-intent home buyers.",
                    img: "https://picsum.photos/800/600?grayscale&blur=2"
                },
                {
                    title: "Branding & Design",
                    desc: "Premium logo design, brochures, and brand identity for luxury developments.",
                    img: "https://picsum.photos/800/601?grayscale&blur=2"
                },
                {
                    title: "Web Development",
                    desc: "High-speed, SEO-optimized websites designed to convert visitors into site visits.",
                    img: "https://picsum.photos/800/602?grayscale&blur=2"
                }
            ].map((s, i) => (
                <div key={i} className="group relative overflow-hidden rounded-2xl aspect-[4/3]">
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6">
                        <h3 className="text-2xl font-bold text-white mb-2">{s.title}</h3>
                        <p className="text-gray-300 text-sm">{s.desc}</p>
                    </div>
                </div>
            ))}
        </div>

        {/* Pricing */}
        <div className="mb-12">
            <h2 className="text-3xl font-bold text-white text-center mb-12">Investment Plans</h2>
            <div className="grid lg:grid-cols-3 gap-8">
                {pricingTiers.map((tier, idx) => (
                    <div key={idx} className={`relative p-8 rounded-3xl border ${tier.recommended ? 'bg-navyLight border-primary shadow-[0_0_30px_rgba(0,86,255,0.15)]' : 'bg-navy border-white/10'}`}>
                        {tier.recommended && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold">
                                Most Popular
                            </div>
                        )}
                        <h3 className="text-xl font-semibold text-white mb-2">{tier.name}</h3>
                        <div className="text-4xl font-bold text-white mb-6">{tier.price}</div>
                        <ul className="space-y-4 mb-8">
                            {tier.features.map((feat, fIdx) => (
                                <li key={fIdx} className="flex items-start gap-3 text-gray-300 text-sm">
                                    <Check className="w-5 h-5 text-primary shrink-0" />
                                    {feat}
                                </li>
                            ))}
                        </ul>
                        <button className={`w-full py-3 rounded-xl font-bold transition-colors ${tier.recommended ? 'bg-primary text-white hover:bg-blue-600' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                            Choose Plan
                        </button>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Services;