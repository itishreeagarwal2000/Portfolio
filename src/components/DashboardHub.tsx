import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingDown, 
  ShieldAlert, 
  Users, 
  BarChart3, 
  Sliders, 
  Play, 
  AlertCircle, 
  Layers, 
  Database,
  ArrowRight,
  Sparkles,
  DollarSign,
  Truck,
  RotateCcw
} from 'lucide-react';

export default function DashboardHub() {
  const [activeTab, setActiveTab] = useState<'kpi' | 'fraud' | 'insights'>('kpi');

  useEffect(() => {
    const handleSwitchTab = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail === 'kpi' || customEvent.detail === 'fraud' || customEvent.detail === 'insights') {
        setActiveTab(customEvent.detail);
      }
    };
    window.addEventListener('switch-analytics-tab', handleSwitchTab);
    return () => window.removeEventListener('switch-analytics-tab', handleSwitchTab);
  }, []);

  return (
    <section id="analytics-hub" className="py-20 bg-dark-bg border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Portfolio Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-white">
            Business Analytics Playground
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Interact with live simulations of my key data science and analytics projects. 
            Adjust model parameters and observe analytical outcomes in real time.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveTab('kpi')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-200 shadow-sm border ${
              activeTab === 'kpi'
                ? 'bg-gold border-gold text-dark-bg font-bold'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <TrendingDown className="w-4 h-4" />
            Scrum KPI Dashboard (Amasol)
          </button>
          
          <button
            onClick={() => setActiveTab('fraud')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-200 shadow-sm border ${
              activeTab === 'fraud'
                ? 'bg-gold border-gold text-dark-bg font-bold'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            ML Fraud Detection Playground
          </button>
          
          <button
            onClick={() => setActiveTab('insights')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-200 shadow-sm border ${
              activeTab === 'insights'
                ? 'bg-gold border-gold text-dark-bg font-bold'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <Users className="w-4 h-4" />
            Customer & Shipping Insights
          </button>
        </div>

        {/* Main Interface Window */}
        <div className="bg-card-dark border border-white/10 rounded-2xl shadow-2xl overflow-hidden min-h-[600px] flex flex-col">
          {/* Header Bar */}
          <div className="px-6 py-4 bg-[#0a0a0a] text-slate-100 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold/70 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-gold"></span>
              </span>
              <span className="text-xs font-mono tracking-wider uppercase text-slate-400">
                Live Server Simulation
              </span>
            </div>
            <div className="text-sm font-medium text-gold font-mono">
              {activeTab === 'kpi' && 'Amasol BA Intern Project'}
              {activeTab === 'fraud' && 'Logistic Regression Fine-Tuning'}
              {activeTab === 'insights' && 'Multi-source Relational Aggregate Hub'}
            </div>
          </div>

          {/* Tab Content Areas */}
          <div className="p-6 sm:p-8 flex-1 flex flex-col">
            <AnimatePresence mode="wait">
              {activeTab === 'kpi' && <KpiDashboardSimulation key="kpi" />}
              {activeTab === 'fraud' && <FraudModelSimulation key="fraud" />}
              {activeTab === 'insights' && <InsightsSimulation key="insights" />}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ==========================================
   1. AMASOL SCRUM KPI DASHBOARD SIMULATION
   ========================================== */
function KpiDashboardSimulation() {
  const [velocityMultiplier, setVelocityMultiplier] = useState<number>(1.0);
  const [focusMultiplier, setFocusMultiplier] = useState<number>(1.0);
  const [sprint, setSprint] = useState<'Sprint 12' | 'Sprint 13' | 'Sprint 14'>('Sprint 13');
  const [simulatedLogs, setSimulatedLogs] = useState<string[]>([
    'Initializing KPI decoupling engine...',
    'Fetching Jira webhook data...',
    'Calculating Effective Work Days (EWD = 10)...'
  ]);

  const stats = useMemo(() => {
    // Generate dynamic metrics based on inputs
    const baseTarget = sprint === 'Sprint 12' ? 80 : sprint === 'Sprint 13' ? 95 : 110;
    const standardVelocity = sprint === 'Sprint 12' ? 74 : sprint === 'Sprint 13' ? 88 : 92;
    const actualVelocity = Math.round(standardVelocity * velocityMultiplier * focusMultiplier);
    
    // scope creep
    const scopeCreep = Math.max(0, Math.round((12 - focusMultiplier * 10) + (velocityMultiplier > 1.2 ? 5 : 0)));
    // spillovers
    const spillover = Math.max(0, Math.round((baseTarget - actualVelocity) * 0.4 + scopeCreep * 0.5));
    // bug reopen rate
    const bugReopenRate = Math.min(100, Math.max(2, Math.round((20 / velocityMultiplier) - (focusMultiplier * 8))));
    
    // Burn down calculations over 10 days
    const burnDownData = Array.from({ length: 11 }, (_, day) => {
      const remainingPlanned = Math.round(baseTarget - (baseTarget / 10) * day);
      
      // Actual burn down relies on daily focus
      let factor = 1;
      if (day === 3) factor = 0.5; // mid sprint lag
      if (day > 7) factor = 1.6; // end sprint rush
      
      const dailyBurndown = (actualVelocity / 10) * velocityMultiplier * focusMultiplier * factor;
      let remainingActual = Math.round(baseTarget - dailyBurndown * day + (day > 4 ? scopeCreep * 1.5 : 0));
      remainingActual = Math.max(0, remainingActual);
      
      return {
        day,
        planned: remainingPlanned,
        actual: day === 0 ? baseTarget : remainingActual
      };
    });

    return {
      baseTarget,
      actualVelocity,
      scopeCreep,
      spillover,
      bugReopenRate,
      burnDownData
    };
  }, [velocityMultiplier, focusMultiplier, sprint]);

  const addLogMessage = (message: string) => {
    setSimulatedLogs(prev => [...prev.slice(-4), `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  const handleReset = () => {
    setVelocityMultiplier(1.0);
    setFocusMultiplier(1.0);
    addLogMessage('Parameters normalized to baseline (1.0x). KPI engine decoupled.');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="flex flex-col lg:flex-row gap-8 flex-1"
    >
      {/* Parameters Panel */}
      <div className="w-full lg:w-1/3 bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col gap-6">
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-gold" />
            KPI Decoupling Parameters
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Simulate operational variables representing Scrum KPI parameters in the Amasol engine.
          </p>
        </div>

        {/* Sprint Selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-300">Active Sprint Reference</label>
          <div className="grid grid-cols-3 gap-1 bg-[#0b0b0b] p-1 rounded-lg border border-white/10">
            {(['Sprint 12', 'Sprint 13', 'Sprint 14'] as const).map(s => (
              <button
                key={s}
                onClick={() => {
                  setSprint(s);
                  addLogMessage(`Context switched to ${s}. Recalculating velocity.`);
                }}
                className={`py-1.5 text-xs font-medium rounded-md transition-all ${
                  sprint === s 
                    ? 'bg-gold shadow-md text-dark-bg font-bold' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Velocity Multiplier */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-300">
            <span>Dev Velocity Coefficient</span>
            <span className="font-mono text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/20">
              {velocityMultiplier.toFixed(2)}x
            </span>
          </div>
          <input
            type="range"
            min="0.5"
            max="1.8"
            step="0.05"
            value={velocityMultiplier}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setVelocityMultiplier(val);
              if (val > 1.3) addLogMessage('High velocity mode detected. Monitoring for high defect spillovers.');
              else if (val < 0.7) addLogMessage('Low velocity alert: resource bottle-neck simulation.');
            }}
            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-gold"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>Understaffed (0.5x)</span>
            <span>Optimized (1.8x)</span>
          </div>
        </div>

        {/* Focus Multiplier */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-300">
            <span>Team Focus & Workdays</span>
            <span className="font-mono text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/20">
              {focusMultiplier.toFixed(2)}x
            </span>
          </div>
          <input
            type="range"
            min="0.6"
            max="1.4"
            step="0.05"
            value={focusMultiplier}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setFocusMultiplier(val);
              if (val < 0.8) addLogMessage('Scope Creep risk rising due to distracted sprint execution.');
              else if (val > 1.2) addLogMessage('Highly effective sprint alignment; EWD normalization enabled.');
            }}
            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-gold"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>High Creep (0.6x)</span>
            <span>Stable Scope (1.4x)</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-auto pt-4 border-t border-white/10 flex gap-2">
          <button
            onClick={() => {
              addLogMessage('Recalculating changelog-driven bug attribution engine logs...');
              const fileNames = ['api/auth.py', 'ui/sidebar.py', 'logic/scrum_engine.py', 'infra/aws_deploy.tf'];
              const chosen = fileNames[Math.floor(Math.random() * fileNames.length)];
              setTimeout(() => {
                addLogMessage(`DEbugger: Defect attributed to ${chosen} based on git-diff commit hash.`);
              }, 400);
            }}
            className="flex-1 flex items-center justify-center gap-1.5 bg-gold hover:bg-gold-hover text-dark-bg font-bold text-xs py-2 px-3 rounded-lg shadow-md transition-all"
          >
            <Play className="w-3.5 h-3.5" /> Run Bug Attribution
          </button>
          <button
            onClick={handleReset}
            className="p-2 border border-white/10 hover:border-gold/30 hover:bg-gold/5 text-slate-400 rounded-lg transition-all"
            title="Reset Simulation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Analytics & Visualization Canvas */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Metric Cards Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border border-white/10 bg-white/5">
            <span className="text-xs text-slate-400 block">Actual Velocity</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold font-mono text-gold">{stats.actualVelocity}</span>
              <span className="text-xs font-mono text-slate-500">SP</span>
            </div>
          </div>
          
          <div className="p-4 rounded-xl border border-white/10 bg-white/5">
            <span className="text-xs text-slate-400 block">Scope Creep Tasks</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold font-mono text-slate-200">{stats.scopeCreep}</span>
              <span className="text-xs font-mono text-slate-500">Issues</span>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-white/10 bg-white/5">
            <span className="text-xs text-slate-400 block">Spillover Tasks</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold font-mono text-slate-400">{stats.spillover}</span>
              <span className="text-xs font-mono text-slate-500">Issues</span>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-white/10 bg-white/5">
            <span className="text-xs text-slate-400 block">Bug Reopen Rate</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold font-mono text-gold">{stats.bugReopenRate}%</span>
              <span className="text-xs font-mono text-slate-500">Limit</span>
            </div>
          </div>
        </div>

        {/* Burn Down SVG Chart */}
        <div className="bg-[#0b0b0b] border border-white/10 rounded-xl p-5 text-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Sprint Burn-down Chart (10-Day Period)
              </h4>
              <span className="text-[10px] text-slate-500">Live dynamic simulation representing story points</span>
            </div>
            <div className="flex gap-4 text-[10px] font-mono">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 bg-white/20 block"></span> Planned</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 bg-gold block"></span> Simulated Actual</span>
            </div>
          </div>

          {/* SVG Burn Down representation */}
          <div className="relative h-44 w-full">
            <svg className="w-full h-full" viewBox="0 0 500 150" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="20" x2="500" y2="20" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" strokeDasharray="3" />
              <line x1="0" y1="75" x2="500" y2="75" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" strokeDasharray="3" />
              <line x1="0" y1="130" x2="500" y2="130" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" strokeDasharray="3" />

              {/* Planned Line (Standard Diagonal) */}
              <polyline
                fill="none"
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth="2"
                strokeDasharray="4 4"
                points={stats.burnDownData.map((d, i) => `${(i * 50)},${130 - (d.planned / stats.baseTarget) * 110}`).join(' ')}
              />

              {/* Actual Line (Simulated path based on modifiers) */}
              <polyline
                fill="none"
                stroke="#C5A059"
                strokeWidth="3.5"
                points={stats.burnDownData.map((d, i) => `${(i * 50)},${130 - (d.actual / stats.baseTarget) * 110}`).join(' ')}
              />

              {/* Dots on the actual line */}
              {stats.burnDownData.map((d, i) => {
                const cx = i * 50;
                const cy = 130 - (d.actual / stats.baseTarget) * 110;
                return (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="4"
                    fill="#050505"
                    stroke="#C5A059"
                    strokeWidth="1.5"
                  />
                );
              })}
            </svg>
            <div className="absolute bottom-0 left-0 right-0 flex justify-between px-1 text-[9px] font-mono text-slate-500 border-t border-white/15 pt-1">
              <span>Day 0</span>
              <span>Day 2</span>
              <span>Day 4</span>
              <span>Day 6</span>
              <span>Day 8</span>
              <span>Day 10 (End)</span>
            </div>
          </div>
        </div>

        {/* Logs terminal for bug attribution */}
        <div className="bg-[#060606] border border-white/10 rounded-xl p-4 flex-1 font-mono text-xs text-slate-300 shadow-inner flex flex-col justify-between">
          <div>
            <div className="text-[10px] text-gold uppercase tracking-wider mb-2 font-semibold">
              Live Decoupled Changelog Attribution Logging
            </div>
            <div className="space-y-1.5 text-slate-400">
              {simulatedLogs.map((log, idx) => (
                <div key={idx} className="leading-relaxed whitespace-pre-line truncate">
                  <span className="text-gold font-bold">&gt;</span> {log}
                </div>
              ))}
            </div>
          </div>
          <div className="text-[10px] text-slate-600 text-right mt-3 border-t border-white/5 pt-1.5">
            Decoupled Architecture Version 2.4-stable
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ==========================================
   2. CREDIT CARD FRAUD DETECTION ML SIMULATOR
   ========================================== */
function FraudModelSimulation() {
  const [threshold, setThreshold] = useState<number>(0.5);
  const [testCasesCount] = useState<number>(1000); // static total baseline
  
  // Math formulation to calculate Confusion Matrix variables on decision boundary shift
  const metrics = useMemo(() => {
    // Normal distributions parameters representing Real Fraud (positive) and Legit (negative) score
    // Fraud average score = 0.75, Legit average score = 0.3
    const totalFraud = 120; // 12% fraud rate
    const totalLegit = testCasesCount - totalFraud;

    // Normal approximation function
    const getCDF = (x: number, mean: number, std: number) => {
      // Simple error function approximation
      const t = (x - mean) / std;
      return 1 / (1 + Math.exp(-1.6 * t));
    };

    // False negatives / True Positives (for Fraud cases)
    // score distribution: mean=0.72, std=0.15
    const fn_rate = getCDF(threshold, 0.72, 0.15);
    const tp = Math.round(totalFraud * (1 - fn_rate));
    const fn = totalFraud - tp;

    // False positives / True Negatives (for Legit cases)
    // score distribution: mean=0.28, std=0.16
    const tn_rate = getCDF(threshold, 0.28, 0.16);
    const tn = Math.round(totalLegit * tn_rate);
    const fp = totalLegit - tn;

    // Precision, Recall, F1
    const precision = tp + fp > 0 ? (tp / (tp + fp)) * 100 : 0;
    const recall = tp + fn > 0 ? (tp / (tp + fn)) * 100 : 0;
    const f1 = precision + recall > 0 ? 2 * (precision * recall) / (precision + recall) : 0;
    const accuracy = (tp + tn) / testCasesCount * 100;

    // Reduction in False Positives compared to threshold 0.5 baseline
    // Baseline fp at threshold 0.5 is approx 110. Feature engineering reduces FP by ~16%
    const baselineFP = 110;
    const fpSavings = threshold >= 0.5 ? Math.round(((baselineFP - fp) / baselineFP) * 16) : 0;

    return {
      tp,
      fp,
      tn,
      fn,
      precision: parseFloat(precision.toFixed(1)),
      recall: parseFloat(recall.toFixed(1)),
      f1: parseFloat(f1.toFixed(1)),
      accuracy: parseFloat(accuracy.toFixed(1)),
      fpSavings
    };
  }, [threshold, testCasesCount]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="flex flex-col lg:flex-row gap-8 flex-1"
    >
      {/* Parameters Panel */}
      <div className="w-full lg:w-1/3 bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col gap-6">
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-gold" />
            Logistic Regression Playground
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Tune the transaction risk decision boundary and study the precision-recall trade-offs.
          </p>
        </div>

        {/* Threshold Slider */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-300">
            <span>Decision Threshold (α)</span>
            <span className="font-mono text-gold bg-gold/10 px-2.5 py-1 rounded border border-gold/20 text-sm">
              {threshold.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min="0.10"
            max="0.90"
            step="0.02"
            value={threshold}
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
            className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-gold"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>Lenient Risk (0.10)</span>
            <span>Balanced (0.50)</span>
            <span>Aggressive Risk (0.90)</span>
          </div>
        </div>

        {/* Model Insights Alert */}
        <div className="bg-white/5 rounded-xl p-4 border border-white/10 text-xs text-slate-400 flex flex-col gap-2.5">
          <div className="font-semibold text-slate-200 flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-gold" />
            Decision Border Insights
          </div>
          {threshold < 0.35 && (
            <p className="leading-relaxed">
              <strong className="text-gold">Low Threshold:</strong> Model flags almost any suspicious activity. 
              <span className="text-gold font-semibold block mt-1">✓ High Recall (catches all fraud)</span>
              <span className="text-slate-400 font-semibold block">✗ High False Positives (customer friction)</span>
            </p>
          )}
          {threshold >= 0.35 && threshold <= 0.65 && (
            <p className="leading-relaxed">
              <strong className="text-gold">Optimal Balance:</strong> Balanced precision and recall. Combines custom 
              feature engineering and normalization to curb false-positive triggers safely by <span className="text-gold font-semibold">16%</span>.
            </p>
          )}
          {threshold > 0.65 && (
            <p className="leading-relaxed">
              <strong className="text-gold">High Threshold:</strong> Model is very conservative, flagging only absolute certainties.
              <span className="text-gold font-semibold block mt-1">✓ Perfect Precision (no false alerts)</span>
              <span className="text-slate-400 font-semibold block">✗ Poor Recall (misses sophisticated fraud)</span>
            </p>
          )}
        </div>

        {/* Performance Target Indicator */}
        <div className="bg-gradient-to-br from-[#0c0c0c] to-[#141414] text-white rounded-xl p-4 border border-white/10 shadow-sm">
          <span className="text-[10px] text-gold font-mono tracking-widest uppercase block">Fine-Tuned Accuracy</span>
          <div className="text-3xl font-black font-mono tracking-tight mt-1 text-white">
            {metrics.accuracy}%
          </div>
          <p className="text-[10px] text-slate-400 mt-1.5 leading-relaxed">
            Optimized baseline achieves 87% detection accuracy on standard evaluation datasets through customized ensemble learning models.
          </p>
        </div>
      </div>

      {/* Confusion Matrix & ROC Output */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Model Metrics */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-white/10 bg-white/5 text-center">
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">Precision</span>
            <div className="text-2xl font-black font-mono mt-1 text-gold">{metrics.precision}%</div>
            <span className="text-[9px] text-slate-500">Hits were true fraud</span>
          </div>
          
          <div className="p-4 rounded-xl border border-white/10 bg-white/5 text-center">
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">Recall / Sensitivity</span>
            <div className="text-2xl font-black font-mono mt-1 text-gold">{metrics.recall}%</div>
            <span className="text-[9px] text-slate-500">Total fraud captured</span>
          </div>

          <div className="p-4 rounded-xl border border-white/10 bg-white/5 text-center">
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">F1-Score</span>
            <div className="text-2xl font-black font-mono mt-1 text-gold">{metrics.f1}%</div>
            <span className="text-[9px] text-slate-500">Harmonic mean balance</span>
          </div>
        </div>

        {/* Confusion Matrix Section */}
        <div className="border border-white/10 rounded-xl p-5 bg-card-dark shadow-sm">
          <h4 className="text-xs font-semibold tracking-wider text-slate-300 uppercase mb-4 flex items-center justify-between">
            <span>Confusion Matrix Simulation ({testCasesCount} Test Cases)</span>
            {metrics.fpSavings > 0 && (
              <span className="text-[10px] bg-gold/10 text-gold font-semibold px-2.5 py-0.5 rounded-full border border-gold/20 animate-pulse">
                Feature reduction: +{metrics.fpSavings}% FP saved
              </span>
            )}
          </h4>

          {/* Matrix Grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Real Fraud Prediction Box */}
            <div className="grid grid-cols-2 gap-2">
              <div className="p-4 rounded-xl bg-gold/5 border border-gold/10 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-gold uppercase tracking-wider block">True Positive (TP)</span>
                  <p className="text-[10px] text-slate-400 leading-tight mt-1">Successfully caught fraud transaction.</p>
                </div>
                <div className="text-3xl font-extrabold font-mono text-gold mt-3">{metrics.tp}</div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block">False Negative (FN)</span>
                  <p className="text-[10px] text-slate-400 leading-tight mt-1">Missed fraud; transactions went through.</p>
                </div>
                <div className="text-3xl font-extrabold font-mono text-slate-400 mt-3">{metrics.fn}</div>
              </div>
            </div>

            {/* Real Legit Prediction Box */}
            <div className="grid grid-cols-2 gap-2">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block">False Positive (FP)</span>
                  <p className="text-[10px] text-slate-400 leading-tight mt-1">False alarm; legitimate customer declined.</p>
                </div>
                <div className="text-3xl font-extrabold font-mono text-slate-400 mt-3">{metrics.fp}</div>
              </div>

              <div className="p-4 rounded-xl bg-gold/15 border border-gold/30 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-gold uppercase tracking-wider block">True Negative (TN)</span>
                  <p className="text-[10px] text-slate-400 leading-tight mt-1">Cleared legit actions flawlessly.</p>
                </div>
                <div className="text-3xl font-extrabold font-mono text-gold mt-3">{metrics.tn}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature engineering contribution card */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex gap-3.5 items-start">
          <Database className="w-5 h-5 text-gold mt-0.5 shrink-0" />
          <div className="text-xs text-slate-400">
            <h5 className="font-semibold text-slate-200 mb-1">Feature Engineering Advantage</h5>
            By integrating advanced aggregations, historical customer spend volatility, and billing location inconsistency scores, 
            the fine-tuned model manages to suppress false positive alerts by <strong className="text-gold font-semibold">16%</strong> without degrading model recall.
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ==========================================
   3. CUSTOMER INSIGHTS & SHIPPING ANALYTICS
   ========================================== */
function InsightsSimulation() {
  const [insightType, setInsightType] = useState<'customer' | 'shipping'>('customer');
  const [segmentBy, setSegmentBy] = useState<'Age' | 'Category' | 'Region'>('Age');
  const [shippingMonth, setShippingMonth] = useState<'Oct' | 'Nov' | 'Dec'>('Nov');

  // Customer segmentation data
  const customerSegments = useMemo(() => {
    if (segmentBy === 'Age') {
      return [
        { name: '18-25', percent: 22, customers: 1250, revenue: '$45,000', color: 'bg-indigo-500' },
        { name: '26-40', percent: 48, customers: 2800, revenue: '$142,000', color: 'bg-emerald-500' },
        { name: '41-60', percent: 20, customers: 1100, revenue: '$68,000', color: 'bg-amber-500' },
        { name: '60+', percent: 10, customers: 550, revenue: '$25,000', color: 'bg-rose-500' }
      ];
    } else if (segmentBy === 'Category') {
      return [
        { name: 'Electronics', percent: 35, customers: 1850, revenue: '$105,000', color: 'bg-indigo-500' },
        { name: 'Home & Kitchen', percent: 28, customers: 1500, revenue: '$72,000', color: 'bg-emerald-500' },
        { name: 'Apparel', percent: 25, customers: 1600, revenue: '$61,000', color: 'bg-amber-500' },
        { name: 'Fitness & Sports', percent: 12, customers: 750, revenue: '$42,000', color: 'bg-rose-500' }
      ];
    } else {
      return [
        { name: 'North America', percent: 42, customers: 2350, revenue: '$118,000', color: 'bg-indigo-500' },
        { name: 'Europe', percent: 28, customers: 1550, revenue: '$78,000', color: 'bg-emerald-500' },
        { name: 'Asia Pacific', percent: 20, customers: 1200, revenue: '$62,000', color: 'bg-amber-500' },
        { name: 'Latin America', percent: 10, customers: 600, revenue: '$22,000', color: 'bg-rose-500' }
      ];
    }
  }, [segmentBy]);

  // Shipping dynamic stats
  const shippingStats = useMemo(() => {
    const factor = shippingMonth === 'Oct' ? 0.9 : shippingMonth === 'Nov' ? 1.3 : 1.6; // Nov/Dec peak seasonal load
    return {
      outstandingInvoices: Math.round(180 * factor),
      averageDelayDays: parseFloat((2.1 * factor).toFixed(1)),
      highPriorityEscalations: Math.round(14 * factor),
      onTimeDeliveryRate: parseFloat((99.2 - factor * 1.5).toFixed(1)),
      countryData: [
        { name: 'United States', volume: Math.round(850 * factor), onTime: parseFloat((99.4 - factor * 0.8).toFixed(1)) },
        { name: 'United Kingdom', volume: Math.round(340 * factor), onTime: parseFloat((98.9 - factor * 1.2).toFixed(1)) },
        { name: 'Canada', volume: Math.round(210 * factor), onTime: parseFloat((99.1 - factor * 0.6).toFixed(1)) },
        { name: 'Germany', volume: Math.round(150 * factor), onTime: parseFloat((98.5 - factor * 1.4).toFixed(1)) }
      ]
    };
  }, [shippingMonth]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="flex flex-col lg:flex-row gap-8 flex-1"
    >
      {/* Parameters Panel */}
      <div className="w-full lg:w-1/3 bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col gap-6">
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-gold" />
            Operations Insight Router
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Toggle between corporate datasets to explore deep aggregated customer insights & shipping metrics.
          </p>
        </div>

        {/* Dataset Toggle */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-300">Database Context</label>
          <div className="grid grid-cols-2 gap-1 bg-[#0b0b0b] p-1 rounded-lg border border-white/10">
            <button
              onClick={() => setInsightType('customer')}
              className={`py-1.5 text-xs font-medium rounded-md transition-all ${
                insightType === 'customer' 
                  ? 'bg-gold shadow-md text-dark-bg font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Customer Insights (SQL)
            </button>
            <button
              onClick={() => setInsightType('shipping')}
              className={`py-1.5 text-xs font-medium rounded-md transition-all ${
                insightType === 'shipping' 
                  ? 'bg-gold shadow-md text-dark-bg font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Amazon Shipping (Tableau)
            </button>
          </div>
        </div>

        {/* Context-specific parameter controls */}
        {insightType === 'customer' ? (
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold text-slate-300">Group Segmentation Dimension</label>
            <div className="grid grid-cols-3 gap-1 bg-[#0b0b0b] p-1 rounded-lg border border-white/10">
              {(['Age', 'Category', 'Region'] as const).map(dim => (
                <button
                  key={dim}
                  onClick={() => setSegmentBy(dim)}
                  className={`py-1.5 text-xs font-medium rounded-md transition-all ${
                    segmentBy === dim 
                      ? 'bg-gold shadow-md text-dark-bg font-bold' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {dim}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mt-2">
              <strong className="text-gold font-semibold">Analytical Strategy:</strong> Aggregating SQL metrics across high-cardinality values allows optimization of localized product targeting campaigns.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-300">Shipping Month Reference</label>
              <div className="grid grid-cols-3 gap-1 bg-[#0b0b0b] p-1 rounded-lg border border-white/10">
                {(['Oct', 'Nov', 'Dec'] as const).map(mon => (
                  <button
                    key={mon}
                    onClick={() => setShippingMonth(mon)}
                    className={`py-1.5 text-xs font-medium rounded-md transition-all ${
                      shippingMonth === mon 
                        ? 'bg-gold shadow-md text-dark-bg font-bold' 
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {mon === 'Oct' ? 'Oct (Normal)' : mon === 'Nov' ? 'Nov (Peak)' : 'Dec (Holiday)'}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-gold font-semibold">Seasonal Impact:</strong> During holiday shipping periods, logistical operations handle up to <strong className="text-gold">1.6x baseline loads</strong>, degrading on-time delivery percentages.
            </p>
          </div>
        )}

        {/* Analytics Tip */}
        <div className="mt-auto bg-white/5 border border-white/10 p-4 rounded-xl flex gap-2">
          <Sparkles className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
          <p className="text-[10px] text-slate-400 leading-relaxed">
            Data insights were extracted using advanced window functions and simulated inside modular Tableau dashboards for optimized executive alignment.
          </p>
        </div>
      </div>

      {/* Analytics Render canvas */}
      <div className="flex-1 flex flex-col gap-6 justify-center">
        {insightType === 'customer' ? (
          /* SQL Customer Insights View */
          <div className="space-y-6">
            <div className="border border-white/10 rounded-xl p-5 bg-card-dark shadow-sm">
              <h4 className="text-xs font-bold tracking-wider text-slate-300 uppercase mb-4 flex items-center justify-between">
                <span>SQL Demographic Cohort Output ({segmentBy})</span>
                <span className="text-[10px] font-mono text-slate-500">SELECT SUM(revenue) GROUP BY cohort</span>
              </h4>

              {/* Custom/Bar Chart representation */}
              <div className="space-y-4">
                {customerSegments.map((seg, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-medium">
                      <span className="text-slate-200 font-bold">{seg.name}</span>
                      <div className="flex gap-4 text-slate-400 text-[11px]">
                        <span>{seg.customers} Customers</span>
                        <span className="font-semibold text-gold">{seg.revenue} Rev</span>
                      </div>
                    </div>
                    
                    {/* Progress Bar representation */}
                    <div className="h-5 w-full bg-white/10 rounded-lg overflow-hidden flex items-center relative">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${seg.percent}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className={`h-full ${seg.color} rounded-lg`}
                      />
                      <span className="absolute right-2 text-[10px] font-bold text-slate-200">
                        {seg.percent}% share
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Aggregation Insights block */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <span className="text-[10px] font-bold text-gold uppercase tracking-widest block">Primary Market Target</span>
                <p className="text-sm font-bold text-slate-200 mt-1">
                  {segmentBy === 'Age' ? 'Young Adults & Professionals (26-40)' : segmentBy === 'Category' ? 'Electronics Division' : 'North America Region'}
                </p>
                <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                  Represents the highest purchase density and average transaction metrics.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <span className="text-[10px] font-bold text-gold uppercase tracking-widest block">Optimization Vector</span>
                <p className="text-sm font-bold text-slate-200 mt-1">
                  Cohort Personalized Retargeting
                </p>
                <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                  Align marketing spend directly into high margin categories with specific age demographics.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Amazon Shipping Logistical Tableau View */
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Outstanding Orders</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl font-bold font-mono text-slate-200">{shippingStats.outstandingInvoices}</span>
                  <span className="text-[10px] text-slate-500">/day</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Average Delay</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl font-bold font-mono text-gold">{shippingStats.averageDelayDays}</span>
                  <span className="text-[10px] text-slate-500">Days</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">High Escalations</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl font-bold font-mono text-slate-300">{shippingStats.highPriorityEscalations}</span>
                  <span className="text-[10px] text-slate-500">TAT</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">On-Time SLA</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl font-bold font-mono text-gold">{shippingStats.onTimeDeliveryRate}%</span>
                </div>
              </div>
            </div>

            {/* Geographical Shipping Stats */}
            <div className="border border-white/10 rounded-xl p-5 bg-card-dark shadow-sm">
              <h4 className="text-xs font-bold tracking-wider text-slate-300 uppercase mb-4 flex items-center justify-between">
                <span>Country Logistical Efficiency Metrics ({shippingMonth})</span>
                <span className="text-[10px] font-mono text-slate-500">Source: Tableau Warehouse Hub</span>
              </h4>

              <div className="space-y-4">
                {shippingStats.countryData.map((data, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2 border-b border-white/5 last:border-none">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-gold" />
                      <span className="text-xs font-semibold text-slate-200">{data.name}</span>
                    </div>
                    <div className="flex items-center gap-8 text-xs font-mono">
                      <div>
                        <span className="text-slate-500 text-[10px] uppercase block">Daily Vol</span>
                        <span className="font-bold text-slate-300">{data.volume}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-500 text-[10px] uppercase block">On-time SLA</span>
                        <span className="font-bold text-gold">{data.onTime}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
