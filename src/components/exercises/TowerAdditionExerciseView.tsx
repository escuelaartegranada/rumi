import { useState, useRef } from 'react';
import { TowerAdditionExercise } from '../../lib/exercises';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Props {
  exercise: TowerAdditionExercise;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function TowerAdditionExerciseView({ exercise, onCorrect, onIncorrect }: Props) {
  const [carry, setCarry] = useState<string>('');
  const [unitsAns, setUnitsAns] = useState<string>('');
  const [tensAns, setTensAns] = useState<string>('');

  const tens1 = Math.floor(exercise.num1 / 10);
  const units1 = exercise.num1 % 10;
  const tens2 = Math.floor(exercise.num2 / 10);
  const units2 = exercise.num2 % 10;

  const correctUnitsAns = (units1 + units2) % 10;
  const correctCarry = Math.floor((units1 + units2) / 10);
  const correctTensAns = tens1 + tens2 + correctCarry;

  const handleCheck = () => {
    // Make carry optional if it's 0, but enforce if it's 1
    const carryValue = carry === '' ? 0 : parseInt(carry);
    
    if (carryValue === correctCarry && 
        parseInt(unitsAns) === correctUnitsAns && 
        parseInt(tensAns) === correctTensAns) {
      onCorrect();
    } else {
      onIncorrect();
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center bg-white rounded-3xl p-8 border-4 border-slate-100 shadow-sm gap-12">
      
      <div className="relative text-5xl font-black text-slate-700 bg-sky-50 p-12 rounded-3xl border-2 border-sky-100">
        
        {/* Checkboard grid for the "tower" */}
        <div className="grid grid-cols-2 gap-4 text-center">
          
          {/* Header DU */}
          <div className="bg-red-500 text-white rounded-xl py-2 px-6">D</div>
          <div className="bg-blue-500 text-white rounded-xl py-2 px-6">U</div>

          {/* Carry Row */}
          <div className="h-16 flex justify-center items-center">
            <input 
              type="number" max="1"
              value={carry} onChange={e => setCarry(e.target.value.slice(0,1))}
              className="w-12 h-12 text-2xl text-center rounded-full border-4 border-dashed border-red-300 focus:border-red-500 text-red-600 bg-white"
              placeholder="?"
            />
          </div>
          <div className="h-16" />

          {/* Num 1 */}
          <div className="py-2">{tens1}</div>
          <div className="py-2">{units1}</div>

          {/* Num 2 */}
          <div className="relative py-2">
            <span className="absolute -left-12 top-2 text-slate-400">+</span>
            {tens2}
          </div>
          <div className="py-2">{units2}</div>

          {/* Divider */}
          <div className="col-span-2 border-b-8 border-slate-700 my-2" />

          {/* Result Row */}
          <div>
            <input 
               type="number" value={tensAns} onChange={e => setTensAns(e.target.value.slice(0,1))}
               className="w-20 h-20 text-center bg-red-50 border-4 border-red-200 rounded-xl"
            />
          </div>
          <div>
            <input 
               type="number" value={unitsAns} onChange={e => setUnitsAns(e.target.value.slice(0,1))}
               className="w-20 h-20 text-center bg-blue-50 border-4 border-blue-200 rounded-xl"
            />
          </div>

        </div>
      </div>

      <button
        onClick={handleCheck}
        disabled={!unitsAns || !tensAns}
        className="bg-green-500 hover:bg-green-400 text-white text-2xl font-bold py-6 px-16 rounded-full shadow-lg hover:-translate-y-1 transition-all disabled:opacity-50 flex items-center gap-3"
      >
        Comprobar <Check className="w-8 h-8" />
      </button>

    </div>
  );
}
