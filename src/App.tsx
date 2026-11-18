import { useState } from 'react';
import { motion } from 'motion/react';
import { Ruler, Box, Percent, Maximize, ArrowRight, Calculator, Plus, Minus, Hash, Instagram } from 'lucide-react';
import AdBanner from './components/AdBanner';
import { convertLength, formatLength, type LengthUnit } from './length';

type ScaleType = 'percent' | 'ratio';

export default function App() {
  const [originalCm, setOriginalCm] = useState<number | ''>(10);
  const [inputUnit, setInputUnit] = useState<LengthUnit>('cm');
  const [scaleType, setScaleType] = useState<ScaleType>('percent');
  
  // Percentage state
  const [scaleSign, setScaleSign] = useState<1 | -1>(1);
  const [scaleValue, setScaleValue] = useState<number | ''>(50);
  
  // Ratio state
  const [ratioDenominator, setRatioDenominator] = useState<number | ''>(100);

  // Calculations
  const originalMm = originalCm === '' ? '' : convertLength(originalCm, 'cm', 'mm');
  const originalValue = originalCm === '' ? '' : convertLength(originalCm, 'cm', inputUnit);
  
  let scaleMultiplier = 1;
  let displayLabel = '';

  if (scaleType === 'percent') {
    const actualDelta = scaleSign * (scaleValue || 0);
    const finalPercent = Math.max(0.1, 100 + actualDelta);
    scaleMultiplier = finalPercent / 100;
    displayLabel = `${scaleSign === 1 ? '+' : '-'}${scaleValue || 0}%`;
  } else {
    scaleMultiplier = 1 / (ratioDenominator || 1);
    displayLabel = `1/${ratioDenominator || 1}`;
  }
  
  const scaledCm = (originalCm || 0) * scaleMultiplier;
  const scaledMm = (originalMm || 0) * scaleMultiplier;
  const scaledM = convertLength(scaledCm, 'cm', 'm');

  // Visualizer sizing logic
  const maxBoxSize = 240; // px
  let originalBoxSize = maxBoxSize;
  let scaledBoxSize = maxBoxSize;

  if (scaleMultiplier > 1) {
    originalBoxSize = maxBoxSize / scaleMultiplier;
    scaledBoxSize = maxBoxSize;
  } else {
    originalBoxSize = maxBoxSize;
    scaledBoxSize = maxBoxSize * scaleMultiplier;
  }

  // Presets
  const percentPresets = [1, 2, 5, 10, 20, 50, 100];
  const ratioPresets = [25, 50, 100, 200, 300, 500];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col xl:flex-row">
      
      {/* Mobile Top Ad */}
      <div className="xl:hidden w-full flex justify-center p-4 bg-slate-100/50 border-b border-slate-200 min-h-[132px]">
        <div className="w-full max-w-[320px] overflow-hidden flex items-center justify-center">
          <AdBanner />
        </div>
      </div>

      {/* Desktop Left Ad */}
      <div className="hidden xl:flex w-[200px] 2xl:w-[300px] justify-center py-8 bg-slate-100/50 border-r border-slate-200">
        <div className="w-[160px] h-[600px] sticky top-8 overflow-hidden flex items-center justify-center">
          <AdBanner />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Controls */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 flex flex-col gap-6 border border-slate-100">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
              <Box className="w-8 h-8 text-indigo-600" />
              Print Scaler
            </h1>
            <p className="text-slate-500 mt-2">
              Calcule e visualize escalas de maquetes e peças para impressão 3D.
            </p>
          </div>

          {/* Mode Selector */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setScaleType('percent')}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 ${scaleType === 'percent' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Percent className="w-4 h-4" /> Porcentagem
            </button>
            <button
              onClick={() => setScaleType('ratio')}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 ${scaleType === 'ratio' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Hash className="w-4 h-4" /> Escala (1/X)
            </button>
          </div>

          {/* Original Size Input */}
          <div className="space-y-3">
            <label htmlFor="original-size" className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
              <Ruler className="w-3 h-3" />
              Medida Original
            </label>
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="input-unit" className="text-sm font-medium text-slate-600">Unidade da medida</label>
              <select
                id="input-unit"
                value={inputUnit}
                onChange={(e) => setInputUnit(e.target.value as LengthUnit)}
                className="min-h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="cm">Centímetros (cm)</option>
                <option value="m">Metros (m)</option>
              </select>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="relative flex-1 min-w-0">
                <input
                  id="original-size"
                  aria-label={`Medida original em ${inputUnit === 'm' ? 'metros' : 'centímetros'}`}
                  aria-describedby="unit-help"
                  type="number"
                  min="0"
                  step="any"
                  value={originalValue}
                  onChange={(e) => setOriginalCm(e.target.value === '' ? '' : convertLength(Math.max(0, Number(e.target.value)), inputUnit, 'cm'))}
                  className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                  {inputUnit}
                </span>
              </div>
              <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-full text-slate-400 shrink-0">
                <ArrowRight className="w-4 h-4" />
              </div>
              <div className="relative flex-1 min-w-0">
                <input
                  aria-label="Medida original em milímetros"
                  type="number"
                  min="0"
                  step="any"
                  value={originalMm}
                  onChange={(e) => setOriginalCm(e.target.value === '' ? '' : convertLength(Math.max(0, Number(e.target.value)), 'mm', 'cm'))}
                  className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                  mm
                </span>
              </div>
            </div>
            <p id="unit-help" className="text-xs text-slate-500">
              1 m = 100 cm = 1.000 mm. Trocar a unidade mantém a mesma medida.
            </p>
          </div>

          {/* Scale Factor Input */}
          <div className="space-y-4">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
              {scaleType === 'percent' ? <Percent className="w-3 h-3" /> : <Hash className="w-3 h-3" />}
              {scaleType === 'percent' ? 'Variação Percentual' : 'Fator de Proporção (1/X)'}
            </label>

            {scaleType === 'percent' ? (
              <>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button
                    onClick={() => setScaleSign(1)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-2 ${scaleSign === 1 ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    <Plus className="w-3 h-3" /> Positivo
                  </button>
                  <button
                    onClick={() => setScaleSign(-1)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-2 ${scaleSign === -1 ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    <Minus className="w-3 h-3" /> Negativo
                  </button>
                </div>
                
                <div className="relative">
                  <span className={`absolute left-4 top-1/2 -translate-y-1/2 font-bold text-xl ${scaleSign === 1 ? 'text-indigo-600' : 'text-rose-600'}`}>
                    {scaleSign === 1 ? '+' : '-'}
                  </span>
                  <input
                    type="number"
                    min="0"
                    max={scaleSign === -1 ? 99.9 : 1000}
                    value={scaleValue}
                    onChange={(e) => setScaleValue(e.target.value === '' ? '' : Math.abs(Number(e.target.value)))}
                    className={`w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xl font-medium focus:outline-none focus:ring-2 focus:border-transparent transition-all ${scaleSign === 1 ? 'focus:ring-indigo-500' : 'focus:ring-rose-500'}`}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                    %
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {percentPresets.map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setScaleValue(preset)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        scaleValue === preset
                          ? (scaleSign === 1 ? 'bg-indigo-600 text-white' : 'bg-rose-600 text-white')
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {preset}%
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="relative flex items-center gap-3">
                  <span className="text-2xl font-bold text-slate-400">1 /</span>
                  <input
                    type="number"
                    min="1"
                    value={ratioDenominator}
                    onChange={(e) => setRatioDenominator(e.target.value === '' ? '' : Number(e.target.value))}
                    className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {ratioPresets.map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setRatioDenominator(preset)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        ratioDenominator === preset
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      1/{preset}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Results */}
          <div className={`rounded-2xl p-6 border mt-2 ${scaleType === 'percent' ? (scaleSign === 1 ? 'bg-indigo-50 border-indigo-100' : 'bg-rose-50 border-rose-100') : 'bg-indigo-50 border-indigo-100'}`}>
            <h3 className={`font-semibold flex items-center gap-2 mb-4 ${scaleType === 'percent' ? (scaleSign === 1 ? 'text-indigo-900' : 'text-rose-900') : 'text-indigo-900'}`}>
              <Calculator className="w-5 h-5" />
              Medida Final ({displayLabel})
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs text-slate-400 font-bold uppercase mb-1">Centímetros</div>
                <div className={`text-2xl font-bold ${scaleType === 'percent' ? (scaleSign === 1 ? 'text-indigo-700' : 'text-rose-700') : 'text-indigo-700'}`}>
                  {formatLength(scaledCm)} <span className="text-sm font-medium opacity-60">cm</span>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs text-slate-400 font-bold uppercase mb-1">Milímetros</div>
                <div className={`text-2xl font-bold ${scaleType === 'percent' ? (scaleSign === 1 ? 'text-indigo-700' : 'text-rose-700') : 'text-indigo-700'}`}>
                  {formatLength(scaledMm)} <span className="text-sm font-medium opacity-60">mm</span>
                </div>
              </div>
              <div className="col-span-2 bg-white rounded-xl p-4 shadow-sm">
                <div className="text-xs text-slate-500 font-bold uppercase mb-1">Metros</div>
                <div className={`text-2xl font-bold ${scaleType === 'percent' && scaleSign === -1 ? 'text-rose-700' : 'text-indigo-700'}`}>
                  {formatLength(scaledM)} <span className="text-sm font-medium opacity-60">m</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visualizer */}
        <div className="bg-slate-900 rounded-3xl shadow-xl p-8 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
          </div>
          
          <div className="relative z-10 flex items-center justify-between mb-8">
            <h2 className="text-white font-semibold flex items-center gap-2">
              <Maximize className="w-5 h-5 text-indigo-400" />
              Visualização
            </h2>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 border border-slate-500 border-dashed rounded-sm"></div>
                <span className="text-slate-400">Original</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-sm ${scaleType === 'percent' ? (scaleSign === 1 ? 'bg-indigo-500' : 'bg-rose-500') : 'bg-indigo-500'}`}></div>
                <span className="text-slate-400">Final</span>
              </div>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center relative min-h-[300px]">
            {/* Original Box (Dashed) */}
            <motion.div
              className="absolute border-2 border-slate-600 border-dashed rounded-xl flex items-center justify-center"
              animate={{
                width: originalBoxSize,
                height: originalBoxSize,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="absolute -top-6 text-slate-400 text-xs font-mono">
                {formatLength(originalValue || 0)} {inputUnit}
              </div>
            </motion.div>

            {/* Scaled Box (Solid) */}
            <motion.div
              className={`absolute border-2 rounded-xl flex items-center justify-center backdrop-blur-sm ${
                scaleType === 'percent' 
                  ? (scaleSign === 1 
                      ? 'bg-indigo-500/80 border-indigo-400 shadow-[0_0_30px_rgba(99,102,241,0.3)]' 
                      : 'bg-rose-500/80 border-rose-400 shadow-[0_0_30px_rgba(244,63,94,0.3)]')
                  : 'bg-indigo-500/80 border-indigo-400 shadow-[0_0_30px_rgba(99,102,241,0.3)]'
              }`}
              animate={{
                width: scaledBoxSize,
                height: scaledBoxSize,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className={`absolute -bottom-6 text-xs font-mono font-bold ${scaleType === 'percent' ? (scaleSign === 1 ? 'text-indigo-300' : 'text-rose-300') : 'text-indigo-300'}`}>
                {formatLength(scaledMm)} mm
              </div>
              
              {/* Scale indicator inside */}
              <div className="text-white font-bold text-xl opacity-90 flex flex-col items-center">
                <span>{displayLabel}</span>
                {scaleType === 'percent' && (
                   <span className="text-xs opacity-75 font-normal">({(scaleMultiplier * 100).toFixed(1)}%)</span>
                )}
              </div>
            </motion.div>
          </div>
          
          <div className="mt-8 text-center text-slate-500 text-sm">
            A representação visual é proporcional para caber na tela.
          </div>

          {/* Developer Credits */}
          <div className="mt-auto pt-8 border-t border-slate-800/50 flex flex-col items-center gap-1">
            <p className="text-slate-400 text-xs font-medium tracking-wide uppercase">
              Desenvolvido por
            </p>
            <p className="text-indigo-400 font-bold text-sm tracking-tight">
              William Sbelut Barros
            </p>
            <a 
              href="https://instagram.com/wsbelut_studio" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-slate-400 hover:text-pink-500 transition-colors mt-0.5"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">@wsbelut_studio</span>
            </a>
            <p className="text-slate-600 text-[10px] mt-1">
              © {new Date().getFullYear()} Todos os direitos reservados
            </p>
          </div>
        </div>

        </div>
      </div>

      {/* Desktop Right Ad */}
      <div className="hidden xl:flex w-[200px] 2xl:w-[300px] justify-center py-8 bg-slate-100/50 border-l border-slate-200">
        <div className="w-[160px] h-[600px] sticky top-8 overflow-hidden flex items-center justify-center">
          <AdBanner />
        </div>
      </div>

      {/* Mobile Bottom Ad */}
      <div className="xl:hidden w-full flex justify-center p-4 bg-slate-100/50 border-t border-slate-200 mt-auto min-h-[132px]">
        <div className="w-full max-w-[320px] overflow-hidden flex items-center justify-center">
          <AdBanner />
        </div>
      </div>

    </div>
  );
}
