import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/30 selection:text-white">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/20 blur-[120px] pointer-events-none mix-blend-screen" />

      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="relative z-10">
        {activeTab === 'home' && (
          <>
            <Hero setActiveTab={setActiveTab} />
            <Features />
          </>
        )}
        {activeTab === 'market' && (
          <ProductGrid />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
