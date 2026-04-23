import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface VocabularyCardProps {
  term: string;
  translation: string;
  citations?: string;
  className?: string;
}

export function VocabularyCard({ term, translation, citations, className }: VocabularyCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className={cn("perspective-1000 h-32 w-full cursor-pointer", className)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        className="relative h-full w-full preserve-3d"
      >
        {/* Front side */}
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-navy-800 p-4 shadow-xl border border-navy-700 backface-hidden">
          <span className="text-xl font-bold text-white text-center">{term}</span>
          {citations && <span className="mt-2 text-[10px] text-gray-400 italic">{citations}</span>}
          <div className="absolute bottom-2 right-2 text-[10px] text-accent opacity-50">Click to translate</div>
        </div>

        {/* Back side */}
        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-accent p-4 shadow-xl border border-accent/20 backface-hidden [transform:rotateY(180deg)]">
          <span className="text-xl font-bold text-navy-900 text-center">{translation}</span>
        </div>
      </motion.div>
    </div>
  );
}
