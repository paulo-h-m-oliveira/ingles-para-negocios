import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  MessageSquare, 
  CreditCard, 
  Hotel, 
  LifeBuoy, 
  CheckCircle2, 
  Award,
  Globe,
  Zap,
  Briefcase
} from 'lucide-react';
import { modules, extraSections } from './data/content';
import { VocabularyCard } from './components/VocabularyCard';
import { RoleplaySimulator } from './components/RoleplaySimulator';
import { WritingTemplate } from './components/WritingTemplate';
import { ProgressBar } from './components/ProgressBar';
import { cn } from './lib/utils';

function App() {
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [showReward, setShowReward] = useState(false);

  const toggleModule = (id: string) => {
    setCompletedModules(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const progress = (completedModules.length / modules.length) * 100;

  useEffect(() => {
    if (progress === 100 && completedModules.length > 0) {
      setShowReward(true);
      const timer = setTimeout(() => setShowReward(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [progress, completedModules.length]);

  const getModuleIcon = (id: string) => {
    switch (id) {
      case 'negotiation': return <Briefcase className="w-6 h-6" />;
      case 'payments': return <CreditCard className="w-6 h-6" />;
      case 'hospitality': return <Hotel className="w-6 h-6" />;
      case 'support': return <LifeBuoy className="w-6 h-6" />;
      default: return <BookOpen className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-navy-900 text-white selection:bg-accent/30">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-navy-900/80 backdrop-blur-md border-b border-navy-700">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-white flex items-center gap-2">
                <Globe className="text-accent w-8 h-8" />
                Inglês Prático para Negócios
              </h1>
              <p className="text-sm text-gray-400 font-medium">
                Comunicação simples e eficiente para o comércio e turismo
                <span className="ml-2 text-[10px] opacity-50 italic">[cite: 2, 4]</span>
              </p>
            </div>
            <div className="flex items-center gap-4 min-w-[150px]">
              <div className="flex-1">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-1">
                  <span>Seu Progresso</span>
                  <span className="text-accent">{Math.round(progress)}%</span>
                </div>
                <ProgressBar progress={progress} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-24 pb-32">
        {/* Intro */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex p-3 rounded-full bg-accent/10 text-accent mb-4">
            <Zap className="w-8 h-8" />
          </div>
          <h2 className="text-4xl font-black md:text-5xl">Domine o Inglês no Trabalho</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Aprenda frases essenciais para negociações, pagamentos e atendimento em hotelaria e restaurantes.
          </p>
        </motion.section>

        {/* Learning Modules */}
        {modules.map((module, idx) => (
          <motion.section 
            key={module.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            id={module.id}
            className="space-y-8 scroll-mt-24"
          >
            <div className="flex items-center justify-between border-b border-navy-700 pb-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-navy-800 text-accent">
                  {getModuleIcon(module.id)}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em]">Módulo {idx + 1}</span>
                  <h2 className="text-2xl md:text-3xl font-black">{module.category}</h2>
                </div>
              </div>
              <button
                onClick={() => toggleModule(module.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all",
                  completedModules.includes(module.id)
                    ? "bg-green-500/10 text-green-400 border border-green-500/50"
                    : "bg-navy-800 text-gray-400 hover:text-white border border-transparent"
                )}
              >
                {completedModules.includes(module.id) ? (
                  <><CheckCircle2 className="w-4 h-4" /> Concluído</>
                ) : (
                  "Marcar como lido"
                )}
              </button>
            </div>

            {/* Vocabulary Grid */}
            {module.vocabulary.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-accent" />
                  Vocabulário Essencial
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {module.vocabulary.map((item, i) => (
                    <VocabularyCard 
                      key={i} 
                      term={item.term} 
                      translation={item.translation} 
                      citations={item.citations}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Simulations */}
            {module.simulation && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-accent" />
                  Modo Roleplay: Vendas de Artesanato
                  <span className="text-[10px] opacity-40 font-normal">[cite: 33, 36-45]</span>
                </h3>
                <RoleplaySimulator dialogue={module.simulation} title="Seller vs Customer" />
              </div>
            )}

            {/* Payments Writing */}
            {module.writing && (
              <div className="grid md:grid-cols-2 gap-8 bg-navy-800/30 p-8 rounded-2xl border border-navy-700">
                <WritingTemplate title="Abertura de E-mail" templates={module.writing.opening} />
                <WritingTemplate title="Fechamento de E-mail" templates={module.writing.closing} />
              </div>
            )}

            {/* Hospitality & Restaurant */}
            {module.id === 'hospitality' && (
              <div className="space-y-12">
                <div className="space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2 text-gold">
                    <Hotel className="w-5 h-5" />
                    Simulação de Hotel
                  </h3>
                  <RoleplaySimulator dialogue={module.simulationHotel!} title="Front Desk Practice" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2 text-gold">
                    <MessageSquare className="w-5 h-5" />
                    Simulação de Restaurante
                  </h3>
                  <RoleplaySimulator dialogue={module.simulationRestaurant!} title="Table Order Practice" />
                </div>
              </div>
            )}

            {/* Support Terms */}
            {module.id === 'support' && (
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-sm font-black text-accent uppercase tracking-widest">Termos Técnicos</h4>
                  <div className="grid gap-2">
                    {module.technicalTerms?.map((term, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-navy-800 border border-navy-700">
                        <span className="font-bold">{term.term}</span>
                        <span className="text-sm text-gray-400">{term.translation}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-sm font-black text-accent uppercase tracking-widest">Frases de Suporte</h4>
                  <div className="grid gap-2">
                    {module.supportPhrases?.map((phrase, i) => (
                      <div key={i} className="flex flex-col p-3 rounded-lg bg-navy-800 border border-navy-700 border-l-4 border-l-accent">
                        <span className="font-medium text-white italic">"{phrase.term}"</span>
                        <span className="text-xs text-accent mt-1">{phrase.translation}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.section>
        ))}

        {/* Extra Sections */}
        <section className="pt-12 border-t border-navy-700 grid md:grid-cols-2 gap-12">
          {extraSections.map((section, idx) => (
            <div key={idx} className="space-y-6">
              <h2 className="text-2xl font-black flex items-center gap-2">
                {idx === 0 ? <Zap className="w-6 h-6 text-accent" /> : <Globe className="w-6 h-6 text-accent" />}
                {section.title}
              </h2>
              <p className="text-gray-400">{section.content}</p>
              <div className="grid gap-3">
                {section.items?.map((item, i) => (
                  <div key={i} className="p-4 rounded-xl bg-navy-800 border border-navy-700 flex justify-between">
                    <span className="font-bold text-accent">{item.term}</span>
                    <span className="text-gray-400 italic">{item.translation}</span>
                  </div>
                ))}
                {section.tips?.map((tip, i) => (
                  <div key={i} className="p-4 rounded-xl bg-navy-900 border-l-2 border-accent text-sm text-gray-300">
                    {tip}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Footer Note */}
        <footer className="text-center pt-24 border-t border-navy-800 space-y-4">
          <p className="text-sm text-gray-500">
            Inglês básico já melhora o atendimento <span className="opacity-50 italic">[cite: 92]</span>
          </p>
          <div className="flex justify-center gap-6 text-gray-600">
             <Globe className="w-5 h-5" />
             <Award className="w-5 h-5" />
             <Briefcase className="w-5 h-5" />
          </div>
        </footer>
      </main>

      {/* Motivational Feedback */}
      <AnimatePresence>
        {showReward && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed bottom-8 right-8 z-[100] bg-accent text-navy-900 p-6 rounded-2xl shadow-2xl flex items-center gap-4"
          >
            <div className="bg-navy-900/10 p-3 rounded-full">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-black text-lg">Incrível!</h4>
              <p className="text-sm font-medium opacity-80">Você concluiu todos os módulos de hoje.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
