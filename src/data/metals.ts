export interface Electrode {
  type: 'metal' | 'gas' | 'nonmetal';
  symbol: string;
  name: string;
  color: string;
  ionColor: string;
  ionSymbol: string;
  ionCharge: number; // charge of the ion (e.g. +2, -1)
  ionCoefficient: number; // coefficient of ion in balanced half-reaction
  standardPotential: number; // V (reduction potential)
  n: number; // electrons in half-reaction
  oxidationReaction: string;
  reductionReaction: string;
}

// All potentials are STANDARD REDUCTION POTENTIALS (E°red) at 25°C, 1M, 1 atm.
export const ELECTRODES: Record<string, Electrode> = {
  fluorine: {
    type: 'gas', symbol: 'F₂', name: 'Flúor',
    color: '#fbbf24', ionColor: '#86efac', ionSymbol: 'F⁻', ionCharge: -1, ionCoefficient: 2,
    standardPotential: 2.87, n: 2,
    oxidationReaction: '2F⁻(aq) → F₂(g) + 2e⁻',
    reductionReaction: 'F₂(g) + 2e⁻ → 2F⁻(aq)',
  },
  oxygen: {
    type: 'gas', symbol: 'O₂', name: 'Oxígeno',
    color: '#ef4444', ionColor: '#f87171', ionSymbol: 'H⁺', ionCharge: 1, ionCoefficient: 4,
    standardPotential: 1.23, n: 4,
    oxidationReaction: '2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻',
    reductionReaction: 'O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)',
  },
  chlorine: {
    type: 'gas', symbol: 'Cl₂', name: 'Cloro',
    color: '#22c55e', ionColor: '#86efac', ionSymbol: 'Cl⁻', ionCharge: -1, ionCoefficient: 2,
    standardPotential: 1.36, n: 2,
    oxidationReaction: '2Cl⁻(aq) → Cl₂(g) + 2e⁻',
    reductionReaction: 'Cl₂(g) + 2e⁻ → 2Cl⁻(aq)',
  },
  bromine: {
    type: 'nonmetal', symbol: 'Br₂', name: 'Bromo',
    color: '#b45309', ionColor: '#fcd34d', ionSymbol: 'Br⁻', ionCharge: -1, ionCoefficient: 2,
    standardPotential: 1.07, n: 2,
    oxidationReaction: '2Br⁻(aq) → Br₂(l) + 2e⁻',
    reductionReaction: 'Br₂(l) + 2e⁻ → 2Br⁻(aq)',
  },
  iodine: {
    type: 'nonmetal', symbol: 'I₂', name: 'Yodo',
    color: '#7c3aed', ionColor: '#c4b5fd', ionSymbol: 'I⁻', ionCharge: -1, ionCoefficient: 2,
    standardPotential: 0.54, n: 2,
    oxidationReaction: '2I⁻(aq) → I₂(s) + 2e⁻',
    reductionReaction: 'I₂(s) + 2e⁻ → 2I⁻(aq)',
  },
  sulfur: {
    type: 'nonmetal', symbol: 'S', name: 'Azufre',
    color: '#eab308', ionColor: '#fde047', ionSymbol: 'S²⁻', ionCharge: -2, ionCoefficient: 1,
    standardPotential: -0.14, n: 2,
    oxidationReaction: 'S²⁻(aq) → S(s) + 2e⁻',
    reductionReaction: 'S(s) + 2e⁻ → S²⁻(aq)',
  },
  nitrogen: {
    type: 'gas', symbol: 'NO₃⁻', name: 'Nitrógeno',
    color: '#3b82f6', ionColor: '#93c5fd', ionSymbol: 'NO', ionCharge: 0, ionCoefficient: 1,
    standardPotential: 0.96, n: 3,
    oxidationReaction: 'NO(g) + 2H₂O(l) → NO₃⁻(aq) + 4H⁺(aq) + 3e⁻',
    reductionReaction: 'NO₃⁻(aq) + 4H⁺(aq) + 3e⁻ → NO(g) + 2H₂O(l)',
  },
  gold: {
    type: 'metal', symbol: 'Au', name: 'Oro',
    color: '#fbbf24', ionColor: '#fde68a', ionSymbol: 'Au³⁺', ionCharge: 3, ionCoefficient: 1,
    standardPotential: 1.50, n: 3,
    oxidationReaction: 'Au(s) → Au³⁺(aq) + 3e⁻',
    reductionReaction: 'Au³⁺(aq) + 3e⁻ → Au(s)',
  },
  mercury: {
    type: 'metal', symbol: 'Hg', name: 'Mercurio',
    color: '#94a3b8', ionColor: '#cbd5e1', ionSymbol: 'Hg²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: 0.85, n: 2,
    oxidationReaction: 'Hg(l) → Hg²⁺(aq) + 2e⁻',
    reductionReaction: 'Hg²⁺(aq) + 2e⁻ → Hg(l)',
  },
  silver: {
    type: 'metal', symbol: 'Ag', name: 'Plata',
    color: '#e5e7eb', ionColor: '#9ca3af', ionSymbol: 'Ag⁺', ionCharge: 1, ionCoefficient: 1,
    standardPotential: 0.80, n: 1,
    oxidationReaction: 'Ag(s) → Ag⁺(aq) + e⁻',
    reductionReaction: 'Ag⁺(aq) + e⁻ → Ag(s)',
  },
  copper: {
    type: 'metal', symbol: 'Cu', name: 'Cobre',
    color: '#d97706', ionColor: '#3b82c4', ionSymbol: 'Cu²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: 0.34, n: 2,
    oxidationReaction: 'Cu(s) → Cu²⁺(aq) + 2e⁻',
    reductionReaction: 'Cu²⁺(aq) + 2e⁻ → Cu(s)',
  },
  hydrogen: {
    type: 'gas', symbol: 'H₂', name: 'Hidrógeno',
    color: '#e2e8f0', ionColor: '#60a5fa', ionSymbol: 'H⁺', ionCharge: 1, ionCoefficient: 2,
    standardPotential: 0.0, n: 2,
    oxidationReaction: 'H₂(g) → 2H⁺(aq) + 2e⁻',
    reductionReaction: '2H⁺(aq) + 2e⁻ → H₂(g)',
  },
  lead: {
    type: 'metal', symbol: 'Pb', name: 'Plomo',
    color: '#475569', ionColor: '#64748b', ionSymbol: 'Pb²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -0.13, n: 2,
    oxidationReaction: 'Pb(s) → Pb²⁺(aq) + 2e⁻',
    reductionReaction: 'Pb²⁺(aq) + 2e⁻ → Pb(s)',
  },
  tin: {
    type: 'metal', symbol: 'Sn', name: 'Estaño',
    color: '#94a3b8', ionColor: '#cbd5e1', ionSymbol: 'Sn²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -0.14, n: 2,
    oxidationReaction: 'Sn(s) → Sn²⁺(aq) + 2e⁻',
    reductionReaction: 'Sn²⁺(aq) + 2e⁻ → Sn(s)',
  },
  nickel: {
    type: 'metal', symbol: 'Ni', name: 'Níquel',
    color: '#84cc16', ionColor: '#22c55e', ionSymbol: 'Ni²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -0.25, n: 2,
    oxidationReaction: 'Ni(s) → Ni²⁺(aq) + 2e⁻',
    reductionReaction: 'Ni²⁺(aq) + 2e⁻ → Ni(s)',
  },
  cobalt: {
    type: 'metal', symbol: 'Co', name: 'Cobalto',
    color: '#3b82f6', ionColor: '#60a5fa', ionSymbol: 'Co²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -0.28, n: 2,
    oxidationReaction: 'Co(s) → Co²⁺(aq) + 2e⁻',
    reductionReaction: 'Co²⁺(aq) + 2e⁻ → Co(s)',
  },
  cadmium: {
    type: 'metal', symbol: 'Cd', name: 'Cadmio',
    color: '#a3a3a3', ionColor: '#d4d4d4', ionSymbol: 'Cd²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -0.40, n: 2,
    oxidationReaction: 'Cd(s) → Cd²⁺(aq) + 2e⁻',
    reductionReaction: 'Cd²⁺(aq) + 2e⁻ → Cd(s)',
  },
  iron: {
    type: 'metal', symbol: 'Fe', name: 'Hierro',
    color: '#6b7280', ionColor: '#9ca3af', ionSymbol: 'Fe²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -0.44, n: 2,
    oxidationReaction: 'Fe(s) → Fe²⁺(aq) + 2e⁻',
    reductionReaction: 'Fe²⁺(aq) + 2e⁻ → Fe(s)',
  },
  chromium: {
    type: 'metal', symbol: 'Cr', name: 'Cromo',
    color: '#9ca3af', ionColor: '#d1d5db', ionSymbol: 'Cr³⁺', ionCharge: 3, ionCoefficient: 1,
    standardPotential: -0.74, n: 3,
    oxidationReaction: 'Cr(s) → Cr³⁺(aq) + 3e⁻',
    reductionReaction: 'Cr³⁺(aq) + 3e⁻ → Cr(s)',
  },
  zinc: {
    type: 'metal', symbol: 'Zn', name: 'Zinc',
    color: '#a8b3c5', ionColor: '#6b9bd1', ionSymbol: 'Zn²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -0.76, n: 2,
    oxidationReaction: 'Zn(s) → Zn²⁺(aq) + 2e⁻',
    reductionReaction: 'Zn²⁺(aq) + 2e⁻ → Zn(s)',
  },
  manganese: {
    type: 'metal', symbol: 'Mn', name: 'Manganeso',
    color: '#7c2d12', ionColor: '#c2410c', ionSymbol: 'Mn²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -1.18, n: 2,
    oxidationReaction: 'Mn(s) → Mn²⁺(aq) + 2e⁻',
    reductionReaction: 'Mn²⁺(aq) + 2e⁻ → Mn(s)',
  },
  aluminum: {
    type: 'metal', symbol: 'Al', name: 'Aluminio',
    color: '#d1d5db', ionColor: '#9ca3af', ionSymbol: 'Al³⁺', ionCharge: 3, ionCoefficient: 1,
    standardPotential: -1.66, n: 3,
    oxidationReaction: 'Al(s) → Al³⁺(aq) + 3e⁻',
    reductionReaction: 'Al³⁺(aq) + 3e⁻ → Al(s)',
  },
  beryllium: {
    type: 'metal', symbol: 'Be', name: 'Berilio',
    color: '#84cc16', ionColor: '#a3e635', ionSymbol: 'Be²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -1.85, n: 2,
    oxidationReaction: 'Be(s) → Be²⁺(aq) + 2e⁻',
    reductionReaction: 'Be²⁺(aq) + 2e⁻ → Be(s)',
  },
  magnesium: {
    type: 'metal', symbol: 'Mg', name: 'Magnesio',
    color: '#cbd5e1', ionColor: '#94a3b8', ionSymbol: 'Mg²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -2.37, n: 2,
    oxidationReaction: 'Mg(s) → Mg²⁺(aq) + 2e⁻',
    reductionReaction: 'Mg²⁺(aq) + 2e⁻ → Mg(s)',
  },
  strontium: {
    type: 'metal', symbol: 'Sr', name: 'Estroncio',
    color: '#fbbf24', ionColor: '#fde68a', ionSymbol: 'Sr²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -2.89, n: 2,
    oxidationReaction: 'Sr(s) → Sr²⁺(aq) + 2e⁻',
    reductionReaction: 'Sr²⁺(aq) + 2e⁻ → Sr(s)',
  },
  calcium: {
    type: 'metal', symbol: 'Ca', name: 'Calcio',
    color: '#e5e7eb', ionColor: '#f3f4f6', ionSymbol: 'Ca²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -2.87, n: 2,
    oxidationReaction: 'Ca(s) → Ca²⁺(aq) + 2e⁻',
    reductionReaction: 'Ca²⁺(aq) + 2e⁻ → Ca(s)',
  },
  barium: {
    type: 'metal', symbol: 'Ba', name: 'Bario',
    color: '#a3e635', ionColor: '#bef264', ionSymbol: 'Ba²⁺', ionCharge: 2, ionCoefficient: 1,
    standardPotential: -2.91, n: 2,
    oxidationReaction: 'Ba(s) → Ba²⁺(aq) + 2e⁻',
    reductionReaction: 'Ba²⁺(aq) + 2e⁻ → Ba(s)',
  },
  cesium: {
    type: 'metal', symbol: 'Cs', name: 'Cesio',
    color: '#fbbf24', ionColor: '#fde68a', ionSymbol: 'Cs⁺', ionCharge: 1, ionCoefficient: 1,
    standardPotential: -3.03, n: 1,
    oxidationReaction: 'Cs(s) → Cs⁺(aq) + e⁻',
    reductionReaction: 'Cs⁺(aq) + e⁻ → Cs(s)',
  },
  potassium: {
    type: 'metal', symbol: 'K', name: 'Potasio',
    color: '#a78bfa', ionColor: '#c4b5fd', ionSymbol: 'K⁺', ionCharge: 1, ionCoefficient: 1,
    standardPotential: -2.93, n: 1,
    oxidationReaction: 'K(s) → K⁺(aq) + e⁻',
    reductionReaction: 'K⁺(aq) + e⁻ → K(s)',
  },
  sodium: {
    type: 'metal', symbol: 'Na', name: 'Sodio',
    color: '#f59e0b', ionColor: '#fbbf24', ionSymbol: 'Na⁺', ionCharge: 1, ionCoefficient: 1,
    standardPotential: -2.71, n: 1,
    oxidationReaction: 'Na(s) → Na⁺(aq) + e⁻',
    reductionReaction: 'Na⁺(aq) + e⁻ → Na(s)',
  },
  lithium: {
    type: 'metal', symbol: 'Li', name: 'Litio',
    color: '#94a3b8', ionColor: '#cbd5e1', ionSymbol: 'Li⁺', ionCharge: 1, ionCoefficient: 1,
    standardPotential: -3.05, n: 1,
    oxidationReaction: 'Li(s) → Li⁺(aq) + e⁻',
    reductionReaction: 'Li⁺(aq) + e⁻ → Li(s)',
  },
};

export const ELECTRODE_KEYS = Object.keys(ELECTRODES);

export interface CellConfig {
  anode: string;
  cathode: string;
  anodeConcentration: number;
  cathodeConcentration: number;
  temperature: number;
  customAnodePotential: number | null; // null = use standard
  customCathodePotential: number | null;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}
function lcm(a: number, b: number): number {
  return (a * b) / gcd(a, b);
}

export interface CellCalculation {
  eStandard: number;
  eNernst: number;
  fem: number; // same as eNernst but labeled FEM
  q: number;
  n: number;
  lnQ: number;
  rtNF: number;
  nernstTerm: number;
  deltaG: number; // kJ/mol
  equilibriumConstant: number; // K
  logK: number;
  halfReactionAnode: string;
  halfReactionCathode: string;
  overallReaction: string;
  isSpontaneous: boolean;
  steps: {
    eCathode: number;
    eAnode: number;
    anodeMult: number;
    cathodeMult: number;
    anodeExp: number;
    cathodeExp: number;
    anodeConc: number;
    cathodeConc: number;
    R: number;
    T: number;
    F: number;
    isAnodeCation: boolean;
    isCathodeCation: boolean;
  };
}

export function calculateCellPotential(config: CellConfig): CellCalculation {
  const anode = ELECTRODES[config.anode];
  const cathode = ELECTRODES[config.cathode];
  const eStdCathode = config.customCathodePotential ?? cathode.standardPotential;
  const eStdAnode = config.customAnodePotential ?? anode.standardPotential;
  const eStandard = eStdCathode - eStdAnode;

  const n = lcm(anode.n, cathode.n);
  const anodeMult = n / anode.n;
  const cathodeMult = n / cathode.n;
  const anodeExp = anode.ionCoefficient * anodeMult;
  const cathodeExp = cathode.ionCoefficient * cathodeMult;

  // Q = [products]/[reactants] = [anode ion]^exp / [cathode ion]^exp
  // For cations (metal oxidation): product is cation, reactant is cation → Q = [anode ion]^exp / [cathode ion]^exp
  // For anions (nonmetal reduction as cathode): reactant is anion → Q = [anode ion]^exp / [cathode ion]^exp
  // General: Q = [anode ion]^anodeExp / [cathode ion]^cathodeExp
  const Q =
    Math.pow(config.anodeConcentration, anodeExp) /
    Math.pow(config.cathodeConcentration, cathodeExp);

  const R = 8.314;
  const F = 96485;
  const T = config.temperature;
  const rtNF = (R * T) / (n * F);
  const lnQ = Math.log(Q);
  const nernstTerm = rtNF * lnQ;
  const eNernst = eStandard - nernstTerm;

  // ΔG° = -nFE°  (in J/mol, convert to kJ/mol)
  const deltaG = -n * F * eStandard / 1000;

  // K: ΔG° = -RT ln K  →  ln K = nFE°/RT
  const lnK = (n * F * eStandard) / (R * T);
  const equilibriumConstant = Math.exp(lnK);
  const logK = lnK / Math.LN10;

  const halfReactionAnode = anode.oxidationReaction;
  const halfReactionCathode = cathode.reductionReaction;

  const anodeCoeff = anodeMult === 1 ? '' : anodeMult.toString();
  const cathodeCoeff = cathodeMult === 1 ? '' : cathodeMult.toString();
  const overallReaction = `${anodeCoeff}${anode.symbol}(s/l/g) + ${cathodeCoeff}${cathode.ionSymbol}(aq) → ${anodeCoeff}${anode.ionSymbol}(aq) + ${cathodeCoeff}${cathode.symbol}(s/l/g)`;

  return {
    eStandard,
    eNernst,
    fem: eNernst,
    q: Q,
    n,
    lnQ,
    rtNF,
    nernstTerm,
    deltaG,
    equilibriumConstant,
    logK,
    halfReactionAnode,
    halfReactionCathode,
    overallReaction,
    isSpontaneous: eNernst > 0,
    steps: {
      eCathode: eStdCathode,
      eAnode: eStdAnode,
      anodeMult,
      cathodeMult,
      anodeExp,
      cathodeExp,
      anodeConc: config.anodeConcentration,
      cathodeConc: config.cathodeConcentration,
      R, T, F,
      isAnodeCation: anode.ionCharge > 0,
      isCathodeCation: cathode.ionCharge > 0,
    },
  };
}

export function formatScientific(num: number): string {
  if (num === 0) return '0';
  const abs = Math.abs(num);
  if (abs >= 1e4 || abs < 1e-3) {
    const exp = Math.floor(Math.log10(abs));
    const mantissa = num / Math.pow(10, exp);
    return `${mantissa.toFixed(2)}×10^${exp}`;
  }
  return num.toFixed(4);
}
