import { useState } from 'react';
import { Make10Exercise } from '../../lib/exercises';
import { Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface Props {
  exercise: Make10Exercise;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function Make10ExerciseView({ exercise, onCorrect, onIncorrect }: Props) {
  const [step, setStep] = useState(1);
  const [split1, setSplit1] = useState('');
  const [split2, setSplit2] = useState('');
  const [finalAns, setFinalAns] = useState('');

  const isLeftSmall = exercise.num1 < exercise.num2;
  const bigNum = isLeftSmall ? exercise.num2 : exercise.num1;
  const smallNum = isLeftSmall ? exercise.num1 : exercise.num2;
  
  const next10 = bigNum + exercise.step1_split;

  const handleCheck = () => {
    if (step === 1) {
      if (parseInt(split1) === exercise.step1_split && parseInt(split2) === exercise.step1_rem) {
        setStep(2);
      } else if (parseInt(split1) === exercise.step1_rem && parseInt(split2) === exercise.step1_split) {
        setStep(2); // allow swapped order just in case
      } else {
        onIncorrect();
      }
    } else {
      if (parseInt(finalAns) === (exercise.num1 + exercise.num2)) {
        onCorrect();
      } else {
        onIncorrect();
      }
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center bg-white rounded-3xl p-8 border-4 border-slate-100 shadow-sm gap-12">
      
      <div className="flex w-full justify-center gap-8 mb-8">
         <div className="bg-orange-50 border-4 border-orange-200 rounded-3xl p-6 relative max-w-2xl w-full flex items-center gap-6">
            <div className="text-7xl">🦊</div>
            <p className="text-2xl font-bold text-orange-800 flex-1">
              {step === 1 
                ? `Para calcular ${exercise.num1} + ${exercise.num2} más rápido, ¡vamos a buscar la siguiente decena! ¿Cuánto le falta a ${bigNum} para llegar a ${next10}? Rompe el ${smallNum} en dos partes:`
                : `¡Genial! Hemos juntado ${bigNum} y ${split1} para hacer ${next10}. Ahora suma lo que falta:`}
            </p>
         </div>
      </div>

      <div className="relative text-4xl md:text-6xl font-black text-slate-700 w-full max-w-4xl mx-auto">
        
        {/* Top: 37 + 5 or 6 + 45 */}
        <div className="flex justify-center gap-12 mb-12">
          <span>{exercise.num1}</span>
          <span className="text-slate-300">+</span>
          <span>{exercise.num2}</span>
        </div>

        {/* Tree lines and inputs */}
        <div className="relative flex justify-center -mt-8">
           
           <div className="flex justify-center gap-16 relative w-full">
             
             {/* LEFT SIDE ENTIRE BLOCK */}
             <div className="flex flex-col items-center flex-1 justify-start">
               {isLeftSmall ? (
                 <>
                   <svg className="w-32 h-16 ml-8" style={{overflow:'visible'}}>
                      <line x1="64" y1="0" x2="0" y2="64" stroke="#cbd5e1" strokeWidth="4" />
                      <line x1="64" y1="0" x2="128" y2="64" stroke="#cbd5e1" strokeWidth="4" />
                   </svg>
                   <div className="flex gap-4 mt-4 w-40 justify-center ml-8 z-10">
                     <div className="flex flex-col items-center">
                       <input 
                         disabled={step > 1}
                         type="number" value={split2} onChange={e=>setSplit2(e.target.value)}
                         className="w-16 h-16 text-center bg-blue-50 border-4 border-blue-200 rounded-xl"
                       />
                       <span className="text-sm font-bold text-blue-500 mt-2 uppercase">Sobra</span>
                     </div>
                     <span className="text-slate-300 relative top-2">+</span>
                     <div className="flex flex-col items-center">
                       <input 
                         disabled={step > 1}
                         type="number" value={split1} onChange={e=>setSplit1(e.target.value)}
                         className="w-16 h-16 text-center bg-red-50 border-4 border-red-200 rounded-xl outline-none"
                       />
                       <span className="text-sm font-bold text-red-500 mt-2 uppercase text-center leading-tight">Llegar a<br/>{next10}</span>
                     </div>
                   </div>
                 </>
               ) : (
                 <>
                   <div className="h-16 w-1 border-l-4 border-slate-300" />
                   <span className="mt-8">{exercise.num1}</span>
                 </>
               )}
             </div>

             {/* RIGHT SIDE ENTIRE BLOCK */}
             <div className="flex flex-col items-center flex-1 justify-start">
               {!isLeftSmall ? (
                 <>
                   <svg className="w-32 h-16 mr-8" style={{overflow:'visible'}}>
                      <line x1="64" y1="0" x2="0" y2="64" stroke="#cbd5e1" strokeWidth="4" />
                      <line x1="64" y1="0" x2="128" y2="64" stroke="#cbd5e1" strokeWidth="4" />
                   </svg>
                   <div className="flex gap-4 mt-4 w-40 justify-center mr-8 z-10">
                     <div className="flex flex-col items-center">
                       <input 
                         disabled={step > 1}
                         type="number" value={split1} onChange={e=>setSplit1(e.target.value)}
                         className="w-16 h-16 text-center bg-red-50 border-4 border-red-200 rounded-xl outline-none"
                       />
                       <span className="text-sm font-bold text-red-500 mt-2 uppercase text-center leading-tight">Llegar a<br/>{next10}</span>
                     </div>
                     <span className="text-slate-300 relative top-2">+</span>
                     <div className="flex flex-col items-center">
                       <input 
                         disabled={step > 1}
                         type="number" value={split2} onChange={e=>setSplit2(e.target.value)}
                         className="w-16 h-16 text-center bg-blue-50 border-4 border-blue-200 rounded-xl"
                       />
                       <span className="text-sm font-bold text-blue-500 mt-2 uppercase">Sobra</span>
                     </div>
                   </div>
                 </>
               ) : (
                 <>
                   <div className="h-16 w-1 border-l-4 border-slate-300" />
                   <span className="mt-8">{exercise.num2}</span>
                 </>
               )}
             </div>

           </div>
        </div>

        {/* Step 2 lines */}
        <AnimatePresence>
          {step === 2 && (
             <motion.div initial={{opacity:0, y:-20}} animate={{opacity:1, y:0}} className="mt-16 flex flex-col items-center z-0 relative">
                
                {/* Visual tie for the "Make 10" pair */}
                <div className="absolute -top-16 flex justify-center w-full">
                  <svg className="w-[300px] h-16" style={{overflow:'visible'}}>
                    {isLeftSmall ? (
                      <>
                        <line x1="100" y1="0" x2="150" y2="64" stroke="#f87171" strokeWidth="4" strokeDasharray="8" />
                        <line x1="260" y1="0" x2="150" y2="64" stroke="#f87171" strokeWidth="4" strokeDasharray="8" />
                      </>
                    ) : (
                      <>
                        <line x1="40" y1="0" x2="150" y2="64" stroke="#f87171" strokeWidth="4" strokeDasharray="8" />
                        <line x1="200" y1="0" x2="150" y2="64" stroke="#f87171" strokeWidth="4" strokeDasharray="8" />
                      </>
                    )}
                  </svg>
                </div>

               <div className="flex gap-12 mt-4 text-5xl items-center relative z-10 bg-white p-4 rounded-3xl pt-8">
                 {isLeftSmall ? (
                    <>
                      <span>{split2}</span>
                      <span className="text-slate-300">+</span>
                      <span className="text-red-500">{next10}</span>
                    </>
                 ) : (
                    <>
                      <span className="text-red-500">{next10}</span>
                      <span className="text-slate-300">+</span>
                      <span>{split2}</span>
                    </>
                 )}
               </div>

               <svg className="w-48 h-16 mt-4" style={{overflow:'visible'}}>
                  <line x1="0" y1="0" x2="96" y2="64" stroke="#cbd5e1" strokeWidth="4" />
                  <line x1="192" y1="0" x2="96" y2="64" stroke="#cbd5e1" strokeWidth="4" />
               </svg>
               <input 
                   type="number" value={finalAns} onChange={e=>setFinalAns(e.target.value)}
                   className="w-40 h-24 text-center bg-green-50 border-4 border-green-200 focus:border-green-400 focus:outline-none rounded-3xl mt-4 text-6xl"
                 />
             </motion.div>
          )}
        </AnimatePresence>

      </div>

      <button
        onClick={handleCheck}
        disabled={(step === 1 && (!split1 || !split2)) || (step === 2 && !finalAns)}
        className="bg-green-500 hover:bg-green-400 text-white text-2xl font-bold py-6 px-16 rounded-full shadow-lg hover:-translate-y-1 transition-all flex items-center gap-3 disabled:opacity-50 mt-12"
      >
        {step === 1 ? 'Siguiente paso' : 'Comprobar'} <Check className="w-8 h-8" />
      </button>

    </div>
  );
}
