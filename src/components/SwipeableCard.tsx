import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { type Creator } from "../lib/dataStore";

export default function SwipeableCard({ 
  creator, 
  onSwipe, 
  onTap 
}: { 
  creator: Creator, 
  onSwipe: (dir: 'left' | 'right') => void,
  onTap: () => void 
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-10, 10]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 100) {
      onSwipe('right');
    } else if (info.offset.x < -100) {
      onSwipe('left');
    }
  };

  return (
    <motion.div
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="absolute w-full h-[60vh] max-w-sm rounded-[32px] overflow-hidden cursor-grab active:cursor-grabbing border border-white/10 shadow-2xl backdrop-blur-xl bg-black/40"
    >
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{ background: `radial-gradient(circle at top, ${creator.accentColor}, transparent 70%)` }}
      />
      
      {/* Content */}
      <div className="relative w-full h-full flex flex-col p-6 text-white justify-between" onClick={onTap}>
        <div className="flex justify-between items-start">
          <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium backdrop-blur-md">
            CREATOR PERSONA
          </span>
        </div>

        <div className="flex flex-col items-center flex-grow justify-center mt-8">
           <div 
             className="w-32 h-32 rounded-full mb-6 border-2 border-white/20 shadow-lg bg-cover bg-center bg-white"
             style={{ 
               backgroundImage: `url(${creator.avatar})`, 
               backgroundColor: creator.accentColor,
               boxShadow: `0 0 40px ${creator.accentColor}40`
             }} 
           />
           <h2 className="text-4xl font-bold tracking-tight mb-1 text-center">{creator.name}</h2>
           <p className="text-white/60 text-sm mb-4">Fan-made Creator Persona</p>
           <p className="text-center text-white/80 text-sm max-w-[200px] leading-relaxed">
             {creator.category}
           </p>
        </div>

        <div className="flex justify-between items-center text-white/50 text-sm pt-4 border-t border-white/10">
          <span>← Swipe</span>
          <span className="font-medium text-white">Tap to Chat</span>
          <span>Swipe →</span>
        </div>
      </div>
    </motion.div>
  );
}
