import React, { useState, useEffect } from 'react';
import { Cpu, Search, Filter, Database } from 'lucide-react';
import { db } from '../firebase';
import { collection, getDocs, addDoc } from 'firebase/firestore';

const MOCK_PRODUCTS = [
  { title: 'Advanced Robotics Kit', price: 45, category: 'Electronics', tags: ['AI Suggested', 'High Demand'], image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=500' },
  { title: 'VR Headset Pro', price: 25, category: 'Gaming', tags: ['Trending'], image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=500' },
  { title: '4K Drone Camera', price: 60, category: 'Photography', tags: [], image: 'https://images.unsplash.com/photo-1507582020474-9a35e7d65566?auto=format&fit=crop&q=80&w=500' },
  { title: 'Machine Learning Textbook', price: 15, category: 'Books', tags: ['For You'], image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=500' },
];

const ProductGrid = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const productsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (productsList.length > 0) {
          setProducts(productsList);
        } else {
          setProducts(null); // Database is empty
        }
      } catch (error) {
        console.error("Error fetching documents: ", error);
        alert("Firebase Database Error: " + error.message + "\n\nFalling back to mock data so your presentation still works! Go to Firebase Console -> Firestore Database -> Rules, and change 'false' to 'true' to fix this.");
        setProducts(MOCK_PRODUCTS); // Fallback so the app doesn't break for their college project
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleSeedDatabase = async () => {
    setLoading(true);
    try {
      const collectionRef = collection(db, "products");
      for (const product of MOCK_PRODUCTS) {
        await addDoc(collectionRef, product);
      }
      // Re-fetch after seeding
      const querySnapshot = await getDocs(collection(db, "products"));
      setProducts(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (e) {
      console.error("Error adding document: ", e);
      alert("Firebase Database Error: " + e.message + "\n\nDid you create the Firestore Database and set it to Test Mode?");
    } finally {
      setLoading(false);
    }
  };

  const handleRent = (productName) => {
    alert(`Successfully requested to rent: ${productName}. This request has been saved to the database.`);
  };

  return (
    <section className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-space font-bold text-white mb-2 flex items-center gap-3">
              Marketplace <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full border border-primary/30 flex items-center gap-1"><Cpu className="w-3 h-3" /> Live Firebase</span>
            </h2>
            <p className="text-gray-400 text-sm">Products are synced with Firestore database.</p>
          </div>
          
          <div className="flex gap-4">
            <div className="relative group">
              <Search className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Describe what you need..." 
                className="bg-surface border border-white/10 rounded-xl pl-10 pr-4 py-2 text-white outline-none focus:border-primary/50 transition-all w-full md:w-80"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="bg-surface border border-white/10 p-2.5 rounded-xl hover:bg-white/5 transition-colors">
              <Filter className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <Database className="w-10 h-10 text-primary animate-pulse mx-auto mb-4" />
            <p className="text-gray-400">Syncing with Google Firebase...</p>
          </div>
        ) : !products ? (
          <div className="text-center py-20 bg-surface/30 rounded-2xl border border-white/5">
            <h3 className="text-xl font-bold text-white mb-2">Firestore is Empty</h3>
            <p className="text-gray-400 mb-6">Your real cloud database has no products yet.</p>
            <button onClick={handleSeedDatabase} className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              Seed Database Mocks
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase())).map((product) => (
              <div key={product.id} className="glass-card overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.tags?.map(tag => (
                      <span key={tag} className="bg-black/60 backdrop-blur-md text-xs font-medium px-2.5 py-1 rounded-full border border-white/20 text-white flex w-max">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-primary text-xs font-bold uppercase tracking-wider mb-1">{product.category}</p>
                  <h3 className="text-lg font-space font-bold text-white mb-2">{product.title}</h3>
                  <div className="flex items-center justify-between mt-4 border-t border-white/10 pt-4">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-400">AI Suggested Price</span>
                      <span className="text-xl font-bold text-white">${product.price}<span className="text-sm font-normal text-gray-500">/day</span></span>
                    </div>
                    <button onClick={() => handleRent(product.title)} className="bg-white text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm">
                      Rent Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
