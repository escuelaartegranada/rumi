import { useState } from 'react';
import { BlockAdditionExercise } from '../../lib/exercises';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

interface Props {
  exercise: BlockAdditionExercise;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function BlockAdditionExerciseView({ exercise, onCorrect, onIncorrect }: Props) {
  const [answerInput, setAnswerInput] = useState('');

  const handleCheck = () => {
    let correct = exercise.num1 + exercise.num2;
    if (exercise.variant === 'legs') {
      correct = (exercise.animalsWithLegs![0].count * exercise.animalsWithLegs![0].legs) + 
                (exercise.animalsWithLegs![1].count * exercise.animalsWithLegs![1].legs);
    }

    if (parseInt(answerInput) === correct) {
      onCorrect();
    } else {
      onIncorrect();
    }
  };

  const tens1 = Math.floor(exercise.num1 / 10);
  const units1 = exercise.num1 % 10;
  
  const tens2 = Math.floor(exercise.num2 / 10);
  const units2 = exercise.num2 % 10;

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center bg-white rounded-3xl p-8 border-4 border-slate-100 shadow-sm gap-12">
      
      {exercise.variant === 'blocks' ? (
        <>
          {/* Blocks Visualization */}
          <div className="flex w-full max-w-4xl justify-around items-end p-8 bg-sky-50 rounded-3xl">
            
            {/* Number 1 Blocks */}
            <div className="flex items-end gap-6">
              <div className="flex gap-2">
                {Array.from({ length: tens1 }).map((_, i) => (
                  <motion.div key={`t1-${i}`} initial={{y: 20, opacity:0}} animate={{y:0, opacity:1}} className="w-8 h-48 bg-red-400 rounded-sm border-2 border-red-600">
                    {Array.from({length: 9}).map((_, j) => <div key={j} className="border-b-2 border-red-600 w-full" />)}
                  </motion.div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 max-w-[80px] content-end">
                {Array.from({ length: units1 }).map((_, i) => (
                  <motion.div key={`u1-${i}`} initial={{scale:0}} animate={{scale:1}} className="w-8 h-8 bg-blue-400 rounded-sm border-2 border-blue-600" />
                ))}
              </div>
            </div>

            <div className="text-6xl text-slate-300 font-black">+</div>

            {/* Number 2 Blocks */}
            <div className="flex items-end gap-6">
              <div className="flex gap-2">
                {Array.from({ length: tens2 }).map((_, i) => (
                  <motion.div key={`t2-${i}`} initial={{y: 20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.2}} className="w-8 h-48 bg-red-400 rounded-sm border-2 border-red-600">
                    {Array.from({length: 9}).map((_, j) => <div key={j} className="border-b-2 border-red-600 w-full" />)}
                  </motion.div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 max-w-[80px] content-end">
                {Array.from({ length: units2 }).map((_, i) => (
                  <motion.div key={`u2-${i}`} initial={{scale:0}} animate={{scale:1}} transition={{delay:0.2}} className="w-8 h-8 bg-blue-400 rounded-sm border-2 border-blue-600" />
                ))}
              </div>
            </div>
          </div>

          {/* Inputs */}
          <div className="flex items-center gap-6 text-5xl font-black text-slate-700">
            <div className="px-8 py-4 bg-slate-100 rounded-2xl">{exercise.num1}</div>
            <div>+</div>
            <div className="px-8 py-4 bg-slate-100 rounded-2xl">{exercise.num2}</div>
            <div>=</div>
            <input 
              type="number"
              value={answerInput}
              onChange={e => setAnswerInput(e.target.value)}
              className="w-32 h-24 text-center bg-green-50 border-4 border-green-200 focus:border-green-400 rounded-2xl outline-none"
            />
          </div>
        </>
      ) : (
        <>
          {/* LEGS VARIANT */}
          <div className="flex w-full max-w-4xl justify-around items-end p-8 bg-amber-50 rounded-3xl border-4 border-amber-100">
             {exercise.animalsWithLegs?.map((group, idx) => (
                <div key={idx} className="flex flex-col items-center">
                   <div className="flex flex-wrap max-w-xs gap-4 justify-center mb-4">
                     {Array.from({length: group.count}).map((_, i) => (
                        <motion.span key={i} initial={{scale:0}} animate={{scale:1}} transition={{delay: i*0.1}} className="text-6xl drop-shadow-sm">{group.emoji}</motion.span>
                     ))}
                   </div>
                   <div className="text-xl font-bold text-amber-800 bg-amber-200 px-4 py-2 rounded-full shadow-sm">
                     {group.count} animales × {group.legs} patas
                   </div>
                </div>
             ))}
          </div>
          
          <div className="text-3xl font-bold text-slate-700 flex items-center gap-6">
            <span>Total de patas = </span>
            <input 
              type="number"
              value={answerInput}
              onChange={e => setAnswerInput(e.target.value)}
              className="w-32 h-20 text-center bg-green-50 border-4 border-green-200 focus:border-green-400 rounded-2xl outline-none text-4xl"
            />
          </div>
        </>
      )}

      <button
        onClick={handleCheck}
        disabled={!answerInput}
        className="mt-4 bg-green-500 hover:bg-green-400 text-white text-2xl font-bold py-6 px-16 rounded-full shadow-lg hover:-translate-y-1 transition-all disabled:opacity-50 flex items-center gap-3"
      >
        Comprobar <Check className="w-8 h-8" />
      </button>

    </div>
  );
}
