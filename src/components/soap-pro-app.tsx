"use client";

import React, { useState, useEffect } from 'react';
import { 
  Beaker, 
  CheckCircle2, 
  AlertTriangle, 
  Droplets, 
  Clock,
  ShieldAlert,
  Calculator,
  ListChecks,
  ChevronRight,
  RotateCcw,
  Copy,
  Check
} from 'lucide-react';
import { baseIngredients, steps } from '@/lib/data';
import { cn } from '@/lib/utils';

export function SoapProApp() {
  const [activeTab, setActiveTab] = useState('calculator');
  const [targetVolume, setTargetVolume] = useState(60);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const baseYield = 60;

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isTimerRunning && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (timer === 0 && isTimerRunning) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timer]);

  const calculateQty = (baseQty: number) => {
    const ratio = targetVolume / baseYield;
    const result = baseQty * ratio;
    return result % 1 === 0 ? result.toLocaleString() : result.toFixed(1);
  };

  const startSodaTimer = () => {
    if (isTimerRunning) return;
    setTimer(600);
    setIsTimerRunning(true);
  };

  const toggleIngredient = (id: string) => {
    setCheckedIngredients(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleStep = (id: string) => {
    setCompletedSteps(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const resetAll = () => {
    setCompletedSteps([]);
    setCheckedIngredients([]);
    setTimer(0);
    setIsTimerRunning(false);
  };

  const copyRecipe = () => {
    const text = `📋 RECETA JABÓN PRO (${targetVolume} Litros)\n` + 
      baseIngredients.map(ing => `• ${ing.name}: ${calculateQty(ing.baseQty)} ${ing.unit}`).join('\n') +
      `\n\n⚠️ Recuerda: Curado de 20 a 30 días.`;
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopyFeedback(true);
        setTimeout(() => setCopyFeedback(false), 2000);
      });
    } else {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
          document.execCommand('copy');
          setCopyFeedback(true);
          setTimeout(() => setCopyFeedback(false), 2000);
        } catch (err) {
          console.error('Error al copiar', err);
        }
        document.body.removeChild(textArea);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  const TABS = [
    { id: 'calculator', icon: Calculator, label: 'Cálculo' },
    { id: 'process', icon: ListChecks, label: 'Proceso' },
    { id: 'safety', icon: ShieldAlert, label: 'Alerta' }
  ];

  return (
    <div className="max-w-xl mx-auto bg-white min-h-dvh shadow-2xl flex flex-col relative border-x border-gray-200">
      
      <header className="bg-gradient-to-br from-indigo-800 via-blue-700 to-cyan-500 p-8 text-white shadow-lg">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                <Beaker className="w-8 h-8 text-cyan-200" />
              </div>
              <h1 className="text-3xl font-black tracking-tighter uppercase italic font-headline">Soap Pro</h1>
            </div>
            <p className="text-blue-100 text-[10px] font-black tracking-[0.3em] uppercase opacity-80">Manual de Producción</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl rounded-[2rem] p-5 border border-white/20 text-right shadow-2xl">
            <p className="text-[10px] uppercase font-black text-blue-100 mb-1 leading-none">Rendimiento</p>
            <div className="flex items-baseline justify-end gap-1 leading-none">
              <span className="text-4xl font-black tracking-tighter">{targetVolume}</span>
              <span className="text-sm font-bold opacity-80 tracking-tighter">L</span>
            </div>
          </div>
        </div>
      </header>

      <nav className="flex bg-white sticky top-0 z-30 border-b border-gray-100 shadow-sm">
        {TABS.map((tab) => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex-1 flex flex-col items-center gap-1.5 py-5 transition-all relative',
              activeTab === tab.id ? 'text-blue-700 font-bold' : 'text-gray-400'
            )}
          >
            <tab.icon className={cn('w-5 h-5 transition-transform', activeTab === tab.id ? 'scale-110' : '')} />
            <span className="text-[10px] font-black uppercase tracking-widest">{tab.label}</span>
            {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-700 rounded-full mx-4"></div>}
          </button>
        ))}
      </nav>

      <main className="p-6 flex-1 pb-32">
        
        {activeTab === 'calculator' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16"></div>
              <div className="flex justify-between items-center mb-8 relative z-10">
                <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-500 font-headline">Volumen Deseado</h3>
                <button 
                  onClick={copyRecipe}
                  className="flex items-center gap-2 text-[10px] font-black uppercase bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-full transition-all shadow-lg active:scale-95"
                >
                  {copyFeedback ? <Check className="w-3 h-3 text-white" /> : <Copy className="w-3 h-3 text-blue-200" />}
                  {copyFeedback ? 'Copiado' : 'Copiar Receta'}
                </button>
              </div>
              
              <div className="relative z-10">
                <input 
                  type="range" min="5" max="500" step="5"
                  value={targetVolume}
                  onChange={(e) => setTargetVolume(Number(e.target.value))}
                  className="w-full h-3 bg-slate-800 rounded-full appearance-none cursor-pointer accent-blue-500 mb-4"
                />
                <div className="flex justify-between text-[10px] font-black text-slate-500 tracking-tighter">
                  <span>MÍN: 5 LITROS</span>
                  <span className="text-blue-400">AJUSTE MANUAL</span>
                  <span>MÁX: 500 LITROS</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center px-4">
                <h3 className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] font-headline">Lista de Materiales</h3>
              </div>
              {baseIngredients.map((ing) => (
                <div 
                  key={ing.id} 
                  onClick={() => toggleIngredient(ing.id)}
                  className={cn(
                    'group flex items-center justify-between p-5 rounded-[1.8rem] border transition-all cursor-pointer',
                    checkedIngredients.includes(ing.id) ? 'bg-slate-50 border-slate-200' : 'bg-white border-gray-100 shadow-sm hover:border-blue-300 hover:shadow-md'
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn('w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all', checkedIngredients.includes(ing.id) ? 'bg-green-500 border-green-500 text-white' : 'border-slate-200')}>
                      {checkedIngredients.includes(ing.id) && <Check className="w-3 h-3 stroke-[4]" />}
                    </div>
                    <div>
                      <p className={cn('text-sm font-black tracking-tight', checkedIngredients.includes(ing.id) ? 'text-slate-300 line-through' : 'text-slate-800')}>{ing.name}</p>
                      <p className="text-[9px] text-slate-400 uppercase font-black tracking-tighter opacity-70">{ing.cat}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={cn('text-xl font-black tracking-tighter', checkedIngredients.includes(ing.id) ? 'text-slate-200' : 'text-blue-700')}>{calculateQty(ing.baseQty)}</span>
                    <span className="text-[10px] font-black text-slate-400 ml-1 uppercase">{ing.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'process' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <div className="bg-blue-700 rounded-[2.5rem] p-8 text-white shadow-2xl flex items-center justify-between overflow-hidden relative">
              <div className="absolute inset-0 bg-blue-600/50 -rotate-12 translate-x-1/2 translate-y-1/2 rounded-full"></div>
              <div className="flex items-center gap-5 relative z-10">
                <div className="bg-white/20 p-5 rounded-3xl backdrop-blur-md border border-white/20 shadow-inner">
                  <Clock className={cn('w-8 h-8', isTimerRunning ? 'animate-pulse text-cyan-200' : 'text-white')} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-200 mb-1">Mezcla de Soda</p>
                  <p className="text-4xl font-mono font-black tabular-nums tracking-tighter">{formatTime(timer)}</p>
                </div>
              </div>
              <button 
                onClick={startSodaTimer}
                disabled={isTimerRunning}
                className={cn(
                  'px-8 py-5 rounded-[1.5rem] text-xs font-black uppercase tracking-widest transition-all relative z-10 shadow-2xl',
                  isTimerRunning ? 'bg-white/10 text-white/40 cursor-not-allowed shadow-none' : 'bg-white text-blue-700 hover:scale-105 active:scale-95'
                )}
              >
                {timer === 0 ? 'Reposo' : 'Activo'}
              </button>
            </div>

            <div className="space-y-4">
              {steps.map((step) => (
                <div 
                  key={step.id}
                  onClick={() => toggleStep(step.id)}
                  className={cn(
                    'flex gap-5 p-6 rounded-[2.2rem] border transition-all cursor-pointer',
                    completedSteps.includes(step.id) ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-gray-100 shadow-sm'
                  )}
                >
                  <div className={cn(
                    'w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 font-black text-xs transition-all',
                    completedSteps.includes(step.id) ? 'bg-emerald-500 text-white rotate-6' : 'bg-slate-100 text-slate-400 shadow-inner'
                  )}>
                    {completedSteps.includes(step.id) ? <CheckCircle2 className="w-8 h-8" /> : step.letter}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <h4 className={cn('text-sm font-black uppercase tracking-tight', completedSteps.includes(step.id) ? 'text-emerald-700 opacity-40 line-through' : 'text-slate-800')}>
                        {step.title}
                      </h4>
                      {!completedSteps.includes(step.id) && <ChevronRight className="w-4 h-4 text-slate-200" />}
                    </div>
                    <p className={cn('text-xs mt-1 leading-relaxed', completedSteps.includes(step.id) ? 'text-emerald-600 opacity-40' : 'text-slate-500 font-medium')}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'safety' && (
          <div className="space-y-6 animate-in zoom-in-95 duration-300">
            <div className="bg-red-50 p-10 rounded-[3rem] border border-red-100 relative overflow-hidden shadow-sm">
              <ShieldAlert className="absolute -right-10 -bottom-10 w-48 h-48 text-red-500/5 transform -rotate-12" />
              <h2 className="text-red-600 font-black text-3xl mb-10 relative z-10 flex items-center gap-4 font-headline">
                <AlertTriangle className="w-10 h-10" /> RIESGOS
              </h2>
              <div className="space-y-8 relative z-10">
                {[
                  "EQUIPO COMPLETO: Guantes de nitrilo y gafas.",
                  "ORDEN CRÍTICO: Soda siempre sobre el agua.",
                  "GASES TÓXICOS: No asomarse a la mezcla inicial.",
                  "ENTORNO: Lejos de alimentos, niños y mascotas."
                ].map((rule, i) => (
                  <div key={i} className="flex gap-6 items-center">
                    <div className="w-10 h-10 rounded-[1rem] bg-red-600 flex items-center justify-center text-white text-xs font-black shadow-xl shadow-red-200/50 flex-shrink-0">{i+1}</div>
                    <p className="text-red-900 font-black text-[11px] uppercase tracking-tight leading-tight">{rule}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl text-center">
              <div className="bg-blue-600/20 p-5 rounded-full inline-block mb-6">
                <Droplets className="w-12 h-12 text-blue-400" />
              </div>
              <h3 className="text-blue-400 font-black text-xs uppercase tracking-[0.4em] mb-4 font-headline">Saponificación</h3>
              <p className="text-slate-400 text-xs leading-relaxed font-bold px-4">
                El proceso químico completo tarda entre <span className="text-white underline decoration-blue-500 decoration-2">20 y 30 días</span>. No uses el jabón antes para evitar irritaciones severas en la piel.
              </p>
            </div>
          </div>
        )}

      </main>

      {(completedSteps.length > 0 || checkedIngredients.length > 0) && (
        <button 
          onClick={resetAll}
          className="fixed bottom-8 right-8 bg-slate-900 text-white w-16 h-16 rounded-full shadow-[0_15px_35px_rgba(0,0,0,0.3)] flex items-center justify-center hover:bg-slate-800 transition-all active:scale-90 border-[6px] border-white z-50 group"
          title="Reiniciar Todo"
        >
          <RotateCcw className="w-7 h-7 group-hover:rotate-[-45deg] transition-transform" />
          <span className="sr-only">Reiniciar Todo</span>
        </button>
      )}

      <footer className="p-10 text-center bg-gray-50 border-t border-gray-100 mt-auto">
        <p className="text-[10px] text-slate-300 font-black uppercase tracking-[0.6em]">Técnica de Letras • 2024</p>
      </footer>
    </div>
  );
}
