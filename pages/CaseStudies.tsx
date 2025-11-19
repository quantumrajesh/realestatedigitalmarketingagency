import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ArrowUpRight } from 'lucide-react';

const data = [
  { name: 'Month 1', Spend: 2000, Revenue: 4000 },
  { name: 'Month 2', Spend: 2500, Revenue: 8500 },
  { name: 'Month 3', Spend: 3000, Revenue: 15000 },
  { name: 'Month 4', Spend: 3500, Revenue: 28000 },
];

const CaseStudies: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Success Stories</h1>
          <p className="text-xl text-gray-400">Real results for real clients.</p>
        </div>

        {/* Hero Case Study */}
        <div className="bg-navyLight rounded-3xl border border-white/10 overflow-hidden mb-20">
            <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="text-primary font-bold mb-2">FEATURED PROJECT</div>
                    <h2 className="text-3xl font-bold text-white mb-4">Skyline Towers: Pre-Launch Campaign</h2>
                    <p className="text-gray-400 mb-8">
                        We helped a major developer sell out 60% of their inventory before the foundation was even laid using a mix of Veo-generated teasers and targeted LinkedIn Ads.
                    </p>
                    <div className="grid grid-cols-2 gap-6 mb-8">
                        <div>
                            <div className="text-3xl font-bold text-white">1,200+</div>
                            <div className="text-sm text-gray-500">Qualified Leads</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-white">850%</div>
                            <div className="text-sm text-gray-500">ROAS</div>
                        </div>
                    </div>
                    <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                        Book a similar campaign <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>
                <div className="bg-navy/50 p-8 min-h-[300px]">
                    <h3 className="text-white text-sm font-semibold mb-4 text-center">Ad Spend vs Revenue Growth</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                            <YAxis stroke="#94a3b8" fontSize={12} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#0a192f', borderColor: '#334155', color: '#fff' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Legend />
                            <Bar dataKey="Spend" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="Revenue" fill="#0056ff" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>

        {/* Other Case Studies */}
        <div className="grid md:grid-cols-2 gap-8">
             {[1, 2].map((i) => (
                 <div key={i} className="bg-navyLight p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors">
                     <div className="flex justify-between items-start mb-6">
                         <div className="w-12 h-12 bg-white/10 rounded-full"></div>
                         <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold">Sold Out</span>
                     </div>
                     <h3 className="text-xl font-bold text-white mb-2">Luxury Villa Project {i}</h3>
                     <p className="text-gray-400 text-sm mb-6">Generated 50 site visits in the first week through Facebook Lead Forms.</p>
                     <div className="h-px bg-white/10 w-full mb-6"></div>
                     <div className="flex justify-between text-sm">
                         <span className="text-gray-400">Cost per Lead</span>
                         <span className="text-white font-bold">$12.50</span>
                     </div>
                 </div>
             ))}
        </div>

      </div>
    </div>
  );
};

export default CaseStudies;