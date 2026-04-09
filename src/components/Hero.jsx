import React from 'react';
import { ArrowRight, Bot, Zap, ShieldCheck } from 'lucide-react';

const Hero = ({ setActiveTab }) => {
  return (
    <section className="pt-32 pb-20 px-6 min-h-[90vh] flex flex-col justify-center relative">
      <div className="max-w-7xl mx-auto text-center z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8 animate-float">
          <Bot className="w-4 h-4" />
          <span className="text-sm font-medium">Next-Gen AI Marketplace</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-space font-bold tracking-tight mb-8 leading-tight">
          Share Resources,<br />
          <span className="text-gradient">Powered by Intelligence</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-12 leading-relaxed">
          The first master's grade peer-to-peer sharing marketplace that uses advanced Machine Learning to match, price, and moderate listings instantly.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => setActiveTab('market')}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg shadow-primary/25"
          >
            Explore Market
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-medium transition-all backdrop-blur-sm">
            Read Research Paper
          </button>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-white/10 pt-12">
          <div className="flex flex-col items-center text-center">
            <div className="bg-primary/20 p-4 rounded-full mb-4">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-white font-semibold mb-2">Smart Matching</h3>
            <p className="text-sm text-gray-400">NLP-driven search finds exactly what you need.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-secondary/20 p-4 rounded-full mb-4">
              <Zap className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-white font-semibold mb-2">Dynamic Pricing</h3>
            <p className="text-sm text-gray-400">AI predicts the fair market value instantly.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-emerald-500/20 p-4 rounded-full mb-4">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-white font-semibold mb-2">Auto Moderation</h3>
            <p className="text-sm text-gray-400">Vision models flag inappropriate listings.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
