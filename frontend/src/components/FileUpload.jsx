import React, { useCallback, useState } from 'react';
import { UploadCloud, File, AlertCircle, Loader2, X, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

const FileUpload = ({ onUploadSuccess }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setIsDragging(true);
    else if (e.type === 'dragleave') setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) handleFileSelected(e.dataTransfer.files[0]);
  }, []);

  const handleFileSelected = (selectedFile) => {
    setError('');
    const validExtensions = ['.pdf', '.png', '.jpg', '.jpeg', '.txt', '.csv', '.xls', '.xlsx'];
    const extension = '.' + selectedFile.name.split('.').pop().toLowerCase();

    if (!validExtensions.includes(extension)) {
      setError('Invalid format. Please use PDF, Images, or Sheets.');
      return;
    }
    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:5000/api/upload', formData);
      onUploadSuccess(response.data.data);
      setFile(null);
      if (document.getElementById('file-upload')) {
        document.getElementById('file-upload').value = '';
      }
    } catch (err) {
      setError('Neural extraction failed. Check backend connectivity.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-1">
      {/* Container with glowing border effect */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative flex flex-col items-center justify-center w-full h-72 rounded-[2rem] transition-all duration-500 border-2 border-dashed overflow-hidden shadow-2xl ${isDragging
            ? 'border-emerald-400 bg-emerald-500/10 scale-[1.02] shadow-emerald-500/20'
            : 'border-slate-700 bg-slate-900/80 hover:border-emerald-500/50 hover:bg-slate-800/80 shadow-black'
          }`}
      >
        <input
          id="file-upload"
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
          onChange={(e) => e.target.files?.[0] && handleFileSelected(e.target.files[0])}
          disabled={isUploading}
          accept=".pdf,.png,.jpg,.jpeg,.txt,.csv,.xlsx,.xls"
        />

        {/* Content Overlay */}
        <div className="flex flex-col items-center justify-center p-8 text-center pointer-events-none z-10">
          {isUploading ? (
            <div className="flex flex-col items-center animate-pulse">
              <div className="relative mb-6">
                <Loader2 className="w-16 h-16 text-emerald-400 animate-spin" />
                <div className="absolute inset-0 blur-lg bg-emerald-400/30 animate-pulse"></div>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">AI Neural Scan...</h3>
              <p className="text-slate-400 text-sm mt-2 font-medium">Normalizing unstructured record data</p>
            </div>
          ) : file ? (
            <div className="flex flex-col items-center animate-in zoom-in-95 duration-500">
              <div className="bg-emerald-500/20 p-5 rounded-3xl mb-4 border border-emerald-500/30">
                <CheckCircle2 className="w-12 h-12 text-emerald-400" />
              </div>
              <p className="text-lg font-bold text-white max-w-[280px] truncate px-2">{file.name}</p>
              <div className="flex items-center gap-3 mt-3">
                <span className="px-3 py-1 bg-slate-800 text-emerald-400 rounded-full text-xs font-black tracking-widest border border-slate-700">
                  {(file.size / 1024).toFixed(1)} KB
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); setFile(null); }}
                  className="pointer-events-auto text-rose-400 hover:text-rose-300 text-xs font-bold uppercase tracking-tighter"
                >
                  Remove
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center group">
              <div className="p-5 bg-slate-800 rounded-[2rem] shadow-inner mb-6 transition-transform group-hover:scale-110 duration-500 border border-slate-700">
                <UploadCloud className="w-12 h-12 text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              </div>
              <p className="text-xl text-white font-extrabold tracking-tight">
                Drop Intelligence <span className="text-emerald-500">Logs</span>
              </p>
              <p className="text-slate-500 text-xs mt-3 font-bold uppercase tracking-[0.2em]">
                Secure PII-Ready Ingestion
              </p>
            </div>
          )}
        </div>

        {/* Decorative corner accents */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-slate-600 rounded-tl-md"></div>
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-slate-600 rounded-br-md"></div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-6 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-2xl flex items-center gap-4 text-sm font-bold animate-in slide-in-from-top-4">
          <AlertCircle className="w-6 h-6 shrink-0" />
          <p className="leading-tight">{error}</p>
        </div>
      )}

      {/* Action Button */}
      {file && !isUploading && (
        <div className="mt-8 flex justify-center animate-in fade-in slide-in-from-bottom-4">
          <button
            onClick={handleUpload}
            className="group relative px-10 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] hover:-translate-y-1 overflow-hidden uppercase tracking-widest text-xs"
          >
            <span className="relative z-10">Initialize Extraction</span>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
          </button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;