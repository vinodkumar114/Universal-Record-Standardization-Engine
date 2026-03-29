import React, { useState, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import RecordTable from './components/RecordTable';
import { Shield, Cpu, Activity, Database, Zap } from 'lucide-react';

function App() {
  const [records, setRecords] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  // Effect to detect scroll and update header glass intensity
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleUploadSuccess = (newRecord) => {
    setRecords(prev => [newRecord, ...prev]);
  };

  return (
    <div className="min-h-screen font-sans relative overflow-x-hidden selection:bg-primary-500/30">

      {/* 1. DYNAMIC BACKGROUND ELEMENTS (The "Wow" Factor) */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-indigo-500/10 rounded-full blur-[120px]"></div>
      </div>

      {/* 2. ADAPTIVE PREMIUM HEADER */}
      <header className={`sticky top-0 z-50 transition-all duration-500 border-b ${scrolled
        ? 'bg-white/70 backdrop-blur-2xl py-3 border-white/40 shadow-xl shadow-slate-900/5'
        : 'bg-transparent py-5 border-transparent'
        }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 group cursor-default">
            <div className="bg-slate-950 p-2.5 rounded-2xl shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-all duration-500">
              <Shield className="w-6 h-6 text-primary-500" />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tighter leading-none">
                UNIVERSAL <span className="text-primary-600 italic">RECORD</span>
              </h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mt-1">
                Standardization Engine
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-white/40 border border-white/60 rounded-xl shadow-sm backdrop-blur-md">
              <Cpu className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Neural Cluster Active</span>
            </div>
            <div className="flex items-center gap-3 bg-slate-900 px-4 py-2 rounded-xl shadow-lg">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Secure Node</span>
            </div>
          </div>
        </div>
      </header>

      {/* 3. MAIN CONTENT GRID */}
      <main className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* LEFT COLUMN: Data Ingestion */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
            <div className="glass-panel p-10 shadow-2xl relative overflow-hidden group">
              {/* Subtle light streak animation */}
              <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] group-hover:left-full transition-all duration-1000 ease-in-out pointer-events-none"></div>

              <div className="mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg mb-6 border border-emerald-100 shadow-inner">
                  <Zap className="w-3 h-3 fill-current" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Real-time Ingestion</span>
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter leading-[0.9]">
                  Input <span className="text-primary-600 underline decoration-primary-200">Processing</span>
                </h2>
                <p className="text-slate-500 font-medium leading-relaxed text-sm">
                  Upload raw intelligence logs. Our engine unifies heterogeneous records into a high-fidelity standardized format automatically.
                </p>
              </div>

              <FileUpload onUploadSuccess={handleUploadSuccess} />

              <div className="mt-10 pt-8 border-t border-slate-200/50">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Supported Matrix</h4>
                <div className="grid grid-cols-2 gap-3">
                  {['PDF / OCR', 'IMG / Neural', 'Excel / Data', 'Flat Text'].map(fmt => (
                    <div key={fmt} className="flex items-center gap-2 px-3 py-2 bg-white/40 border border-white rounded-xl text-[10px] font-bold text-slate-600 uppercase tracking-tighter shadow-sm transition-hover hover:bg-white hover:border-primary-300">
                      <Database className="w-3 h-3 text-primary-500" />
                      {fmt}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Output Feed */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* High-end gradient border effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-white via-primary-300 to-indigo-300 rounded-[2.6rem] opacity-30 shadow-xl"></div>

              <div className="relative glass-panel p-8 min-h-[650px] shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-slate-900 rounded-2xl shadow-lg">
                      <Activity className="w-5 h-5 text-primary-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-900 tracking-tight uppercase leading-none">Live Stream</h3>
                      <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Intelligence Feed</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100 uppercase tracking-widest">
                      Sync Active
                    </span>
                  </div>
                </div>

                <RecordTable records={records} />
              </div>
            </div>
          </div>

        </div>

        <div className="relative w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent my-24 opacity-50">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-8 py-2 bg-white border border-slate-100 rounded-full shadow-sm">
            <Shield className="w-4 h-4 text-primary-500" />
          </div>
        </div>

        <footer className="pb-16 text-center">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.8em] animate-pulse">
            Universal Record Standardization Engine // System Terminal 2026
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;