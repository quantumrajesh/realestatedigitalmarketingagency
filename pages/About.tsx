import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mission */}
        <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">About Grow Boost Digital</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                "Empowering Indian real estate businesses with smart, data-driven digital marketing."
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div className="space-y-6">
                <h2 className="text-3xl font-bold text-white">Our Story</h2>
                <p className="text-gray-400 leading-relaxed">
                    Founded in 2020, Grow Boost Digital started with a simple observation: Real Estate marketing was stuck in the past. Billboards and newspaper ads weren't providing the granular data developers needed.
                </p>
                <p className="text-gray-400 leading-relaxed">
                    We combined our expertise in digital performance marketing with deep real estate domain knowledge. Today, we manage over $5M in ad spend annually for India's top builders.
                </p>
            </div>
            <div className="relative">
                <div className="absolute inset-0 bg-primary/20 transform rotate-3 rounded-2xl"></div>
                <img src="https://picsum.photos/800/600?grayscale" alt="Team meeting" className="relative rounded-2xl shadow-2xl" />
            </div>
        </div>

        {/* Team */}
        <div>
            <h2 className="text-3xl font-bold text-white text-center mb-12">The Leadership</h2>
            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { name: "Rajesh Kumar", role: "Founder & CEO", img: "https://picsum.photos/300/300?grayscale" },
                    { name: "Sarah Jenkins", role: "Head of Performance", img: "https://picsum.photos/301/301?grayscale" },
                    { name: "Amit Singh", role: "Creative Director", img: "https://picsum.photos/302/302?grayscale" },
                ].map((member, i) => (
                    <div key={i} className="text-center">
                        <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-4 border-navyLight">
                            <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-lg font-bold text-white">{member.name}</h3>
                        <p className="text-primary text-sm">{member.role}</p>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default About;