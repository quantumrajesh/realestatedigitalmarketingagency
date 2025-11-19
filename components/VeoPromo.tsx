import React, { useState } from 'react';
import { Play, Loader2, Film, AlertCircle } from 'lucide-react';
import { generatePromoVideo } from '../services/geminiService';
import toast from 'react-hot-toast';

const VeoPromo: React.FC = () => {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      toast("Generating Veo video... This may take a minute.", { icon: '🎥' });
      const url = await generatePromoVideo("Modern luxury apartment interior, cinematic lighting, slow camera pan, real estate marketing");
      setVideoUrl(url);
      toast.success("Video generated successfully!");
    } catch (err) {
      console.error(err);
      setError("Failed to generate video. Please ensure you have selected an API key via the Google AI Studio flow.");
      toast.error("Video generation failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative rounded-2xl overflow-hidden bg-navyLight border border-white/10 aspect-video flex flex-col items-center justify-center group shadow-2xl">
      
      {videoUrl ? (
        <video 
          src={videoUrl} 
          controls 
          autoPlay 
          loop 
          className="w-full h-full object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent"></div>
          
          <div className="relative z-10 text-center px-4">
            <div className="w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/30 backdrop-blur-sm">
              {loading ? <Loader2 className="w-8 h-8 text-white animate-spin" /> : <Film className="w-8 h-8 text-white" />}
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2">AI-Generated Property Tours</h3>
            <p className="text-gray-300 mb-6 max-w-md mx-auto">
              We use Google's Veo 3 model to create stunning video promos for your properties instantly.
            </p>
            
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="bg-white text-navy hover:bg-gray-100 px-6 py-2.5 rounded-full font-semibold transition-colors inline-flex items-center gap-2"
            >
              {loading ? 'Creating Video...' : 'Generate Demo Video'}
              {!loading && <Play className="w-4 h-4 fill-navy" />}
            </button>
            
            {error && (
              <div className="mt-4 flex items-center justify-center gap-2 text-red-400 text-sm bg-red-900/20 p-2 rounded-lg border border-red-900/50">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default VeoPromo;