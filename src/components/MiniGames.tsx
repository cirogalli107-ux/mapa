import { useState } from 'react';
import { Brain, CheckCircle2, RotateCcw, ArrowRight, Trophy } from 'lucide-react';

type RawQuestion = { question: string; correct: string; distractors: [string, string] };
type GameQuestion = { question: string; options: string[]; answer: number };

const QUESTION_BANK: RawQuestion[] = [
  { question: '¿Qué diferencia principal hay entre meteorización y erosión?', correct: 'La meteorización descompone la roca in situ; la erosión la transporta', distractors: ['La meteorización transporta y la erosión descompone', 'Ambas son sinónimos geológicos'] },
  { question: '¿Qué indica el principio de superposición en estratigrafía?', correct: 'La capa inferior es más antigua que la superior, si no hay alteraciones', distractors: ['La capa superior siempre es la más antigua', 'Las capas se ordenan por composición química, no por edad'] },
  { question: '¿Qué tipo de falla implica un desplazamiento predominantemente horizontal?', correct: 'Falla de rumbo o lateral', distractors: ['Falla normal o directa', 'Falla inversa o de cabalgamiento'] },
  { question: '¿Qué relación existe entre el grado metamórfico y la temperatura?', correct: 'A mayor temperatura, mayor recristalización y generalmente mayor grado', distractors: ['A mayor temperatura, menor grado metamórfico', 'El grado metamórfico depende solo de la presión, no de la temperatura'] },
  { question: '¿Qué caracteriza a una discordancia angular?', correct: 'Contacto entre estratos con distinta inclinación, indicando deformación y erosión previa', distractors: ['Contacto plano entre estratos paralelos sin interrupción', 'Contacto entre rocas ígneas y sedimentarias sin deformación'] },
  { question: '¿Qué proceso forma una roca sedimentaria química?', correct: 'Precipitación de minerales disueltos en agua', distractors: ['Acumulación de fragmentos transportados por ríos', 'Enfriamiento lento de magma en profundidad'] },
  { question: '¿Qué distingue a una roca plutónica de una volcánica?', correct: 'La plutónica se enfría lentamente en profundidad con cristales visibles; la volcánica se enfría rápido en superficie', distractors: ['La plutónica se forma en superficie y la volcánica en profundidad', 'Ambas se forman en superficie pero con distinta composición'] },
  { question: '¿Qué significa que un mineral tenga dureza 7 en la escala de Mohs?', correct: 'Raya el vidrio pero no es rayado por el acero', distractors: ['Es más blando que el cuarzo pero más duro que el yeso', 'Es el mineral más blando de la escala'] },
  { question: '¿Qué evidencia sugiere que una zona tuvo actividad volcánica reciente?', correct: 'Presencia de rocas volcánicas poco alteradas y formas de relieve juveniles', distractors: ['Presencia de fósiles marinos en estratos plegados', 'Abundancia de rocas metamórficas de alto grado'] },
  { question: '¿Qué información aporta un fósil guía?', correct: 'Permite correlacionar estratos y datar rocas por su distribución temporal acotada', distractors: ['Indica la composición química exacta de la roca que lo contiene', 'Solo permite conocer el tamaño del organismo'] },
  { question: '¿Qué diferencia hay entre porosidad y permeabilidad?', correct: 'La porosidad es el volumen de huecos; la permeabilidad es la capacidad de transmitir fluidos', distractors: ['La porosidad mide la velocidad del agua; la permeabilidad mide los huecos', 'Ambos términos describen lo mismo en hidrogeología'] },
  { question: '¿Qué produce el metamorfismo de contacto?', correct: 'El calor de una intrusión magmática sobre las rocas encajantes', distractors: ['La presión dirigida durante una orogenia', 'El flujo de fluidos hidrotermales a baja temperatura'] },
  { question: '¿Qué relación existe entre el ciclo del carbono y las rocas sedimentarias?', correct: 'Las rocas sedimentarias almacenan carbono en forma de carbonatos y materia orgánica', distractors: ['Las rocas sedimentarias no participan en el ciclo del carbono', 'Solo las rocas ígneas participan en el ciclo del carbono'] },
  { question: '¿Qué indica la presencia de ripple marks en una roca sedimentaria?', correct: 'Corriente u oscilación en el medio de depositación', distractors: ['Deformación tectónica posterior al depósito', 'Actividad biológica de organismos excavadores'] },
  { question: '¿Qué mecanismo genera el magnetismo residual en las rocas volcánicas?', correct: 'La alineación de minerales ferromagnesianos al enfriarse bajo el campo magnético terrestre', distractors: ['La presión ejercida durante el metamorfismo', 'La oxidación superficial de minerales de hierro'] },
  { question: '¿Qué diferencia hay entre un acuífero confinado y uno libre?', correct: 'El confinado está entre capas impermeables y puede estar a presión; el libre tiene la superficie freática en contacto con la atmósfera', distractors: ['El libre está entre capas impermeables y el confinado no', 'Ambos tienen las mismas características hidráulicas'] },
  { question: '¿Qué criterio se usa para clasificar las rocas sedimentarias detríticas?', correct: 'El tamaño de los granos o clastos', distractors: ['El contenido de fósiles', 'El color de la roca en afloramiento'] },
  { question: '¿Qué evidencia geométrica permite reconocer un pliegue en un afloramiento?', correct: 'La variación de la orientación de las capas en distintas direcciones', distractors: ['La presencia uniforme de capas horizontales sin variación', 'La ausencia total de estratificación'] },
  { question: '¿Qué relación existe entre la velocidad de enfriamiento y el tamaño de los cristales?', correct: 'Un enfriamiento lento produce cristales grandes; uno rápido produce cristales pequeños o textura vítrea', distractors: ['Un enfriamiento rápido produce cristales más grandes', 'La velocidad de enfriamiento no afecta el tamaño de los cristales'] },
  { question: '¿Qué proceso geológico está asociado a la formación de un delta?', correct: 'La acumulación de sedimentos donde un río pierde energía al entrar a un cuerpo de agua', distractors: ['La erosión costera por oleaje directo', 'El metamorfismo de rocas costeras por presión litostática'] },
  { question: '¿Qué significa la fecha de una roca obtenida por métodos radiométricos?', correct: 'El tiempo transcurrido desde que el mineral cerró su sistema de isótopos', distractors: ['La edad del planeta completo', 'La fecha en que la roca afloró en la superficie'] },
  { question: '¿Qué diferencia hay entre magma y lava?', correct: 'El magma está dentro de la Tierra; la lava es el material que sale en superficie', distractors: ['El magma es más frío que la lava', 'La lava es magma que se ha solidificado'] },
  { question: '¿Qué factor influye principalmente en la velocidad de meteorización de una roca?', correct: 'El clima, la composición y la fracturación de la roca', distractors: ['Solo el color de la roca', 'Únicamente la profundidad a la que se encuentra'] },
  { question: '¿Qué relación existe entre la densidad de un mineral y su composición?', correct: 'Minerales con elementos pesados como hierro o plomo suelen tener mayor densidad', distractors: ['La densidad no guarda relación con la composición química', 'Los minerales transparentes siempre son más densos'] },
  { question: '¿Qué tipo de margen de placa genera principalmente volcanismo explosivo?', correct: 'Margen convergente con subducción de placa oceánica', distractors: ['Margen divergente de dorsal oceánica', 'Margen pasivo intracontinental'] },
  { question: '¿Qué condición favorece la preservación de un organismo como fósil?', correct: 'Enterramiento rápido en sedimentos finos y condiciones de bajo oxígeno', distractors: ['Exposición prolongada a la intemperie antes del enterramiento', 'Ambientes oxidantes con alta actividad biológica'] },
  { question: '¿Qué diferencia hay entre una falla normal y una inversa?', correct: 'La normal implica extensión (bloque superior baja); la inversa implica compresión (bloque superior sube)', distractors: ['La normal implica compresión y la inversa extensión', 'Ambas implican el mismo tipo de esfuerzo'] },
  { question: '¿Qué representa el Moho en la estructura terrestre?', correct: 'El límite entre la corteza y el manto', distractors: ['El límite entre el manto y el núcleo', 'El límite entre la litosfera y la astenosfera'] },
  { question: '¿Qué información aporta la paleocorriente en un análisis sedimentológico?', correct: 'La dirección del flujo que depositó los sedimentos, inferida desde estructuras como ripple marks', distractors: ['La composición química de los minerales', 'La edad radiométrica de la roca'] },
  { question: '¿Qué proceso puede transformar una caliza en mármol?', correct: 'Metamorfismo por aumento de temperatura y presión', distractors: ['Fusión completa del material y nuevo enfriamiento', 'Erosión y transporte de los fragmentos'] },
];

function shuffle<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5);
}

function buildGame(rawQuestions: RawQuestion[], count: number): GameQuestion[] {
  const selected = shuffle(rawQuestions).slice(0, count);
  let lastPosition = -1;
  return selected.map((rq) => {
    const available = [0, 1, 2].filter((p) => p !== lastPosition);
    const correctPos = available[Math.floor(Math.random() * available.length)];
    const distractors = shuffle(rq.distractors);
    const options: string[] = [];
    let di = 0;
    for (let i = 0; i < 3; i++) {
      if (i === correctPos) {
        options.push(rq.correct);
      } else {
        options.push(distractors[di++]);
      }
    }
    lastPosition = correctPos;
    return { question: rq.question, options, answer: correctPos };
  });
}

export default function MiniGames() {
  const [questions, setQuestions] = useState<GameQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const startGame = () => {
    setQuestions(buildGame(QUESTION_BANK, 10));
    setCurrent(0);
    setCorrect(0);
    setSelected(null);
    setFinished(false);
  };

  const answer = (option: number) => {
    if (selected !== null) return;
    setSelected(option);
    const isCorrect = option === questions[current].answer;
    const nextCorrect = correct + (isCorrect ? 1 : 0);
    if (current === questions.length - 1) {
      setCorrect(nextCorrect);
      setTimeout(() => setFinished(true), 500);
      return;
    }
    setCorrect(nextCorrect);
    setTimeout(() => {
      setCurrent((value) => value + 1);
      setSelected(null);
    }, 500);
  };

  const message = correct <= 3 ? 'Faltó un poco de estudio...' : correct <= 6 ? '4 es nota, lo demás es lujo' : correct <= 9 ? 'Estás para rendir un final' : '¿Sos ayudante del Tano?';
  const question = questions[current];

  return (
    <section id="minijuegos" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 topo-bg opacity-15" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-600/5 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/20 text-emerald-300 text-xs font-medium tracking-wider uppercase mb-6">
            <Brain className="w-3.5 h-3.5" /> Minijuegos
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Poné a prueba tu <span className="gradient-emerald-text italic">mirada geológica</span>
          </h2>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Diez preguntas teóricas seleccionadas al azar de un banco de treinta. Tres opciones por pregunta, una sola respuesta correcta.
          </p>
        </div>

        <div className="relative rounded-3xl border border-emerald-500/20 bg-carbon-400/60 p-8 md:p-12 box-glow overflow-hidden">
          <div className="absolute inset-0 topo-bg opacity-15" />
          <div className="relative z-10">
            {questions.length === 0 && !finished && (
              <div className="text-center py-8">
                <div className="w-20 h-20 mx-auto rounded-2xl gradient-emerald flex items-center justify-center mb-6 box-glow-strong">
                  <Brain className="w-10 h-10 text-carbon-900" />
                </div>
                <h3 className="font-serif text-2xl text-white mb-3">Desafío geológico</h3>
                <p className="text-gray-400 max-w-md mx-auto mb-8">Cada partida mezcla diez preguntas distintas para que puedas volver a jugar y aprender algo nuevo.</p>
                <button onClick={startGame} className="group px-8 py-4 rounded-full gradient-emerald text-carbon-900 font-bold transition-all hover:scale-105 box-glow-strong inline-flex items-center gap-2">
                  Comenzar partida <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            )}

            {question && !finished && (
              <div className="animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm text-gray-500 font-mono">Pregunta {current + 1} / 10</span>
                  <span className="text-sm text-emerald-300 font-mono">Aciertos: {correct}</span>
                </div>
                <div className="h-1.5 rounded-full bg-carbon-100 mb-8 overflow-hidden">
                  <div className="h-full rounded-full gradient-emerald transition-all duration-300" style={{ width: `${((current + 1) / 10) * 100}%` }} />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-white mb-8 text-center leading-relaxed">{question.question}</h3>
                <div className="space-y-3">
                  {question.options.map((option, index) => {
                    const isCorrect = index === question.answer;
                    const isSelected = index === selected;
                    const stateClass = selected === null
                      ? 'border-emerald-500/15 bg-carbon-500/50 hover:border-emerald-500/50 hover:bg-emerald-500/5'
                      : isCorrect
                        ? 'border-emerald-400/70 bg-emerald-500/15'
                        : isSelected
                          ? 'border-red-400/60 bg-red-500/10'
                          : 'border-emerald-500/10 bg-carbon-500/40 opacity-60';
                    return (
                      <button
                        key={option}
                        onClick={() => answer(index)}
                        className={`group w-full text-left p-4 md:p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 ${stateClass}`}
                      >
                        <span className="text-sm md:text-base text-gray-200">{option}</span>
                        {selected !== null && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {finished && (
              <div className="text-center py-4 animate-fade-in-up">
                <div className="w-20 h-20 mx-auto rounded-full gradient-emerald flex items-center justify-center mb-6 box-glow-strong">
                  <Trophy className="w-10 h-10 text-carbon-900" />
                </div>
                <p className="text-sm uppercase tracking-widest text-emerald-300">Resultado final</p>
                <div className="font-serif text-6xl text-white mt-2">
                  {correct}<span className="text-2xl text-gray-500"> / 10</span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-emerald-300 mt-4">{message}</h3>
                <p className="mt-4 text-gray-400">Volvé a jugar para enfrentarte a una combinación nueva de preguntas.</p>
                <button onClick={startGame} className="mt-8 px-8 py-4 rounded-full glass border border-emerald-500/20 text-gray-200 font-medium transition-all hover:border-emerald-500/40 hover:text-emerald-200 inline-flex items-center gap-2">
                  <RotateCcw className="w-4 h-4" /> Jugar de nuevo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
