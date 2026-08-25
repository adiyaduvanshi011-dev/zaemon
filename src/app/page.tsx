"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Navigation from "@/components/Navigation";
import SwipeableCard from "@/components/SwipeableCard";
import ChatInterface from "@/components/ChatInterface";
import { type Creator } from "@/lib/dataStore";
import Link from "next/link";

export default function Home() {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/creators')
      .then(res => res.json())
      .then(data => {
        setCreators(data);
        setLoading(false);
      });
  }, []);

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'left') {
      setCurrentIndex((prev) => (prev + 1) % creators.length);
    } else {
      setCurrentIndex((prev) => (prev - 1 + creators.length) % creators.length);
    }
  };

  const handleSwitchCreator = () => {
    handleSwipe('left');
  };

  if (loading) {
    return <div className="h-screen flex items-center justify-center text-white/50 bg-[#0a0a0a]">Loading creators...</div>;
  }

  if (creators.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-white/50 bg-[#0a0a0a] gap-4">
        <p>No creators found.</p>
        <Link href="/admin" className="px-4 py-2 bg-white text-black rounded-lg">Go to Admin Panel</Link>
      </div>
    );
  }

  const currentCreator = creators[currentIndex];

  return (
    <main className="relative w-full h-[100dvh] bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
      {!isChatOpen && <Navigation />}

      <AnimatePresence mode="wait">
        {!isChatOpen ? (
          <div className="relative w-full h-full flex flex-col items-center justify-center max-w-md mx-auto px-4 mt-12">
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl" />

            <div className="relative w-full flex items-center justify-center h-[60vh]">
              {creators.map((creator, i) => {
                const diff = (i - currentIndex + creators.length) % creators.length;
                if (diff > 2 && diff !== creators.length - 1) return null;

                const isFront = diff === 0;
                
                return (
                  <div 
                    key={creator.id}
                    className="absolute w-full h-full flex justify-center items-center transition-all duration-500"
                    style={{
                      zIndex: isFront ? 30 : 20 - diff,
                      opacity: isFront ? 1 : Math.max(0, 1 - diff * 0.4),
                      transform: `translateY(${!isFront ? diff * 20 : 0}px) scale(${!isFront ? 1 - diff * 0.05 : 1})`,
                      filter: !isFront ? `blur(${diff * 2}px)` : 'none',
                      pointerEvents: isFront ? 'auto' : 'none'
                    }}
                  >
                    {isFront && (
                      <SwipeableCard 
                        creator={creator} 
                        onSwipe={handleSwipe} 
                        onTap={() => setIsChatOpen(true)} 
                      />
                    )}
                    {!isFront && (
                      <div className="w-full h-full max-w-sm rounded-[32px] border border-white/5 bg-[#111]" />
                    )}
                  </div>
                )
              })}
            </div>
            
            <div className="mt-12 flex gap-2">
              {creators.map((c, i) => (
                <div 
                  key={c.id} 
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-white w-4' : 'bg-white/20'}`}
                />
              ))}
            </div>
            
            <Link href="/admin" className="absolute bottom-8 right-8 px-4 py-2 bg-white/5 text-white/50 text-xs rounded-full hover:bg-white/10 hover:text-white transition">
              Admin Panel
            </Link>
          </div>
        ) : (
          <ChatInterface 
            key="chat"
            creator={currentCreator} 
            onBack={() => setIsChatOpen(false)} 
            onSwitchCreator={handleSwitchCreator}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
