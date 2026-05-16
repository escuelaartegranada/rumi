import { useEffect, useState } from 'react';
import { useStore } from '../store';
import { sound, tts } from '../lib/utils';
import { Exercise, generateBarChartExercises, generateWeightsExercises, generateDecompExercises, generateBlockAdditionExercises, generateTowerAdditionExercises, generateMake10Exercises, generateTwoStepExercises, getRepasoExercises } from '../lib/exercises';
import confetti from 'canvas-confetti';
import { X, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Placeholders for specific exercise components
import { BarChartExerciseView } from './exercises/BarChartExerciseView';
import { WeightsExerciseView } from './exercises/WeightsExerciseView';
import { DecompExerciseView } from './exercises/DecompExerciseView';
import { BlockAdditionExerciseView } from './exercises/BlockAdditionExerciseView';
import { TowerAdditionExerciseView } from './exercises/TowerAdditionExerciseView';
import { Make10ExerciseView } from './exercises/Make10ExerciseView';
import { TwoStepExerciseView } from './exercises/TwoStepExerciseView';

export function LessonScreen({ lessonId }: { lessonId: string }) {
  const { returnToMenu, addScore, score } = useStore();
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [status, setStatus] = useState<'idle' | 'success' | 'complete'>('idle');

  useEffect(() => {
    // Generate the 100 exercises
    let ex: Exercise[] = [];
    switch (lessonId) {
      case 'GRAFICOS': ex = generateBarChartExercises(100); break;
      case 'PESOS': ex = generateWeightsExercises(100); break;
      case 'DESCOMPOSICION': ex = generateDecompExercises(100); break;
      case 'SUMAS_BLOQUES': ex = generateBlockAdditionExercises(100); break;
      case 'SUMAS_TORRE': ex = generateTowerAdditionExercises(100); break;
      case 'CALCULO_10': ex = generateMake10Exercises(100); break;
      case 'PROBLEMAS_2_PASOS': ex = generateTwoStepExercises(100); break;
      case 'REPASO': ex = getRepasoExercises(100); break;
    }
    setExercises(ex);
  }, [lessonId]);

  const currentExercise = exercises[currentIndex];

  useEffect(() => {
    if (currentExercise && status === 'idle') {
      tts.speak(currentExercise.instruction);
    }
  }, [currentExercise, status]);

  const handleCorrect = () => {
    sound.playCorrect();
    tts.speak("¡Muy bien hecho!");
    setStatus('success');
    addScore(10);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#facc15', '#4ade80', '#60a5fa', '#f87171']
    });
  };

  const handleIncorrect = () => {
    sound.playIncorrect();
    tts.speak("No es correcto. ¡Inténtalo de nuevo!");
  };

  const nextExercise = () => {
    sound.playPop();
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(c => c + 1);
      setStatus('idle');
    } else {
      setStatus('complete');
      tts.speak("¡Felicidades! Has completado la lección.");
    }
  };

  const prevExercise = () => {
    sound.playPop();
    if (currentIndex > 0) {
      setCurrentIndex(c => c - 1);
      setStatus('idle');
    }
  };

  if (!currentExercise) return null;

  const progress = (currentIndex / exercises.length) * 100;

  return (
    <div className="fixed inset-0 bg-sky-50 flex flex-col font-sans overflow-hidden">
      {/* Top Bar */}
      <div className="h-20 bg-white shadow-sm flex items-center px-6 justify-between shrink-0 z-20">
        <button 
          onClick={() => { sound.playPop(); returnToMenu(); }}
          className="p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
        >
          <X className="w-8 h-8 text-slate-600" />
        </button>

        {/* Progress Bar */}
        <div className="flex-1 max-w-xl mx-4 md:mx-8">
          <div className="h-6 bg-slate-100 rounded-full overflow-hidden border-2 border-slate-200">
            <motion.div 
              className="h-full bg-green-400 origin-left"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0.2 }}
            />
          </div>
          <div className="text-center mt-1 text-sm font-bold text-slate-500">
            {currentIndex + 1} / {exercises.length}
          </div>
        </div>

        {/* Score display */}
        <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full shadow-inner mr-2 md:mr-0">
          <span className="text-2xl animate-pulse">⭐</span>
          <span className="text-xl font-black text-yellow-600">{score}</span>
        </div>
      </div>

      {/* Main Exercise Area */}
      <div className="flex-1 relative flex flex-col p-4 md:p-8 overflow-y-auto">
        
        {/* Instruction Bubble */}
        <AnimatePresence mode="wait">
          {status !== 'complete' && (
            <motion.div 
              key={currentExercise.id + "-instr"}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="max-w-3xl mx-auto bg-white p-6 rounded-3xl rounded-tl-none shadow-md border-2 border-blue-100 flex items-start gap-4 mb-8 shrink-0"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex justify-center items-center text-2xl shrink-0">
                👩🏻‍🏫
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-snug">
                {currentExercise.instruction}
              </h2>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Exercise Content */}
        <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto w-full relative pb-4">
          <AnimatePresence mode="wait">
            {status === 'idle' && (
              <motion.div
                key={currentExercise.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="w-full h-full flex flex-col"
              >
                {currentExercise.type === 'GRAFICOS' && <BarChartExerciseView exercise={currentExercise} onCorrect={handleCorrect} onIncorrect={handleIncorrect} />}
                {currentExercise.type === 'PESOS' && <WeightsExerciseView exercise={currentExercise} onCorrect={handleCorrect} onIncorrect={handleIncorrect} />}
                {currentExercise.type === 'DESCOMPOSICION' && <DecompExerciseView exercise={currentExercise} onCorrect={handleCorrect} onIncorrect={handleIncorrect} />}
                {currentExercise.type === 'SUMAS_BLOQUES' && <BlockAdditionExerciseView exercise={currentExercise} onCorrect={handleCorrect} onIncorrect={handleIncorrect} />}
                {currentExercise.type === 'SUMAS_TORRE' && <TowerAdditionExerciseView exercise={currentExercise} onCorrect={handleCorrect} onIncorrect={handleIncorrect} />}
                {currentExercise.type === 'CALCULO_10' && <Make10ExerciseView exercise={currentExercise} onCorrect={handleCorrect} onIncorrect={handleIncorrect} />}
                {currentExercise.type === 'PROBLEMAS_2_PASOS' && <TwoStepExerciseView exercise={currentExercise} onCorrect={handleCorrect} onIncorrect={handleIncorrect} />}
              </motion.div>
            )}

            {status === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center bg-white p-12 rounded-3xl shadow-xl border-4 border-green-400"
              >
                <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <Check className="w-20 h-20 text-green-500" strokeWidth={4} />
                </div>
                <h2 className="text-4xl font-black text-slate-800 mb-2">¡Muy bien hecho!</h2>
                <div className="text-2xl font-bold text-yellow-500 mb-8 animate-bounce flex items-center gap-2">
                   <span>⭐</span> ¡Has ganado +10 estrellas! <span>⭐</span>
                </div>
                <button
                  onClick={nextExercise}
                  className="bg-green-500 hover:bg-green-400 text-white text-2xl font-bold py-6 px-12 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-4"
                >
                  Siguiente <ArrowRight className="w-8 h-8" />
                </button>
              </motion.div>
            )}

            {status === 'complete' && (
              <motion.div
                key="complete"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-xl border-4 border-yellow-400"
              >
                <div className="text-8xl mb-6 flex animate-bounce">🏆⭐🎉</div>
                <h1 className="text-5xl font-black text-slate-800 mb-4 text-center">¡Lección completada!</h1>
                <p className="text-2xl text-slate-600 mb-8 font-medium">¡Has ganado un montón de estrellas!</p>
                <button
                  onClick={returnToMenu}
                  className="bg-purple-500 hover:bg-purple-400 text-white text-3xl font-bold py-6 px-16 rounded-full shadow-lg transition-all hover:scale-105"
                >
                  Volver al Menú
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Navigation */}
      {status !== 'complete' && (
        <div className="h-20 bg-white border-t border-slate-200 shrink-0 flex justify-between items-center px-8 z-20">
          <button 
            onClick={prevExercise}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-600 rounded-full font-bold disabled:opacity-50 hover:bg-slate-200 transition-colors text-lg"
          >
            <ArrowLeft className="w-6 h-6" /> Anterior
          </button>
          
          {status !== 'success' && (
            <button 
              onClick={nextExercise}
              className="flex items-center gap-2 px-6 py-3 bg-blue-100 text-blue-600 rounded-full font-bold hover:bg-blue-200 transition-colors text-lg"
            >
              Siguiente <ArrowRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
