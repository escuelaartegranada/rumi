import { useState } from 'react';
import { TwoStepProblemExercise } from '../../lib/exercises';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  exercise: TwoStepProblemExercise;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function TwoStepExerciseView({ exercise, onCorrect, onIncorrect }: Props) {
  const [ans1, setAns1] = useState('');
  const [ansfinal, setAnsFinal] = useState('');
  const [step, setStep] = useState(1);

  let correct1 = exercise.start;
  if (exercise.operation1 === 'add') correct1 = exercise.start + exercise.change1;
  else if (exercise.operation1 === 'sub') correct1 = exercise.start - exercise.change1;
  else if (exercise.operation1 === 'mul') correct1 = exercise.start * exercise.change1;

  let correctFinal = correct1;
  if (exercise.operation2 === 'add') correctFinal = correct1 + exercise.change2;
  else if (exercise.operation2 === 'sub') correctFinal = correct1 - exercise.change2;

  const handleCheck = () => {
    if (step === 1) {
      if (parseInt(ans1) === correct1) setStep(2);
      else onIncorrect();
    } else {
      if (parseInt(ansfinal) === correctFinal) onCorrect();
      else onIncorrect();
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center bg-white rounded-3xl p-8 border-4 border-slate-100 shadow-sm gap-8 text-center max-w-4xl">
      
      {/* Decorative */}
      {exercise.variant === 'cakes' ? (
        <div className="flex gap-4 w-full justify-center p-8 bg-pink-50 rounded-3xl flex-wrap">
           {/* Cookies visualization */}
           <motion.div initial={{scale:0}} animate={{scale:1}} className="flex text-8xl drop-shadow-md">
             🍪🍪🍪
           </motion.div>
        </div>
      ) : (
        <div className="text-8xl mb-4 animate-bounce">{exercise.emoji}</div>
      )}

      <div className="w-full bg-orange-50 rounded-3xl p-8 border-4 border-orange-100 mb-8 mt-4">
        <h3 className="text-2xl font-bold text-orange-800 mb-8">Paso 1: Calcula el primer cambio</h3>
        <div className="flex justify-center items-center gap-6 text-4xl font-black text-slate-700 flex-wrap">
          <div className="bg-white px-6 py-4 rounded-xl shadow-sm">{exercise.start}</div>
          <div className="text-slate-400">{exercise.operation1 === 'add' ? '+' : '-'}</div>
          <div className="bg-white px-6 py-4 rounded-xl shadow-sm">{exercise.change1}</div>
          <div>=</div>
          <input 
            disabled={step > 1}
            type="number" value={ans1} onChange={e=>setAns1(e.target.value)}
            className="w-24 h-20 text-center bg-white border-4 border-orange-200 rounded-xl"
          />
        </div>
      </div>

      {step === 2 && (
        <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} className="w-full bg-blue-50 rounded-3xl p-8 border-4 border-blue-100">
          <h3 className="text-2xl font-bold text-blue-800 mb-8">Paso 2: ¿Cuántos {exercise.variant === 'cakes' ? 'sobrarán' : 'hay al final'}?</h3>
          <div className="flex justify-center items-center gap-6 text-4xl font-black text-slate-700 flex-wrap">
            <div className="bg-white px-6 py-4 rounded-xl shadow-sm">{ans1}</div>
            <div className="text-slate-400">{exercise.operation2 === 'add' ? '+' : '-'}</div>
            <div className="bg-white px-6 py-4 rounded-xl shadow-sm">{exercise.change2}</div>
            <div>=</div>
            <input 
              type="number" value={ansfinal} onChange={e=>setAnsFinal(e.target.value)}
              className="w-24 h-20 text-center bg-white border-4 border-blue-200 rounded-xl focus:border-blue-400"
            />
          </div>
        </motion.div>
      )}

      <button
        onClick={handleCheck}
        disabled={(step === 1 && !ans1) || (step === 2 && !ansfinal)}
        className="bg-green-500 hover:bg-green-400 text-white text-2xl font-bold py-6 px-16 rounded-full shadow-lg hover:-translate-y-1 transition-all flex items-center gap-3 disabled:opacity-50 mt-4"
      >
        {step === 1 ? 'Siguiente paso' : 'Comprobar'} <Check className="w-8 h-8" />
      </button>

    </div>
  );
}
