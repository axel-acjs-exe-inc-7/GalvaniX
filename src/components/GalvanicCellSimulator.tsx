import { useState, useMemo } from 'react';
import { Play, Pause, RotateCcw, Zap, FlaskConical, BookOpen, Atom, ArrowRight, Calculator, Battery, Activity, Scale } from 'lucide-react';
import { ELECTRODES, ELECTRODE_KEYS, calculateCellPotential, formatScientific, type CellConfig } from '@/data/metals';
import CellVisualization from '@/components/CellVisualization';

export default function GalvanicCellSimulator() {
  const [config, setConfig] = useState<CellConfig>({
    anode: 'zinc',
    cathode: 'copper',
    anodeConcentration: 1.0,
    cathodeConcentration: 1.0,
    temperature: 298.15,
    customAnodePotential: null,
    customCathodePotential: null,
  });
  const [isRunning, setIsRunning] = useState(true);
  const [showInfo, setShowInfo] = useState(false);
  const [showCalc, setShowCalc] = useState(true);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const result = useMemo(() => calculateCellPotential(config), [config]);
  const anode = ELECTRODES[config.anode];
  const cathode = ELECTRODES[config.cathode];

  const updateConfig = (patch: Partial<CellConfig>) => setConfig((c) => ({ ...c, ...patch }));
  const reset = () => {
    setConfig({
      anode: 'zinc', cathode: 'copper',
      anodeConcentration: 1.0, cathodeConcentration: 1.0,
      temperature: 298.15,
      customAnodePotential: null, customCathodePotential: null,
    });
    setIsRunning(true);
  };

  const sortedElectrodes = [...ELECTRODE_KEYS].sort((a, b) => ELECTRODES[b].standardPotential - ELECTRODES[a].standardPotential);

  return (
    <div className="min-h-screen bg-[#080e1a] text-slate-200">
      {/* Header */}
      <header className="border-b border-teal-500/20 bg-[#0f1a2e]/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
              <Atom className="w-6 h-6 text-[#080e1a]" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-tight">Celda Galvánica / Voltaica</h1>
              <p className="text-xs text-teal-400/70">Simulador Electroquímico · Nernst · ΔG° · K</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowCalc(!showCalc)} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm transition ${showCalc ? 'bg-teal-500/20 border-teal-500/40 text-teal-300' : 'bg-slate-500/10 border-slate-500/30 text-slate-400 hover:text-slate-300'}`}>
              <Calculator className="w-4 h-4" /><span className="hidden sm:inline">Cálculos</span>
            </button>
            <button onClick={() => setShowInfo(!showInfo)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 text-teal-300 text-sm transition">
              <BookOpen className="w-4 h-4" /><span className="hidden sm:inline">Teoría</span>
            </button>
          </div>
        </div>
      </header>

      {/* Info Panel */}
      {showInfo && (
        <div className="border-b border-teal-500/20 bg-[#0f1a2e] animate-slide-in">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 grid md:grid-cols-2 gap-6 text-sm leading-relaxed">
            <div>
              <h3 className="text-teal-400 font-semibold mb-2 flex items-center gap-2"><Zap className="w-4 h-4" /> Celda galvánica vs. voltaica</h3>
              <p className="text-slate-400">
                Una <span className="text-teal-300">celda galvánica</span> y una <span className="text-teal-300">celda voltaica</span> son lo mismo: convierten energía química en eléctrica de forma espontánea. En el <span className="text-amber-400">ánodo</span> ocurre oxidación, en el <span className="text-teal-400">cátodo</span> reducción. El <span className="text-blue-400">puente salino</span> mantiene la neutralidad.
              </p>
            </div>
            <div>
              <h3 className="text-teal-400 font-semibold mb-2 flex items-center gap-2"><FlaskConical className="w-4 h-4" /> Ecuaciones clave</h3>
              <div className="space-y-2">
                <div className="p-2 rounded-lg bg-[#162035] border border-teal-500/20 mono text-xs">
                  <div className="text-teal-300">Nernst: E = E° − (RT/nF)·ln(Q)</div>
                </div>
                <div className="p-2 rounded-lg bg-[#162035] border border-teal-500/20 mono text-xs">
                  <div className="text-teal-300">Energía libre: ΔG° = −nFE°</div>
                </div>
                <div className="p-2 rounded-lg bg-[#162035] border border-teal-500/20 mono text-xs">
                  <div className="text-teal-300">Equilibrio: ΔG° = −RT·ln(K) → K = exp(nFE°/RT)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Voltage + Thermodynamics */}
        <div className="grid md:grid-cols-3 gap-4">
          {/* FEM / Voltage */}
          <div className="md:col-span-2 rounded-2xl bg-gradient-to-br from-[#0f1a2e] to-[#162035] border border-teal-500/20 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-slate-400 flex items-center gap-2">
                <Battery className="w-4 h-4 text-teal-400" /> FEM · Voltaje de la celda (Nernst)
              </span>
              <div className="flex items-center gap-2">
                <button onClick={() => setIsRunning(!isRunning)} className="w-9 h-9 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 border border-teal-500/40 flex items-center justify-center text-teal-300 transition">
                  {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button onClick={reset} className="w-9 h-9 rounded-lg bg-slate-500/10 hover:bg-slate-500/20 border border-slate-500/30 flex items-center justify-center text-slate-300 transition">
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex items-end gap-4">
              <div className={`text-5xl sm:text-6xl font-bold mono ${result.eNernst >= 0 ? 'text-teal-400' : 'text-red-400'} ${isRunning ? 'animate-voltage' : ''}`}>
                {result.eNernst.toFixed(3)}
              </div>
              <div className="text-2xl text-slate-500 mb-2">V</div>
              <div className="ml-auto text-right">
                <div className="text-xs text-slate-500">E° estándar</div>
                <div className="text-lg mono text-slate-300">{result.eStandard.toFixed(3)} V</div>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              {result.isSpontaneous ? (
                <span className="px-2 py-1 rounded-full bg-teal-500/15 text-teal-300 border border-teal-500/30">Reacción espontánea (ΔG &lt; 0)</span>
              ) : (
                <span className="px-2 py-1 rounded-full bg-red-500/15 text-red-300 border border-red-500/30">No espontánea (ΔG &gt; 0) — requiere energía externa</span>
              )}
              <span className="px-2 py-1 rounded-full bg-slate-500/10 text-slate-400 border border-slate-500/20 mono">n = {result.n}e⁻</span>
              <span className="px-2 py-1 rounded-full bg-slate-500/10 text-slate-400 border border-slate-500/20 mono">Q = {formatScientific(result.q)}</span>
              <span className="px-2 py-1 rounded-full bg-slate-500/10 text-slate-400 border border-slate-500/20 mono">ln(Q) = {result.lnQ.toFixed(4)}</span>
            </div>
          </div>

          {/* ΔG° and K */}
          <div className="rounded-2xl bg-[#0f1a2e] border border-teal-500/20 p-5 space-y-4">
            <div>
              <div className="text-xs text-slate-500 flex items-center gap-1.5 mb-1"><Scale className="w-3.5 h-3.5" /> Cambio de energía libre estándar</div>
              <div className="text-2xl font-bold mono text-amber-400">ΔG° = {result.deltaG.toFixed(1)}</div>
              <div className="text-xs text-slate-500">kJ/mol {result.deltaG < 0 ? '(espontáneo)' : '(no espontáneo)'}</div>
            </div>
            <div className="pt-3 border-t border-slate-700/50">
              <div className="text-xs text-slate-500 flex items-center gap-1.5 mb-1"><Activity className="w-3.5 h-3.5" /> Constante de equilibrio</div>
              <div className="text-xl font-bold mono text-teal-400">K = {formatScientific(result.equilibriumConstant)}</div>
              <div className="text-xs text-slate-500">log K = {result.logK.toFixed(2)}</div>
            </div>
          </div>
        </div>

        {/* Reactions */}
        <div className="rounded-2xl bg-[#0f1a2e] border border-teal-500/20 p-5">
          <h3 className="text-xs uppercase tracking-wider text-slate-500 mb-3">Reacciones (combinadas)</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-amber-400 text-xs mb-1">Ánodo (oxidación)</div>
              <div className="mono text-slate-300 text-xs bg-[#162035] p-2 rounded">{result.halfReactionAnode}</div>
            </div>
            <div>
              <div className="text-teal-400 text-xs mb-1">Cátodo (reducción)</div>
              <div className="mono text-slate-300 text-xs bg-[#162035] p-2 rounded">{result.halfReactionCathode}</div>
            </div>
            <div>
              <div className="text-slate-400 text-xs mb-1">Reacción global</div>
              <div className="mono text-slate-200 text-xs bg-[#162035] p-2 rounded border border-teal-500/20">{result.overallReaction}</div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="rounded-2xl bg-gradient-to-br from-[#0f1a2e] to-[#0a1424] border border-teal-500/20 p-4 sm:p-6">
          <CellVisualization
            anodeKey={config.anode} cathodeKey={config.cathode}
            anodeConcentration={config.anodeConcentration} cathodeConcentration={config.cathodeConcentration}
            voltage={result.eNernst} isRunning={isRunning}
          />
        </div>

        {/* Nernst Calculation Steps */}
        {showCalc && (
          <div className="rounded-2xl bg-[#0f1a2e] border border-teal-500/20 p-5 animate-slide-in">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Calculator className="w-4 h-4 text-teal-400" /> Cálculo paso a paso · Nernst · ΔG° · K
            </h3>
            <div className="space-y-3 text-sm">
              <div className="p-3 rounded-lg bg-[#162035] border border-slate-700/50">
                <div className="text-xs text-teal-400 mb-1">Paso 1 · Potencial estándar (E°)</div>
                <div className="mono text-slate-300 text-xs">
                  E°célula = E°cátodo − E°ánodo = ({result.steps.eCathode.toFixed(2)}) − ({result.steps.eAnode.toFixed(2)}) =
                  <span className="text-teal-300 font-semibold ml-1">{result.eStandard.toFixed(3)} V</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#162035] border border-slate-700/50">
                <div className="text-xs text-teal-400 mb-1">Paso 2 · Balance de electrones</div>
                <div className="mono text-slate-300 text-xs">
                  n = MCM({anode.n}, {cathode.n}) = <span className="text-amber-300 font-semibold">{result.n} e⁻</span>
                  <span className="text-slate-500"> · Ánodo ×{result.steps.anodeMult}, Cátodo ×{result.steps.cathodeMult}</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#162035] border border-slate-700/50">
                <div className="text-xs text-teal-400 mb-1">Paso 3 · Cociente Q (respetando cargas)</div>
                <div className="mono text-slate-300 text-xs break-all">
                  Q = [{anode.ionSymbol}]<sup>{result.steps.anodeExp}</sup> / [{cathode.ionSymbol}]<sup>{result.steps.cathodeExp}</sup> =
                  ({result.steps.anodeConc.toFixed(2)})<sup>{result.steps.anodeExp}</sup> / ({result.steps.cathodeConc.toFixed(2)})<sup>{result.steps.cathodeExp}</sup> =
                  <span className="text-amber-300 font-semibold ml-1">{formatScientific(result.q)}</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Ion ánodo: {anode.ionSymbol} (carga {anode.ionCharge > 0 ? '+' : ''}{anode.ionCharge}) · Ion cátodo: {cathode.ionSymbol} (carga {cathode.ionCharge > 0 ? '+' : ''}{cathode.ionCharge})
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#162035] border border-slate-700/50">
                <div className="text-xs text-teal-400 mb-1">Paso 4 · ln(Q)</div>
                <div className="mono text-slate-300 text-xs">ln(Q) = ln({formatScientific(result.q)}) = <span className="text-amber-300 font-semibold">{result.lnQ.toFixed(4)}</span></div>
              </div>
              <div className="p-3 rounded-lg bg-[#162035] border border-slate-700/50">
                <div className="text-xs text-teal-400 mb-1">Paso 5 · Factor térmico RT/nF</div>
                <div className="mono text-slate-300 text-xs">
                  RT/nF = ({result.steps.R} × {result.steps.T.toFixed(0)}) / ({result.n} × {result.steps.F}) =
                  <span className="text-amber-300 font-semibold ml-1">{result.rtNF.toFixed(6)} V</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#162035] border border-slate-700/50">
                <div className="text-xs text-teal-400 mb-1">Paso 6 · Término de Nernst</div>
                <div className="mono text-slate-300 text-xs">
                  (RT/nF)·ln(Q) = {result.rtNF.toFixed(6)} × {result.lnQ.toFixed(4)} =
                  <span className="text-amber-300 font-semibold ml-1">{result.nernstTerm.toFixed(6)} V</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-r from-teal-500/10 to-teal-500/5 border border-teal-500/40">
                <div className="text-xs text-teal-400 mb-1">Paso 7 · FEM (Potencial de Nernst)</div>
                <div className="mono text-sm">
                  <span className="text-slate-300">E = E° − (RT/nF)·ln(Q) = {result.eStandard.toFixed(3)} − ({result.nernstTerm.toFixed(6)}) =</span>
                  <span className={`font-bold ml-2 ${result.eNernst >= 0 ? 'text-teal-300' : 'text-red-300'}`}>{result.eNernst.toFixed(3)} V</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/40">
                <div className="text-xs text-amber-400 mb-1">Paso 8 · ΔG° (energía libre estándar)</div>
                <div className="mono text-sm">
                  <span className="text-slate-300">ΔG° = −nFE° = −({result.n})({result.steps.F})({result.eStandard.toFixed(3)}) / 1000 =</span>
                  <span className="font-bold ml-2 text-amber-300">{result.deltaG.toFixed(1)} kJ/mol</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500/10 to-blue-500/5 border border-blue-500/40">
                <div className="text-xs text-blue-400 mb-1">Paso 9 · K (constante de equilibrio)</div>
                <div className="mono text-sm">
                  <span className="text-slate-300">K = exp(nFE°/RT) = exp(({result.n})({result.steps.F})({result.eStandard.toFixed(3)}) / ({result.steps.R})({result.steps.T.toFixed(0)})) =</span>
                  <span className="font-bold ml-2 text-blue-300">{formatScientific(result.equilibriumConstant)}</span>
                </div>
                <div className="mono text-xs text-slate-500 mt-1">log K = {result.logK.toFixed(2)}</div>
              </div>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Electrode Selection */}
          <div className="rounded-2xl bg-[#0f1a2e] border border-teal-500/20 p-5">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Atom className="w-4 h-4 text-teal-400" /> Electrodos ({ELECTRODE_KEYS.length} disponibles)
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-amber-400 mb-2 block">Ánodo (se oxida)</label>
                <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5 max-h-32 overflow-y-auto scrollbar-hide">
                  {ELECTRODE_KEYS.map((key) => {
                    const m = ELECTRODE_KEYS.includes(key) ? ELECTRODES[key] : null;
                    if (!m) return null;
                    const active = config.anode === key;
                    return (
                      <button key={key} onClick={() => updateConfig({ anode: key })}
                        className={`px-1 py-2 rounded-lg border text-xs font-medium transition ${active ? 'bg-amber-500/20 border-amber-500/50 text-amber-300' : 'bg-slate-500/5 border-slate-600/30 text-slate-400 hover:border-slate-500'}`}>
                        <div className="w-3.5 h-3.5 rounded-full mx-auto mb-0.5" style={{ background: m.color }} />
                        {m.symbol}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="flex justify-center"><ArrowRight className="w-5 h-5 text-slate-600 rotate-90" /></div>
              <div>
                <label className="text-xs text-teal-400 mb-2 block">Cátodo (se reduce)</label>
                <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5 max-h-32 overflow-y-auto scrollbar-hide">
                  {ELECTRODE_KEYS.map((key) => {
                    const m = ELECTRODES[key];
                    const active = config.cathode === key;
                    return (
                      <button key={key} onClick={() => updateConfig({ cathode: key })}
                        className={`px-1 py-2 rounded-lg border text-xs font-medium transition ${active ? 'bg-teal-500/20 border-teal-500/50 text-teal-300' : 'bg-slate-500/5 border-slate-600/30 text-slate-400 hover:border-slate-500'}`}>
                        <div className="w-3.5 h-3.5 rounded-full mx-auto mb-0.5" style={{ background: m.color }} />
                        {m.symbol}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Conditions + Advanced */}
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#0f1a2e] border border-teal-500/20 p-5">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-teal-400" /> Condiciones
              </h3>
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-amber-400">[ {anode.ionSymbol} ] ánodo (M)</span>
                    <input type="number" min={0.001} max={10} step={0.001} value={config.anodeConcentration}
                      onChange={(e) => updateConfig({ anodeConcentration: Math.max(0.001, Math.min(10, parseFloat(e.target.value) || 1)) })}
                      className="w-20 bg-[#162035] border border-slate-600/40 rounded px-2 py-0.5 text-right mono text-slate-300 text-xs" />
                  </div>
                  <input type="range" min={0.01} max={2} step={0.01} value={Math.min(2, config.anodeConcentration)}
                    onChange={(e) => updateConfig({ anodeConcentration: parseFloat(e.target.value) })} className="w-full accent-amber-500" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-teal-400">[ {cathode.ionSymbol} ] cátodo (M)</span>
                    <input type="number" min={0.001} max={10} step={0.001} value={config.cathodeConcentration}
                      onChange={(e) => updateConfig({ cathodeConcentration: Math.max(0.001, Math.min(10, parseFloat(e.target.value) || 1)) })}
                      className="w-20 bg-[#162035] border border-slate-600/40 rounded px-2 py-0.5 text-right mono text-slate-300 text-xs" />
                  </div>
                  <input type="range" min={0.01} max={2} step={0.01} value={Math.min(2, config.cathodeConcentration)}
                    onChange={(e) => updateConfig({ cathodeConcentration: parseFloat(e.target.value) })} className="w-full accent-teal-500" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-400">Temperatura</span>
                    <span className="mono text-slate-300">{config.temperature.toFixed(0)} K ({(config.temperature - 273.15).toFixed(0)}°C)</span>
                  </div>
                  <input type="range" min={273} max={373} step={1} value={config.temperature}
                    onChange={(e) => updateConfig({ temperature: parseFloat(e.target.value) })} className="w-full accent-slate-400" />
                </div>
              </div>
            </div>

            {/* Advanced: Custom potentials */}
            <div className="rounded-2xl bg-[#0f1a2e] border border-teal-500/20 p-5">
              <button onClick={() => setShowAdvanced(!showAdvanced)} className="w-full flex items-center justify-between text-sm font-semibold text-white">
                <span className="flex items-center gap-2"><Calculator className="w-4 h-4 text-teal-400" /> Potenciales personalizados</span>
                <span className="text-xs text-slate-500">{showAdvanced ? 'Ocultar' : 'Mostrar'}</span>
              </button>
              {showAdvanced && (
                <div className="mt-4 space-y-3 animate-slide-in">
                  <p className="text-xs text-slate-500">Introduce un potencial de reducción si no está en los datos. El simulador calculará el que falte.</p>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-amber-400">E° ánodo ({anode.symbol})</span>
                      <span className="text-slate-500 mono">Datos: {anode.standardPotential.toFixed(2)} V</span>
                    </div>
                    <div className="flex gap-2">
                      <input type="number" step={0.01} placeholder={anode.standardPotential.toFixed(2)} value={config.customAnodePotential ?? ''}
                        onChange={(e) => updateConfig({ customAnodePotential: e.target.value === '' ? null : parseFloat(e.target.value) })}
                        className="flex-1 bg-[#162035] border border-slate-600/40 rounded px-2 py-1.5 mono text-slate-300 text-sm" />
                      {config.customAnodePotential !== null && (
                        <button onClick={() => updateConfig({ customAnodePotential: null })}
                          className="px-2 py-1.5 rounded bg-slate-500/10 border border-slate-500/30 text-slate-400 text-xs hover:text-slate-300">Restablecer</button>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-teal-400">E° cátodo ({cathode.symbol})</span>
                      <span className="text-slate-500 mono">Datos: {cathode.standardPotential.toFixed(2)} V</span>
                    </div>
                    <div className="flex gap-2">
                      <input type="number" step={0.01} placeholder={cathode.standardPotential.toFixed(2)} value={config.customCathodePotential ?? ''}
                        onChange={(e) => updateConfig({ customCathodePotential: e.target.value === '' ? null : parseFloat(e.target.value) })}
                        className="flex-1 bg-[#162035] border border-slate-600/40 rounded px-2 py-1.5 mono text-slate-300 text-sm" />
                      {config.customCathodePotential !== null && (
                        <button onClick={() => updateConfig({ customCathodePotential: null })}
                          className="px-2 py-1.5 rounded bg-slate-500/10 border border-slate-500/30 text-slate-400 text-xs hover:text-slate-300">Restablecer</button>
                      )}
                    </div>
                  </div>
                  {(config.customAnodePotential !== null || config.customCathodePotential !== null) && (
                    <div className="p-2 rounded-lg bg-teal-500/10 border border-teal-500/30 text-xs text-teal-300 mono">
                      E° calculado = {(config.customCathodePotential ?? cathode.standardPotential).toFixed(2)} − ({(config.customAnodePotential ?? anode.standardPotential).toFixed(2)}) =
                      {' '}{result.eStandard.toFixed(3)} V
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Series table */}
        <div className="rounded-2xl bg-[#0f1a2e] border border-teal-500/20 p-5">
          <h3 className="text-sm font-semibold text-white mb-3">Serie electroquímica (potenciales de reducción estándar)</h3>
          <div className="flex flex-wrap gap-2">
            {sortedElectrodes.map((key) => {
              const m = ELECTRODES[key];
              return (
                <div key={key} className={`px-3 py-2 rounded-lg border text-xs mono flex items-center gap-2 ${
                  config.anode === key ? 'bg-amber-500/15 border-amber-500/40 text-amber-300' :
                  config.cathode === key ? 'bg-teal-500/15 border-teal-500/40 text-teal-300' :
                  'bg-slate-500/5 border-slate-600/30 text-slate-400'}`}>
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: m.color }} />
                  {m.symbol}/{m.ionSymbol}: {m.standardPotential > 0 ? '+' : ''}{m.standardPotential.toFixed(2)}V
                </div>
              );
            })}
          </div>
        </div>

        <footer className="text-center text-xs text-slate-600 py-4">
          Simulador educativo de Fisicoquímica · Celdas Galvánicas/Voltaicas · Ecuación de Nernst · ΔG° · K
        </footer>
      </main>
    </div>
  );
}
