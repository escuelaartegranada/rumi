export type ExerciseType =
  | 'GRAFICOS'
  | 'PESOS'
  | 'DESCOMPOSICION'
  | 'SUMAS_BLOQUES'
  | 'SUMAS_TORRE'
  | 'CALCULO_10'
  | 'PROBLEMAS_2_PASOS'
  | 'REPASO';

export interface BaseExercise {
  id: string;
  type: ExerciseType;
  instruction: string;
}

export interface BarChartExercise extends BaseExercise {
  type: 'GRAFICOS';
  data: { label: string; count: number; emoji: string }[];
  questionType: 'max' | 'min' | 'specific' | 'compare_more' | 'equal' | 'yes_no_all' | 'yes_no_miss';
  targetAnimal?: string;
  compareAnimal1?: string;
  compareAnimal2?: string;
  correctAnswer: number | string | boolean;
}

export interface WeightsExercise extends BaseExercise {
  type: 'PESOS';
  animals: { id: string; emoji: string; weight: number; count?: number }[];
  questionType: 'order_heavy_to_light' | 'order_light_to_heavy' | 'identify_heaviest' | 'identify_lightest' | 'equivalence';
  correctAnswer: string[] | string | number; // array of IDs, single ID, or a number for equivalence
}

export interface DecompExercise extends BaseExercise {
  type: 'DESCOMPOSICION';
  number: number;
  correctTens: number;
  correctUnits: number;
  variant: 'standard' | 'inside_outside';
  insideCount?: number;
  outsideCount?: number;
}

export interface BlockAdditionExercise extends BaseExercise {
  type: 'SUMAS_BLOQUES';
  num1: number;
  num2: number;
  variant: 'blocks' | 'legs';
  animalsWithLegs?: { emoji: string; count: number; legs: 2 | 4 }[];
}

export interface TowerAdditionExercise extends BaseExercise {
  type: 'SUMAS_TORRE';
  num1: number;
  num2: number;
}

export interface Make10Exercise extends BaseExercise {
  type: 'CALCULO_10';
  num1: number; // e.g., 37
  num2: number; // e.g., 5
  step1_split: number; // e.g., 3 (to make 40 with 37)
  step1_rem: number;   // e.g., 2
}

export interface TwoStepProblemExercise extends BaseExercise {
  type: 'PROBLEMAS_2_PASOS';
  start: number;
  change1: number;
  change2: number;
  operation1: 'add' | 'sub' | 'mul';
  operation2: 'add' | 'sub';
  entity: string;
  emoji: string;
  variant: 'standard' | 'cakes';
}

export type Exercise = 
  | BarChartExercise 
  | WeightsExercise 
  | DecompExercise 
  | BlockAdditionExercise 
  | TowerAdditionExercise 
  | Make10Exercise 
  | TwoStepProblemExercise;

// --- Generators ---

const ANIMALS = [
  { id: 'vaca', name: 'vaca', emoji: '🐮', realWeight: 5 },
  { id: 'caballo', name: 'caballo', emoji: '🐴', realWeight: 4 },
  { id: 'cerdo', name: 'cerdo', emoji: '🐷', realWeight: 3 },
  { id: 'oveja', name: 'oveja', emoji: '🐑', realWeight: 2 },
  { id: 'gallina', name: 'gallina', emoji: '🐔', realWeight: 1 },
  { id: 'conejo', name: 'conejo', emoji: '🐰', realWeight: 0.5 },
  { id: 'pollito', name: 'pollito', emoji: '🐥', realWeight: 0.1 },
];

const ITEMS = [
  { id: 'magdalena', name: 'magdalenas', emoji: '🧁' },
  { id: 'galleta', name: 'galletas', emoji: '🍪' },
  { id: 'pastel', name: 'pasteles', emoji: '🎂' },
];

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export function generateBarChartExercises(count: number = 100): BarChartExercise[] {
  let lastQType = '';
  return Array.from({ length: count }).map((_, i) => {
    const qTypes: BarChartExercise['questionType'][] = ['max', 'min', 'specific', 'equal'];
    const availableQTypes = qTypes.filter(t => t !== lastQType);
    const qType = availableQTypes[randomInt(0, availableQTypes.length - 1)];
    lastQType = qType;

    const selectedAnimals = shuffle(ANIMALS).slice(0, 4);
    
    // Create random unique counts by default to guarantee clear max/min
    let counts = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 4);

    if (qType === 'equal') {
      counts[1] = counts[0]; // Force exactly two to be equal, others different
    }

    let data = selectedAnimals.map((a, idx) => ({
      label: a.name,
      emoji: a.emoji,
      count: counts[idx]
    }));
    
    let instruction = '';
    let correctAnswer: string | number | boolean = '';
    let compareAnimal1 = undefined; // Kept for backwards compatibility of model if needed
    let compareAnimal2 = undefined;
    
    if (qType === 'max') {
      const phrases = ["¿De qué animal hay más cantidad?", "¿Qué animal es el más numeroso?", "¿Cuál es el animal con más cantidad?"];
      instruction = phrases[randomInt(0, phrases.length - 1)];
      const max = Math.max(...data.map(d => d.count));
      correctAnswer = data.find(d => d.count === max)!.label;
    } else if (qType === 'min') {
      const phrases = ["¿De qué animal hay menos cantidad?", "¿Qué animal es el menos numeroso?", "¿Cuál es el animal con menos cantidad?"];
      instruction = phrases[randomInt(0, phrases.length - 1)];
      const min = Math.min(...data.map(d => d.count));
      correctAnswer = data.find(d => d.count === min)!.label;
    } else if (qType === 'specific') {
      const target = data[randomInt(0, data.length - 1)];
      const phrases = [`¿Cuántos/as ${target.label}s salieron en la foto?`, `¿Cuántos/as ${target.label}s hay en total?`, `Busca y cuenta los/las ${target.label}s.`];
      instruction = phrases[randomInt(0, phrases.length - 1)];
      correctAnswer = target.count;
    } else if (qType === 'equal') {
      const equals = data.filter(d => d.count === counts[0]);
      const phrases = [`¿Qué animal tiene la MISMA cantidad que ${equals[0].label}?`, `¿Quién empata en cantidad con ${equals[0].label}?`, `Hay tantos ${equals[0].label} como...`];
      instruction = phrases[randomInt(0, phrases.length - 1)];
      correctAnswer = equals[1].label;
    }

    return {
      id: `bar_${i}`,
      type: 'GRAFICOS',
      instruction,
      data,
      questionType: qType as BarChartExercise['questionType'],
      correctAnswer,
      compareAnimal1,
      compareAnimal2
    };
  });
}

export function generateWeightsExercises(count: number = 100): WeightsExercise[] {
  let lastQType = '';
  return Array.from({ length: count }).map((_, i) => {
    const qTypes: WeightsExercise['questionType'][] = ['order_heavy_to_light', 'identify_heaviest', 'order_light_to_heavy', 'identify_lightest'];
    const availableQTypes = qTypes.filter(t => t !== lastQType);
    const qType = availableQTypes[randomInt(0, availableQTypes.length - 1)] as WeightsExercise['questionType'];
    lastQType = qType;

    let instruction = '';
    let correctAnswer: string[] | string | number = '';
    let animals: WeightsExercise['animals'] = [];

    const selectedAnimals = shuffle(ANIMALS).slice(0, 3);
    animals = selectedAnimals.map(a => ({
      id: a.id,
      emoji: a.emoji,
      weight: a.realWeight
    }));

    if (qType === 'order_heavy_to_light') {
      const phrases = ["Ordena del más pesado al menos pesado.", "Pon primero el que pesa más, y la final el más ligero.", "Coloca los animales de mayor a menor peso."];
      instruction = phrases[randomInt(0, phrases.length - 1)];
      correctAnswer = [...animals].sort((a, b) => b.weight - a.weight).map(a => a.id);
    } else if (qType === 'order_light_to_heavy') {
      const phrases = ["Ordena del más ligero al más pesado.", "Pon primero el que pesa menos, y al final el más pesado.", "Coloca los animales de menor a mayor peso."];
      instruction = phrases[randomInt(0, phrases.length - 1)];
      correctAnswer = [...animals].sort((a, b) => a.weight - b.weight).map(a => a.id);
    } else if (qType === 'identify_lightest') {
      const phrases = ["¿Cuál pesa menos en la balanza?", "¿Qué animal es el más ligero?", "Toca el animal que pesa menos."];
      instruction = phrases[randomInt(0, phrases.length - 1)];
      correctAnswer = [[...animals].sort((a, b) => a.weight - b.weight)[0].id];
    } else {
      const phrases = ["¿Cuál pesa más en la balanza?", "¿Qué animal es el más pesado?", "Toca el animal que pesa más."];
      instruction = phrases[randomInt(0, phrases.length - 1)];
      correctAnswer = [[...animals].sort((a, b) => b.weight - a.weight)[0].id];
    }

    return {
      id: `weight_${i}`,
      type: 'PESOS',
      instruction,
      animals,
      questionType: qType,
      correctAnswer
    };
  });
}

export function generateDecompExercises(count: number = 100): DecompExercise[] {
  let lastVariant = '';
  return Array.from({ length: count }).map((_, i) => {
    const tens = randomInt(1, 9);
    const units = randomInt(1, 9);
    const num = tens * 10 + units;
    
    const variants = ['standard', 'inside_outside'];
    const available = variants.filter(v => v !== lastVariant);
    const variant = available[randomInt(0, available.length - 1)];
    lastVariant = variant;

    if (variant === 'inside_outside') {
      // inside_outside variant
      // En el corral hay 42 gallinas. Dentro hay 30. Cuántas fuera?
      const insideTens = randomInt(1, tens);
      const insideUnits = randomInt(0, units);
      const insideCount = insideTens * 10 + insideUnits;
      const outsideCount = num - insideCount;
      
      const animals = ["gallinas", "ovejas", "cerditos", "caballos"];
      const animal = animals[randomInt(0, animals.length - 1)];
      const phrases = [
        `En la granja hay ${num} ${animal}. Dentro del corral hay ${insideCount}. ¿Cuántas hay fuera?`,
        `Si en total tenemos ${num} ${animal} y vemos ${insideCount} comiendo dentro del establo. ¿Cuántas están correteando fuera?`
      ];

      return {
        id: `dec_${i}`,
        type: 'DESCOMPOSICION',
        instruction: phrases[randomInt(0, phrases.length - 1)],
        number: num,
        correctTens: Math.floor(outsideCount / 10),
        correctUnits: outsideCount % 10,
        variant: 'inside_outside',
        insideCount,
        outsideCount
      };
    }

    const phrases = [`¿Cuántas decenas y unidades tiene el número ${num}?`, `Descompon el número ${num} en decenas y unidades.`, `¿Cómo se forma el número ${num} con bloques?`];
    return {
      id: `dec_${i}`,
      type: 'DESCOMPOSICION',
      instruction: phrases[randomInt(0, phrases.length - 1)],
      number: num,
      correctTens: tens,
      correctUnits: units,
      variant: 'standard'
    };
  });
}

export function generateBlockAdditionExercises(count: number = 100): BlockAdditionExercise[] {
  let lastVariant = '';
  return Array.from({ length: count }).map((_, i) => {
    const variants = ['blocks', 'legs'];
    const available = variants.filter(v => v !== lastVariant);
    const variant = available[randomInt(0, available.length - 1)];
    lastVariant = variant;

    if (variant === 'legs') {
      // legs variant
      const a1 = { emoji: '🦃', count: randomInt(3, 9), legs: 2 as const };
      const a2 = { emoji: '🐴', count: randomInt(2, 6), legs: 4 as const };
      const num1 = a1.count;
      const num2 = a2.count;
      const phrases = [
        `En el prado hay pavos y caballos. ¿Cuántos animales hay en total?`,
        `Cuenta cuántos animales hay juntando los de 2 patas y los de 4 patas.`
      ];
      return {
         id: `blkadd_${i}`,
         type: 'SUMAS_BLOQUES',
         instruction: phrases[randomInt(0, phrases.length - 1)],
         num1,
         num2,
         variant: 'legs',
         animalsWithLegs: [a1, a2]
      }
    }

    const tens1 = randomInt(1, 4);
    const units1 = randomInt(1, 9);
    const num1 = tens1 * 10 + units1;
    
    const tens2 = randomInt(1, 4);
    const units2 = randomInt(1, 9);
    const num2 = tens2 * 10 + units2;

    const phrases = [`Suma con bloques: ${num1} + ${num2}`, `¿Cuánto es ${num1} más ${num2}? Ayúdate con los bloques.`, `Junta los bloques para sumar ${num1} + ${num2}`];

    return {
      id: `blkadd_${i}`,
      type: 'SUMAS_BLOQUES',
      instruction: phrases[randomInt(0, phrases.length - 1)],
      num1,
      num2,
      variant: 'blocks'
    };
  });
}

export function generateTowerAdditionExercises(count: number = 100): TowerAdditionExercise[] {
  return Array.from({ length: count }).map((_, i) => {
    // Additions with regrouping
    const units1 = randomInt(5, 9);
    const units2 = randomInt(9 - units1 + 1, 9); // Ensure sum > 9
    const tens1 = randomInt(1, 4);
    const tens2 = randomInt(1, 3);
    
    const num1 = tens1 * 10 + units1;
    const num2 = tens2 * 10 + units2;

    const phrases = [`Suma en torre: ${num1} + ${num2}`, `Coloca los números y suma: ${num1} + ${num2}`, `Resuelve esta suma con llevadas: ${num1} + ${num2}`];

    return {
      id: `twradd_${i}`,
      type: 'SUMAS_TORRE',
      instruction: phrases[randomInt(0, phrases.length - 1)],
      num1,
      num2
    };
  });
}

export function generateMake10Exercises(count: number = 100): Make10Exercise[] {
  return Array.from({ length: count }).map((_, i) => {
    const isSmallFirst = Math.random() > 0.5;

    const base = randomInt(1, 8) * 10;
    const unit1 = randomInt(6, 9);
    const bigNum = base + unit1;
    const toNext10 = 10 - unit1;
    const smallNum = randomInt(toNext10 + 1, 9);
    
    const strExp = isSmallFirst ? `${smallNum} + ${bigNum}` : `${bigNum} + ${smallNum}`;
    const phrases = [`Calcula mentalmente buscando el 10: ${strExp}`, `Llega a la siguiente decena para sumar: ${strExp}`, `Busca el 10 amigo para resolver: ${strExp}`];

    // We split the smallNum into (toNext10) and (smallNum - toNext10)
    return {
      id: `mk10_${i}`,
      type: 'CALCULO_10',
      instruction: phrases[randomInt(0, phrases.length - 1)],
      num1: isSmallFirst ? smallNum : bigNum,
      num2: isSmallFirst ? bigNum : smallNum,
      step1_split: toNext10, // how much needed by bigNum to reach next 10
      step1_rem: smallNum - toNext10 // leftover from smallNum
    };
  });
}

export function generateTwoStepExercises(count: number = 100): TwoStepProblemExercise[] {
  let lastVariant = '';
  return Array.from({ length: count }).map((_, i) => {
    
    const variants = ['cakes', 'standard'];
    const available = variants.filter(v => v !== lastVariant);
    const variant = available[randomInt(0, available.length - 1)];
    lastVariant = variant;

    if (variant === 'cakes') {
       // Cookies variant (add then sub)
       const baked = randomInt(11, 15);
       const brought = randomInt(10, 14); // addition no carry
       const totalBaked = baked + brought;
       
       // Ensure no borrow during subtraction
       const totalUnits = totalBaked % 10;
       const eatenUnits = randomInt(0, totalUnits); // eaten units <= total units -> no borrow
       const eaten = 10 + eatenUnits; 

       return {
         id: `2step_${i}`,
         type: 'PROBLEMAS_2_PASOS',
         instruction: `He hecho ${baked} galletas y papá trajo ${brought} más. Luego nos comimos ${eaten} galletas. ¿Cuántas galletas quedan?`,
         entity: 'galletas',
         emoji: '🍪',
         start: baked,
         change1: brought,
         change2: eaten,
         operation1: 'add',
         operation2: 'sub',
         variant: 'cakes' // Keeping variant ID to avoid breaking UI conditionals initially
       };
    }

    const item = ITEMS[randomInt(0, ITEMS.length - 1)];
    
    // Ensure no borrow during subtraction step: start - change1
    const startTens = randomInt(4, 6);
    const startUnits = randomInt(5, 9);
    const start = startTens * 10 + startUnits;

    const change1Tens = randomInt(2, 3);
    const change1Units = randomInt(0, startUnits); // change1 units <= start units -> no borrow
    const change1 = change1Tens * 10 + change1Units;

    const change2 = randomInt(10, 20);
    
    return {
      id: `2step_${i}`,
      type: 'PROBLEMAS_2_PASOS',
      instruction: `Ayer Juan tenía ${start} ${item.name}. Vendió ${change1}, y luego horneó ${change2} más. ¿Cuántas tiene ahora?`,
      entity: item.name,
      emoji: item.emoji,
      start,
      change1,
      change2,
      operation1: 'sub',
      operation2: 'add',
      variant: 'standard'
    };
  });
}

export function getRepasoExercises(count: number = 100): Exercise[] {
  const allGen = [
    generateBarChartExercises(20),
    generateWeightsExercises(20),
    generateDecompExercises(20),
    generateBlockAdditionExercises(20),
    generateTowerAdditionExercises(20),
    generateMake10Exercises(20),
    generateTwoStepExercises(20)
  ];
  
  // Custom shuffle ensuring no consecutive exercises of the same exact 'type'
  const pool = allGen.flat();
  const result: Exercise[] = [];
  let available = [...pool];
  
  while (result.length < count && available.length > 0) {
    const lastType = result.length > 0 ? result[result.length - 1].type : null;
    const validCandidates = available.filter(ex => ex.type !== lastType);
    
    if (validCandidates.length === 0) {
      // If we only have the same type left, just pick one (fallback)
      const choice = available[randomInt(0, available.length - 1)];
      result.push(choice);
      available = available.filter(ex => ex !== choice);
    } else {
      const choice = validCandidates[randomInt(0, validCandidates.length - 1)];
      result.push(choice);
      available = available.filter(ex => ex !== choice);
    }
  }
  
  return result;
}
