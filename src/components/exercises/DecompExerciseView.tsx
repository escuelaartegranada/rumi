import { useState } from 'react';
import { DecompExercise } from '../../lib/exercises';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { Check } from 'lucide-react';

interface Props {
  exercise: DecompExercise;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function DecompExerciseView({ exercise, onCorrect, onIncorrect }: Props) {
  const [tensInput, setTensInput] = useState<string>('');
  const [unitsInput, setUnitsInput] = useState<string>('');
  
  // For inside/outside variant
  const [outsideInput, setOutsideInput] = useState<string>('');

  const handleCheck = () => {
    if (exercise.variant === 'standard') {
      if (parseInt(tensInput) === exercise.correctTens && parseInt(unitsInput) === exercise.correctUnits) {
        onCorrect();
      } else {
        onIncorrect();
      }
    } else {
      if (parseInt(outsideInput) === exercise.outsideCount) {
        onCorrect();
      } else {
        onIncorrect();
      }
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center bg-white rounded-3xl p-8 border-4 border-slate-100 shadow-sm gap-12">
      
      {exercise.variant === 'standard' ? (
        <>
          {/* Visual Representation (Blocks) */}
          <div className="flex items-end gap-12 p-8 bg-sky-50 rounded-3xl w-full justify-center min-h-[300px]">
            {/* Tens (Tall blocks) */}
            <div className="flex gap-2">
              {Array.from({ length: exercise.correctTens }).map((_, i) => (
                <motion.div 
                   key={`ten-${i}`}
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="w-8 h-48 bg-red-500 rounded-sm border-2 border-red-700 shadow-sm relative flex flex-col justify-between p-0.5"
                >
                  {/* Lines to make it look like 10 blocks */}
                  {Array.from({length: 9}).map((_, j) => (
                    <div key={j} className="border-b-2 border-red-700/50 w-full" />
                  ))}
                </motion.div>
              ))}
            </div>

            {/* Units (Small blocks) */}
            <div className="flex flex-wrap gap-2 max-w-[150px] content-end">
              {Array.from({ length: exercise.correctUnits }).map((_, i) => (
                <motion.div 
                   key={`unit-${i}`}
                   initial={{ opacity: 0, scale: 0 }}
                   animate={{ opacity: 1, scale: 1 }}
                   transition={{ delay: 0.5 + (i * 0.05) }}
                   className="w-8 h-8 bg-blue-500 rounded-sm border-2 border-blue-700 shadow-sm"
                />
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="flex items-center gap-8 text-4xl font-black text-slate-800">
            
            {/* Number Box */}
            <div className="px-8 py-6 bg-slate-100 rounded-2xl border-4 border-slate-200">
              {exercise.number}
            </div>

            <div>=</div>

            {/* Tens Input */}
            <div className="flex flex-col items-center gap-4">
              <input 
                type="number" 
                min="0" max="9"
                value={tensInput}
                onChange={(e) => setTensInput(e.target.value.slice(0, 1))}
                className="w-24 h-24 text-center text-5xl font-bold text-red-600 bg-red-50 rounded-2xl border-4 border-red-200 focus:border-red-400 focus:outline-none"
              />
              <span className="text-xl text-red-500 font-bold uppercase tracking-wider">Decenas</span>
            </div>

            <div className="text-slate-300 mb-10">+</div>

            {/* Units Input */}
            <div className="flex flex-col items-center gap-4">
              <input 
                type="number" 
                min="0" max="9"
                value={unitsInput}
                onChange={(e) => setUnitsInput(e.target.value.slice(0, 1))}
                className="w-24 h-24 text-center text-5xl font-bold text-blue-600 bg-blue-50 rounded-2xl border-4 border-blue-200 focus:border-blue-400 focus:outline-none"
              />
              <span className="text-xl text-blue-500 font-bold uppercase tracking-wider">Unidades</span>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Inside/Outside Representation */}
          <div className="flex items-center gap-12 p-8 bg-sky-50 rounded-3xl w-full justify-center min-h-[300px]">
             
             {/* Inside the corral */}
             <div className="w-64 h-64 border-8 border-orange-300 rounded-3xl flex flex-col items-center justify-center bg-orange-50 relative overflow-hidden">
                <div className="absolute top-2 left-2 text-orange-400 font-bold">DENTRO</div>
                <span className="text-6xl mb-2">🐔</span>
                <span className="text-4xl font-black text-slate-600">{exercise.insideCount}</span>
             </div>

             {/* Outside */}
             <div className="w-64 h-64 border-8 border-dashed border-sky-300 rounded-3xl flex flex-col items-center justify-center bg-white relative">
                <div className="absolute top-2 left-2 text-sky-400 font-bold">FUERA</div>
                <span className="text-6xl mb-2">🐔</span>
                <input 
                  type="number"
                  value={outsideInput}
                  onChange={(e) => setOutsideInput(e.target.value)}
                  className="w-24 h-16 text-center text-4xl font-black bg-sky-50 border-4 border-sky-200 rounded-xl"
                  placeholder="?"
                />
             </div>
          </div>
        </>
      )}

      <button
        onClick={handleCheck}
        disabled={exercise.variant === 'standard' ? (!tensInput || !unitsInput) : !outsideInput}
        className="mt-8 bg-green-500 hover:bg-green-400 text-white text-2xl font-bold py-6 px-16 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 disabled:opacity-50 disabled:hover:translate-y-0 flex items-center gap-3"
      >
        Comprobar <Check className="w-8 h-8" />
      </button>
    </div>
  );
}
