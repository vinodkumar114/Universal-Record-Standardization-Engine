import React from 'react';
import Papa from 'papaparse';
import { jsPDF } from 'jspdf';
import {
  FileText, Download, CheckCircle2,
  User, Calendar, MapPin,
  Activity, ArrowDownToLine, FileJson, Sparkles,
  Layers
} from 'lucide-react';

const RecordTable = ({ records }) => {
  if (!records || records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 animate-in fade-in zoom-in-95 duration-1000">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full animate-pulse" />
          <div className="relative bg-slate-900 p-8 rounded-[2.5rem] border border-slate-700 shadow-2xl">
            <Layers className="w-16 h-16 text-slate-500" />
          </div>
        </div>
        <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase mb-2">Awaiting Intelligence</h3>
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em] opacity-80">
          Neural link active. Upload records to begin.
        </p>
      </div>
    );
  }

  const handleExportCSV = () => {
    const csv = Papa.unparse(records);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'intelligence_standard.csv');
    link.click();
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.text('UNIVERSAL RECORD STANDARDIZATION ENGINE', 14, 20);
    doc.save("intelligence_report.pdf");
  };

  return (
    <div className="w-full flex flex-col space-y-8 animate-in slide-in-from-right-12 duration-1000">

      {/* Header Controls: Re-styled as a floating command bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white/40 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white shadow-2xl shadow-slate-900/5">
        <div className="flex items-center gap-5">
          <div className="p-4 bg-slate-900 rounded-3xl shadow-xl shadow-emerald-500/20">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none">
              Standardized <span className="text-primary-600">Output</span>
            </h3>
            <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-[0.4em] mt-2 italic">
              {records.length} Verified Neural Extractions
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <button onClick={handleExportCSV} className="group flex items-center gap-3 px-6 py-3 bg-white text-slate-900 border border-slate-200 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:border-primary-500 transition-all shadow-sm active:scale-95">
            <FileJson className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" /> CSV
          </button>
          <button onClick={handleExportPDF} className="group flex items-center gap-3 px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl active:scale-95">
            <ArrowDownToLine className="w-4 h-4 text-emerald-400 group-hover:translate-y-0.5 transition-transform" /> PDF
          </button>
        </div>
      </div>

      {/* Main Data Feed */}
      <div className="overflow-hidden rounded-[3rem] border border-white bg-white/30 backdrop-blur-3xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.06)]">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200/40">
            <thead className="bg-slate-900/5">
              <tr>
                <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] w-1/4">Metadata Matrix</th>
                <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] w-3/4 text-center">Standardized Analysis Narrative</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/50">
              {records.map((record, idx) => (
                <tr key={idx} className="hover:bg-emerald-500/[0.01] transition-colors group">

                  {/* Left Column: Subject Profile */}
                  <td className="px-8 py-10 align-top border-r border-slate-100/30 space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100">
                        <User className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="font-extrabold text-slate-900 text-lg tracking-tighter">{record.Name}</span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-slate-500 text-[11px] font-bold uppercase tracking-tighter">
                        <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                        {record.Date}
                      </div>
                      <div className="inline-flex items-center px-3 py-1.5 rounded-xl text-[9px] font-black bg-slate-900 text-white uppercase tracking-widest">
                        <Activity className="w-3 h-3 mr-2 text-emerald-400" /> {record.CaseType}
                      </div>
                    </div>
                  </td>

                  {/* Right Column: AI Analysis */}
                  <td className="px-10 py-10 align-top bg-white/10 relative">
                    <div className="flex flex-col gap-5">
                      {/* Geographical Tag */}
                      <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] bg-white/50 w-fit px-3 py-1 rounded-lg border border-white shadow-sm">
                        <MapPin className="w-3.5 h-3.5 text-rose-500" />
                        {record.Location}
                      </div>

                      {/* Horizontal Narrative Block */}
                      <div className="relative p-6 bg-white/60 rounded-[2rem] border border-white shadow-xl shadow-slate-900/[0.02] group-hover:-translate-y-1 group-hover:shadow-emerald-500/5 transition-all duration-500">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-1.5 bg-emerald-100 rounded-lg">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                          </div>
                          <span className="text-[10px] font-black text-emerald-700 uppercase tracking-[0.3em]">Engine Summary</span>
                        </div>
                        <p className="text-[14px] text-slate-700 leading-relaxed font-medium italic border-l-4 border-emerald-500/20 pl-6 py-1">
                          "{record.Remarks}"
                        </p>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-center text-[9px] font-bold text-slate-300 uppercase tracking-[0.6em] pt-4">
        &copy; Intelligence Normalization Protocol 2026
      </p>
    </div>
  );
};

export default RecordTable;