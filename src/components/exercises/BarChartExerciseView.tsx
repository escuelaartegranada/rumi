import { useState } from 'react';
import { BarChartExercise } from '../../lib/exercises';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { Check, X } from 'lucide-react';

interface Props {
  exercise: BarChartExercise;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function BarChartExerciseView({ exercise, onCorrect, onIncorrect }: Props) {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  const handleSelect = (arg: string | number | boolean) => {
    setSelectedLabel(String(arg));
    if (String(arg) === String(exercise.correctAnswer)) {
      onCorrect();
    } else {
      onIncorrect();
    }
  };

  // Ensure scale goes up to max count, but at least 5 for empty space
  const maxCount = Math.max(...exercise.data.map(d => d.count), 5);

  return (
    <div className="w-full flex-1 flex flex-col bg-white rounded-3xl p-6 md:p-8 border-4 border-slate-100 shadow-sm relative overflow-hidden">
      
      {/* Chart Area */}
      <h3 className="text-slate-500 font-bold mb-4 text-center">Gráfico de animales en la granja</h3>
      <div className="flex-1 flex items-end justify-around gap-2 md:gap-4 mb-8 px-4 md:px-8 relative border-b-8 border-slate-700 min-h-[300px]">
        
        {/* Y Axis Guides (Optional, mostly for visual reference) */}
        {[...Array(maxCount)].map((_, i) => (
          <div key={`y-${i}`} className="absolute w-full border-b-2 border-slate-100 border-dashed z-0" style={{ bottom: `${(i + 1) * 44}px` }} />
        ))}

        {exercise.data.map((item, i) => (
          <div key={item.label} className="relative z-10 flex flex-col items-center w-20 md:w-24">
            
            {/* Stacked Blocks like in page 219 */}
            <div className="flex flex-col-reverse mb-2 items-center" style={{ gap: '2px' }}>
              {[...Array(maxCount)].map((_, j) => (
                j < item.count ? (
                  <motion.div 
                    key={j}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 + j * 0.05 }}
                    className={cn(
                      "w-10 h-10 md:w-14 md:h-10 rounded-sm border-2 shadow-sm flex items-center justify-center",
                      i % 4 === 0 ? "bg-blue-400 border-blue-600" :
                      i % 4 === 1 ? "bg-pink-400 border-pink-600" :
                      i % 4 === 2 ? "bg-amber-400 border-amber-600" : "bg-emerald-400 border-emerald-600"
                    )}
                  >
                    {/* Tiny highlight to look like a plastic block */}
                    <div className="w-3/4 h-3/4 rounded-sm border border-white/30" />
                  </motion.div>
                ) : (
                  <div key={j} className="w-10 h-10 md:w-14 md:h-10" /> // spacer to keep height consistent
                )
              ))}
            </div>

            {/* Label (Animal Box at the bottom) */}
            <div className="bg-sky-100 rounded-xl px-2 py-1 md:px-4 md:py-2 border-2 border-sky-200 mt-2 shadow-sm relative -bottom-4 z-20 tooltip">
               <div className="text-4xl md:text-5xl drop-shadow-md">{item.emoji}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Answer Area */}
      <div className="flex justify-center gap-4 flex-wrap mt-8">
        {exercise.questionType === 'specific' ? (
           // Numbers
           [1, 2, 3, 4, 5, 6].map(num => (
             <button
                key={num}
                onClick={() => handleSelect(num)}
                className={cn(
                  "w-16 h-16 md:w-20 md:h-20 text-4xl font-bold rounded-2xl shadow-sm border-b-8 hover:-translate-y-1 transition-all",
                  selectedLabel === String(num) ? "bg-slate-200 border-slate-300 transform translate-y-1 border-b-0" : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                )}
             >
               {num}
             </button>
           ))
        ) : exercise.questionType === 'yes_no_all' ? (
           // Yes/No Boolean
           <>
              <button onClick={() => handleSelect(true)} className={cn("px-12 py-6 text-4xl font-bold rounded-3xl border-b-8 flex items-center gap-4 transition-all hover:-translate-y-1", selectedLabel === "true" ? "bg-green-100 border-green-200 transform translate-y-1 border-b-0 text-green-700" : "bg-green-50 text-green-600 border-green-200 hover:bg-green-100")}>
                <Check className="w-10 h-10" /> Sí
              </button>
              <button onClick={() => handleSelect(false)} className={cn("px-12 py-6 text-4xl font-bold rounded-3xl border-b-8 flex items-center gap-4 transition-all hover:-translate-y-1", selectedLabel === "false" ? "bg-red-100 border-red-200 transform translate-y-1 border-b-0 text-red-700" : "bg-red-50 text-red-600 border-red-200 hover:bg-red-100")}>
                <X className="w-10 h-10" /> No
              </button>
           </>
        ) : (
          // Animals
          exercise.data.map(item => (
             <button
                key={item.label}
                onClick={() => handleSelect(item.label)}
                className={cn(
                  "px-6 py-4 md:px-8 md:py-6 text-5xl bg-white border-4 rounded-3xl shadow-sm hover:-translate-y-2 hover:shadow-md transition-all flex flex-col items-center gap-2",
                  selectedLabel === item.label ? "border-slate-300 transform translate-y-1 bg-slate-100" : "border-slate-100"
                )}
             >
               {item.emoji}
             </button>
          ))
        )}
      </div>

    </div>
  );
}
