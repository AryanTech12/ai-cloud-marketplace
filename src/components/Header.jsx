import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Sparkles, User, LogOut } from 'lucide-react';
import { auth, provider } from '../firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';

const Header = ({ activeTab, setActiveTab }) => {
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error signing in", error);
      alert("Firebase Sign In Failed: " + error.message + "\n\nDid you enable Google Auth in your Firebase Console?");
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-surface/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setActiveTab('home')}
        >
          <div className="bg-gradient-to-tr from-primary to-secondary p-2 rounded-xl group-hover:scale-105 transition-transform duration-300">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-space font-bold text-xl tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary transition-all">
            NexMarket
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 bg-white/5 backdrop-blur-lg px-6 py-2 rounded-full border border-white/5">
          <button 
            onClick={() => setActiveTab('home')}
            className={`text-sm font-medium transition-colors ${activeTab === 'home' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Home
          </button>
          <button 
            onClick={() => setActiveTab('market')}
            className={`text-sm font-medium transition-colors flex items-center gap-1 ${activeTab === 'market' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Explore Market <span className="bg-primary/20 text-primary text-[10px] px-2 py-0.5 rounded-full ml-1">Live DB</span>
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
          </button>
          
          {user ? (
            <div className="ml-2 flex items-center gap-3">
              <img src={user.photoURL} alt="Profile" className="w-8 h-8 rounded-full border border-primary/50" />
              <button onClick={handleSignOut} className="bg-white/10 hover:bg-red-500/20 hover:text-red-400 text-white p-2 rounded-lg transition-all duration-300 border border-white/5">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button onClick={handleSignIn} className="ml-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-300 font-medium text-sm border border-white/5">
              <User className="w-4 h-4" />
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
