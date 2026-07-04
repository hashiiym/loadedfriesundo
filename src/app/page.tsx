"use client";

import { useEffect, useState } from 'react';
import { Search, MapPin, Clock, Navigation, Star, Plus, Utensils } from 'lucide-react';
import { SignInButton, SignUpButton, UserButton, useAuth } from '@clerk/nextjs';
import AddSpotModal from '@/components/AddSpotModal';

interface Spot {
  id: string;
  name: string;
  address: string;
  rating: number;
  is_open: boolean;
  image_url: string;
}

export default function Home() {
  const [spots, setSpots] = useState<Spot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isSignedIn, isLoaded: isAuthLoaded } = useAuth();

  const fetchSpots = async () => {
    try {
      const res = await fetch('/api/spots');
      if (res.ok) {
        const data = await res.json();
        setSpots(data || []);
      }
    } catch (error) {
      console.error("Failed to fetch spots", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSpots();
  }, []);

  return (
    <main className="min-h-screen bg-[#121212] font-sans relative pb-20">
      {/* Top Navbar */}
      <nav className="flex justify-between items-center w-full max-w-7xl mx-auto py-6 px-4 md:px-8">
        <div className="flex items-center gap-3">
          <Utensils className="text-[#FF9800] w-6 h-6" />
          <span className="text-white font-bold text-xl tracking-tight">Loaded Fries Undo</span>
        </div>
        <div className="flex items-center gap-4">
          {!isAuthLoaded ? (
            <div className="w-10 h-10 animate-pulse bg-gray-800 rounded-full" />
          ) : !isSignedIn ? (
            <>
              <SignInButton mode="modal">
                <button className="text-white font-medium px-4 py-2 hover:text-gray-300 transition-colors">Sign in</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="bg-[#FF9800] text-white font-semibold px-6 py-2 rounded-full hover:bg-[#E65100] transition-colors">Join</button>
              </SignUpButton>
            </>
          ) : (
            <UserButton appearance={{ elements: { avatarBox: "w-10 h-10" } }} />
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center mt-12 md:mt-24 mb-20 md:mb-32 px-4">
        {/* Neon Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-[#FF9800]/10 blur-3xl rounded-full pointer-events-none" />
        
        <h1 className="relative z-10 text-5xl md:text-[5.5rem] leading-[1.1] font-extrabold mb-6 uppercase">
          <span className="text-white block tracking-wider">SATISFY YOUR CRAVING.</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9800] to-[#FFC107] block">DISCOVER LOADED FRIES.</span>
        </h1>
        <p className="relative z-10 text-gray-400 text-sm md:text-base mb-10 tracking-wide">For the ultimate fry enthusiasts.</p>
        
        <div className="relative w-full max-w-2xl group">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-500 group-focus-within:text-[#FF9800] transition-colors" />
          </div>
          <input 
            type="text" 
            placeholder="Search by name, spot or area..." 
            className="w-full bg-[#1E1E1E] text-white border border-transparent focus:border-[#FF9800] rounded-full py-4 pl-14 pr-6 outline-none transition-all placeholder-gray-500 shadow-xl"
          />
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-32">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
          <div>
            <h2 className="text-white text-2xl font-bold uppercase tracking-wide">Loaded Fries Near You</h2>
            <p className="text-gray-400 text-sm mt-1">{isLoading ? 'Loading...' : `${spots.length} spots found`}</p>
          </div>
          {!isAuthLoaded ? null : isSignedIn ? (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="hidden md:flex items-center gap-2 border border-[#FF9800] text-[#FF9800] rounded-full px-5 py-2 hover:bg-[#FF9800]/10 transition-colors font-medium"
            >
              <Plus className="w-4 h-4" />
              Add spot
            </button>
          ) : (
            <SignInButton mode="modal">
              <button className="hidden md:flex items-center gap-2 border border-[#FF9800] text-[#FF9800] rounded-full px-5 py-2 hover:bg-[#FF9800]/10 transition-colors font-medium">
                <Plus className="w-4 h-4" />
                Add spot
              </button>
            </SignInButton>
          )}
        </div>
        
        {/* Filter Row */}
        <div className="flex items-center gap-3 mb-10 overflow-x-auto pb-2 scrollbar-hide">
          <button className="bg-[#FF9800] text-white px-6 py-2 rounded-full font-medium whitespace-nowrap">All</button>
          <button className="bg-[#1E1E1E] border border-gray-800 hover:border-gray-600 text-gray-300 px-6 py-2 rounded-full font-medium transition-colors whitespace-nowrap">Open now</button>
          <button className="bg-[#1E1E1E] border border-gray-800 hover:border-gray-600 text-gray-300 px-6 py-2 rounded-full font-medium transition-colors whitespace-nowrap">Closed</button>
        </div>

        {/* The Grid & Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <p className="text-gray-500 col-span-full text-center py-10 font-medium text-lg">Loading spots from database...</p>
          ) : spots.length === 0 ? (
            <p className="text-gray-500 col-span-full text-center py-10 font-medium text-lg">No spots found. Be the first to add one!</p>
          ) : (
            spots.map((spot) => (
              <div key={spot.id} className="bg-[#1E1E1E] rounded-3xl overflow-hidden border border-gray-800 flex flex-col hover:-translate-y-1 hover:shadow-lg hover:shadow-[#FF9800]/10 transition-all duration-300 group">
                <div className="h-56 w-full relative overflow-hidden">
                  <img 
                    src={spot.image_url} 
                    alt={spot.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  {spot.is_open && (
                    <div className="absolute top-4 left-4 bg-[#4CAF50]/20 text-[#4CAF50] px-2 py-1 rounded-md text-xs font-bold border border-[#4CAF50]/30 flex items-center gap-1.5 backdrop-blur-md">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#4CAF50]"></div>
                      Open
                    </div>
                  )}
                  {!spot.is_open && (
                    <div className="absolute top-4 left-4 bg-red-500/20 text-red-500 px-2 py-1 rounded-md text-xs font-bold border border-red-500/30 flex items-center gap-1.5 backdrop-blur-md">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                      Closed
                    </div>
                  )}
                </div>
                
                <div className="p-5 flex flex-col gap-4 flex-grow">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-white text-lg tracking-wide uppercase">{spot.name}</h3>
                    <span className="bg-black/40 border border-gray-800 text-[#FF9800] text-xs font-bold px-2.5 py-1 rounded-md">
                      $$
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < spot.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
                      ))}
                    </div>
                    <p className="text-xs text-gray-500">{spot.rating > 0 ? `${spot.rating} stars` : 'No ratings yet'}</p>
                  </div>
                  
                  <div className="flex flex-col gap-2.5 mt-2">
                    <div className="flex items-center gap-3 text-gray-400">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <p className="text-sm truncate">{spot.address}</p>
                    </div>
                    <div className="flex items-center gap-3 text-gray-400">
                      <Clock className="w-4 h-4 shrink-0" />
                      <p className="text-sm">9:00 AM - 11:00 PM</p>
                    </div>
                  </div>
                  
                  <p className="line-clamp-2 text-sm text-gray-400 mt-2 flex-grow leading-relaxed">
                    User submitted loaded fries spot.
                  </p>
                  
                  <button className="w-full bg-[#FF9800] hover:bg-[#E65100] text-white rounded-xl py-3.5 flex justify-center items-center gap-2 font-semibold transition-colors mt-3">
                    <Navigation className="w-5 h-5" />
                    Get Directions
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 left-6 z-50 md:hidden">
        {isAuthLoaded && isSignedIn ? (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-[#FF9800] hover:bg-[#E65100] text-white rounded-full px-6 py-4 flex items-center gap-2 font-semibold shadow-xl shadow-[#FF9800]/20 transition-transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            Add Spot
          </button>
        ) : isAuthLoaded && !isSignedIn ? (
          <SignInButton mode="modal">
            <button className="bg-[#FF9800] hover:bg-[#E65100] text-white rounded-full px-6 py-4 flex items-center gap-2 font-semibold shadow-xl shadow-[#FF9800]/20 transition-transform hover:scale-105">
              <Plus className="w-5 h-5" />
              Add Spot
            </button>
          </SignInButton>
        ) : null}
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        {isAuthLoaded && isSignedIn ? (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-[#FF9800] hover:bg-[#E65100] text-white rounded-full w-16 h-16 flex items-center justify-center shadow-xl shadow-[#FF9800]/20 transition-transform hover:scale-105"
          >
            <Utensils className="w-6 h-6" />
          </button>
        ) : isAuthLoaded && !isSignedIn ? (
          <SignInButton mode="modal">
            <button className="bg-[#FF9800] hover:bg-[#E65100] text-white rounded-full w-16 h-16 flex items-center justify-center shadow-xl shadow-[#FF9800]/20 transition-transform hover:scale-105">
              <Utensils className="w-6 h-6" />
            </button>
          </SignInButton>
        ) : null}
      </div>

      <AddSpotModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchSpots} 
      />
    </main>
  );
}
