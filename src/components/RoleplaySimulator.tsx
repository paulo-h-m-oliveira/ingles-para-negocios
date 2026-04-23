import { useState } from 'react';
import { motion } from 'framer-motion';
import type { DialogueTurn } from '../data/content';
import { User, UserCircle, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface RoleplaySimulatorProps {
  dialogue: DialogueTurn[];
  title: string;
}

export function RoleplaySimulator({ dialogue, title }: RoleplaySimulatorProps) {
  const [activeRole, setActiveRole] = useState<'Seller' | 'Customer'>('Seller');

  return (
    <div className="rounded-2xl bg-navy-800/50 border border-navy-700 overflow-hidden shadow-2xl">
      <div className="bg-navy-700/50 p-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <UserCircle className="text-accent w-5 h-5" />
          {title}
        </h3>
        <div className="flex gap-2 p-1 bg-navy-900 rounded-lg">
          {(['Seller', 'Customer'] as const).map((role) => (
            <button
              key={role}
              onClick={() => setActiveRole(role)}
              className={cn(
                "px-4 py-1.5 rounded-md text-sm font-medium transition-all",
                activeRole === role 
                  ? "bg-accent text-navy-900" 
                  : "text-gray-400 hover:text-white"
              )}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {dialogue.map((turn, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: turn.role === 'Seller' ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={cn(
              "flex flex-col max-w-[85%] space-y-1",
              turn.role === 'Seller' ? "items-start mr-auto" : "items-end ml-auto"
            )}
          >
            <div className={cn(
              "flex items-center gap-2 text-xs font-bold mb-1",
              turn.role === 'Seller' ? "text-accent" : "text-gold"
            )}>
              {turn.role === 'Seller' ? <User className="w-3 h-3" /> : <UserCircle className="w-3 h-3" />}
              {turn.role === activeRole ? `PRACTICE: ${turn.role}` : turn.role}
            </div>
            
            <div className={cn(
              "p-4 rounded-2xl relative group",
              turn.role === 'Seller' 
                ? "bg-navy-700 rounded-tl-none border-l-2 border-accent" 
                : "bg-navy-900 rounded-tr-none border-r-2 border-gold"
            )}>
              <p className={cn(
                "text-lg leading-relaxed",
                turn.role === activeRole ? "text-white font-medium" : "text-gray-300"
              )}>
                {turn.text}
              </p>
              <div className="mt-2 pt-2 border-t border-navy-600/30">
                <p className="text-sm text-gray-500 italic group-hover:text-gray-400 transition-colors">
                  {turn.translation}
                </p>
              </div>
              {turn.role === activeRole && (
                <div className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="bg-navy-900/80 p-4 border-t border-navy-700">
        <p className="text-xs text-gray-400 text-center flex items-center justify-center gap-2">
          <ChevronRight className="w-3 h-3 text-accent" />
          Focus on the <span className="text-accent font-bold">{activeRole}</span> parts to practice your lines.
        </p>
      </div>
    </div>
  );
}
