import { useState, useRef, useEffect } from 'react';
import { WeightsExercise } from '../../lib/exercises';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { RefreshCcw, Check } from 'lucide-react';

interface Props {
  exercise: WeightsExercise;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function WeightsExerciseView({ exercise, onCorrect, onIncorrect }: Props) {
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  
  // For draggables (order question)
  const [slots, setSlots] = useState<(string | null)[]>([null, null, null]);

  const handleSelectOne = (id: string) => {
    setSelectedTarget(id);
    if (typeof exercise.correctAnswer !== 'number' && typeof exercise.correctAnswer !== 'string' && exercise.correctAnswer.length === 1 && exercise.correctAnswer[0] === id) {
      onCorrect();
    } else {
      onIncorrect();
    }
  };

  const isOrderQuestion = exercise.questionType.startsWith('order');

  // Simple drag-n-drop simulated with clicks for tablet-accessibility (easier than native HTML5 drag on touch)
  const [heldItem, setHeldItem] = useState<string | null>(null);

  const handleTakeItem = (id: string, fromSlotIndex: number = -1) => {
    setHeldItem(id);
    if (fromSlotIndex !== -1) {
      setSlots(s => {
        const newSlots = [...s];
        newSlots[fromSlotIndex] = null;
        return newSlots;
      });
    }
  };

  const handlePlaceItem = (slotIndex: number) => {
    if (!heldItem) return;
    setSlots(s => {
      const newSlots = [...s];
      // If there's already an item here, swap back to pool (we just overwrite for simplicity, but a real app might swap)
      newSlots[slotIndex] = heldItem;
      return newSlots;
    });
    setHeldItem(null);
  };

  // Auto-check when slots are full
  useEffect(() => {
    if (isOrderQuestion && slots.every(s => s !== null)) {
      if (typeof exercise.correctAnswer !== 'number' && typeof exercise.correctAnswer !== 'string' && slots.join(',') === exercise.correctAnswer.join(',')) {
        setTimeout(onCorrect, 300);
      } else {
        setTimeout(onIncorrect, 300);
      }
    }
  }, [slots, exercise, isOrderQuestion, onCorrect, onIncorrect]);

  // Derive available items (items not in slots)
  const availableItems = exercise.animals.filter(a => !slots.includes(a.id));

  return (
    <div className="w-full flex-1 flex flex-col bg-white rounded-3xl p-8 border-4 border-slate-100 shadow-sm relative">
      
      {/* SeeSaw Visualization */}
      <div className="flex-1 min-h-[300px] flex items-center justify-center relative mb-8 bg-sky-50 rounded-3xl overflow-hidden">
        {/* Sky background */}
        <div className="absolute top-10 left-10 text-4xl opacity-50">☁️</div>
        <div className="absolute top-5 right-20 text-6xl opacity-50">☁️</div>
        
        {/* The balanza (seesaw) */}
        <div className="relative w-3/4 max-w-2xl h-40 mt-32">
          {/* Base */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[50px] border-b-slate-700 z-10" />
          
          {/* Beam */}
          <motion.div 
            className="absolute bottom-[50px] left-0 right-0 h-4 bg-orange-400 rounded-full origin-center"
            initial={{ rotate: 10 }}
            animate={{ 
              rotate: 
                (isOrderQuestion) ? 0 : 
                (exercise.animals[0].weight > exercise.animals[1].weight ? -15 : 15) 
            }}
            transition={{ type: "spring", stiffness: 60, damping: 12 }}
          >
            {/* Plates */}
            <div className="absolute -top-4 left-4 w-24 h-4 bg-orange-200 rounded-full -translate-x-1/2" />
            <div className="absolute -top-4 right-4 w-24 h-4 bg-orange-200 rounded-full translate-x-1/2" />

            {/* Content on seesaw based on question type */}
            {!isOrderQuestion && (
              <>
                 <div className="absolute -top-20 left-4 text-6xl -translate-x-1/2 origin-bottom drop-shadow-lg">
                   {exercise.animals[0].emoji}
                 </div>
                 <div className="absolute -top-20 right-4 text-6xl translate-x-1/2 origin-bottom drop-shadow-lg">
                   {exercise.animals[1].emoji}
                 </div>
              </>
            )}

          </motion.div>
        </div>
      </div>

      {/* Interaction Area */}
      {isOrderQuestion ? (
        <div className="flex flex-col items-center gap-8">
           {/* Available Pool */}
           <div className="flex gap-4 p-4 min-h-[120px] bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl w-full justify-center items-center">
             {availableItems.map(a => (
               <button
                 key={a.id}
                 onClick={() => handleTakeItem(a.id)}
                 className={cn(
                   "text-6xl p-4 bg-white rounded-2xl shadow-sm border-2 transition-all hover:scale-105",
                   heldItem === a.id ? "border-blue-400 ring-4 ring-blue-100" : "border-slate-100"
                 )}
               >
                 {a.emoji}
               </button>
             ))}
             {availableItems.length === 0 && <span className="text-slate-400 font-bold">Sin animales</span>}
           </div>

           <div className="flex items-center gap-4 text-slate-800 font-bold text-xl">
             <span>Más pesado</span>
             <span className="text-slate-400">→</span>
             <span>Menos pesado</span>
           </div>

           {/* Slots */}
           <div className="flex gap-4">
             {slots.map((slotId, index) => {
               const animal = exercise.animals.find(a => a.id === slotId);
               return (
                 <button
                   key={index}
                   onClick={() => slotId ? handleTakeItem(slotId, index) : handlePlaceItem(index)}
                   className={cn(
                     "w-32 h-32 rounded-3xl border-4 flex items-center justify-center text-7xl transition-all",
                     heldItem && !slotId ? "border-dashed border-blue-400 bg-blue-50 cursor-pointer animate-pulse" : 
                     slotId ? "border-slate-200 bg-white cursor-pointer shadow-sm" : 
                     "border-dashed border-slate-300 bg-slate-50 cursor-default"
                   )}
                 >
                   {animal ? animal.emoji : ''}
                 </button>
               )
             })}
           </div>
           
           <button onClick={() => setSlots([null,null,null])} className="text-slate-400 hover:text-slate-600 flex items-center gap-2 mt-4 font-bold">
             <RefreshCcw className="w-5 h-5"/> Empezar de nuevo
           </button>
        </div>
      ) : (
        <div className="flex justify-center gap-8">
          {exercise.animals.slice(0, 2).map(a => (
             <button
               key={a.id}
               onClick={() => handleSelectOne(a.id)}
               className={cn(
                 "w-48 h-48 bg-white border-8 rounded-3xl shadow-sm flex flex-col items-center justify-center gap-4 transition-all hover:-translate-y-2 hover:shadow-md",
                 selectedTarget === a.id ? "border-blue-400" : "border-slate-100"
               )}
             >
               <span className="text-7xl">{a.emoji}</span>
               <span className="text-2xl font-bold text-slate-700 capitalize">{a.id}</span>
             </button>
          ))}
        </div>
      )}
    </div>
  );
}
