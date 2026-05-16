import { Volume2, VolumeX, Star, Play } from 'lucide-react';
import { useStore } from './store';
import { sound, tts } from './lib/utils';
import { useEffect } from 'react';
import { LessonScreen } from './components/LessonScreen';
import { motion } from 'motion/react';

const LESSONS = [
  { id: 'GRAFICOS', title: 'Gráficos de Barras', icon: '📊', color: 'bg-blue-400' },
  { id: 'PESOS', title: 'Comparar Pesos', icon: '⚖️', color: 'bg-orange-400' },
  { id: 'DESCOMPOSICION', title: 'Decenas y Unidades', icon: '🧱', color: 'bg-red-400' },
  { id: 'SUMAS_BLOQUES', title: 'Sumas con Bloques', icon: '➕', color: 'bg-green-400' },
  { id: 'SUMAS_TORRE', title: 'Sumas en Torre', icon: '🏢', color: 'bg-purple-400' },
  { id: 'CALCULO_10', title: 'Cálculo Mental: Buscar 10', icon: '🧠', color: 'bg-amber-400' },
  { id: 'PROBLEMAS_2_PASOS', title: 'Problemas de 2 Pasos', icon: '🧁', color: 'bg-pink-400' },
  { id: 'REPASO', title: 'El Gran Repaso', icon: '🏆', color: 'bg-yellow-500' },
];

export default function App() {
  const { currentView, currentLesson, audioEnabled, setAudioEnabled, score, openLesson } = useStore();

  useEffect(() => {
    sound.setEnabled(audioEnabled);
    tts.setEnabled(audioEnabled);
  }, [audioEnabled]);

  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
    if (!audioEnabled) {
      sound.playPop();
    }
  };

  if (currentView === 'lesson' && currentLesson) {
    return <LessonScreen lessonId={currentLesson} />;
  }

  return (
    <div className="min-h-screen bg-sky-100 flex flex-col font-sans relative overflow-hidden">
      {/* Header */}
      <header className="p-6 flex justify-between items-center bg-white/50 backdrop-blur-sm rounded-b-3xl shadow-sm z-10 mx-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-yellow-300 rounded-full flex items-center justify-center text-3xl shadow-inner border-4 border-yellow-400">
            👧🏻
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">Mates con Mía y Uri</h1>
            <p className="text-slate-600 font-medium">¡Aprende jugando en la granja!</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="bg-white px-6 py-3 rounded-full shadow-sm flex items-center gap-2 border-2 border-slate-100">
            <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
            <span className="text-2xl font-bold text-slate-700">{score}</span>
          </div>
          <button 
            onClick={toggleAudio}
            className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-transform border-2 border-slate-100"
          >
            {audioEnabled ? <Volume2 className="text-slate-600" /> : <VolumeX className="text-slate-400" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto z-10 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
             <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-4xl font-extrabold text-slate-800 mb-2"
             >
               ¿A dónde vamos hoy?
             </motion.h2>
             <p className="text-xl text-slate-600 font-medium">¡Elige una lección para empezar a jugar!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LESSONS.map((lesson, idx) => (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                key={lesson.id}
                onClick={() => {
                  sound.playPop();
                  openLesson(lesson.id);
                }}
                className={`relative group bg-white p-6 rounded-3xl shadow-sm border-b-8 border-r-8 hover:border-b-4 hover:border-r-4 hover:translate-y-1 hover:translate-x-1 transition-all flex flex-col items-center gap-4 ${lesson.id === 'REPASO' ? 'border-yellow-500' : 'border-slate-200'}`}
              >
                <div className={`w-24 h-24 rounded-2xl ${lesson.color} shadow-inner flex items-center justify-center text-5xl group-hover:rotate-6 transition-transform`}>
                  {lesson.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-700 text-center leading-tight">
                  {lesson.title}
                </h3>
                
                <div className="absolute top-4 right-4 bg-white/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-5 h-5 fill-slate-700 text-slate-700 ml-0.5" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </main>

      {/* Decorative background elements */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-green-200/50 rounded-t-[100px] -z-10" />
      <div className="fixed bottom-10 left-10 text-6xl opacity-20 -z-10">🐮</div>
      <div className="fixed bottom-5 right-20 text-6xl opacity-20 -z-10">🐥</div>
    </div>
  );
}
