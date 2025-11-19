import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        setLoading(false);
        toast.success("Message sent! We'll call you shortly.");
        (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="pt-24 pb-20 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16">
            {/* Info */}
            <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's Discuss Your Next Project</h1>
                <p className="text-gray-400 text-lg mb-10">
                    Ready to scale your real estate business? Fill out the form, and our strategist will contact you within 2 hours.
                </p>

                <div className="space-y-8">
                    <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg text-primary">
                            <Phone className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold">Phone</h3>
                            <p className="text-gray-400">+91 98765 43210</p>
                            <p className="text-gray-500 text-sm">Mon-Fri 9am-6pm</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg text-primary">
                            <Mail className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold">Email</h3>
                            <p className="text-gray-400">hello@growboost.digital</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg text-primary">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold">Office</h3>
                            <p className="text-gray-400">123 Business Park, Tech Hub</p>
                            <p className="text-gray-400">Mumbai, India</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form */}
            <div className="bg-navyLight p-8 rounded-3xl border border-white/10 shadow-2xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                            <input required type="text" className="w-full bg-navy border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none" placeholder="John" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                            <input required type="text" className="w-full bg-navy border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none" placeholder="Doe" />
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                        <input required type="email" className="w-full bg-navy border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none" placeholder="john@company.com" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">I am a...</label>
                        <select className="w-full bg-navy border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none">
                            <option>Real Estate Agent</option>
                            <option>Property Developer</option>
                            <option>Builder</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                        <textarea required rows={4} className="w-full bg-navy border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:outline-none" placeholder="Tell us about your goals..."></textarea>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                        {loading ? 'Sending...' : 'Book Free Consultation'}
                        {!loading && <Send className="w-4 h-4" />}
                    </button>
                </form>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;