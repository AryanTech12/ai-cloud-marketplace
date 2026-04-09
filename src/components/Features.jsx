import React from 'react';
import { Network, BrainCircuit, LineChart } from 'lucide-react';

const Features = () => {
  return (
    <section className="py-24 px-6 relative bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-space font-bold mb-4">Academic Level Innovation</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Built as a comprehensive Master's project demonstrating real-world cloud architecture and AI integration.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="glass-card p-8 group hover:bg-white/10 transition-all duration-300">
            <div className="bg-primary/20 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <BrainCircuit className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 font-space">Content-Based ML</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              We utilize cosine similarity matrix on TF-IDF vectors of item descriptions to recommend the most relevant products to users based on their browsing history.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="glass-card p-8 group hover:bg-white/10 transition-all duration-300 border-primary/30">
            <div className="bg-accent/20 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Network className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 font-space">Cloud Native App</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Fully containerized microservices ready for AWS/GCP deployment. Designed with high-availability and horizontal scalability principles.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="glass-card p-8 group hover:bg-white/10 transition-all duration-300">
            <div className="bg-secondary/20 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <LineChart className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 font-space">Real-time Analytics</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Redis-backed caching for real-time market trends and dynamic pricing adjustments based on supply and demand algorithms.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
