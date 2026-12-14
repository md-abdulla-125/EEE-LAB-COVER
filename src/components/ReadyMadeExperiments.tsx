import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  AlertCircle,
  Download,
  Eye,
  FileText,
  FileSpreadsheet,
  Layers,
  Search,
  X,
} from 'lucide-react';
import { READY_MADE_EXPERIMENTS, ReadyMadeExperiment } from '../data/readyMadeExperiments';
import {
  combineCoverAndReadyMadePdf,
  downloadReadyMadePdf,
  exportReadyMadeDocx,
} from '../utils/expReportDocxExport';

interface ReadyMadeExperimentsProps {
  compact?: boolean;
  onGetLabCoverPdf?: (exp: ReadyMadeExperiment) => Promise<Blob | null>;
  onOpenFullSection?: () => void;
}

export const ReadyMadeExperiments: React.FC<ReadyMadeExperimentsProps> = ({
  compact = false,
  onGetLabCoverPdf,
  onOpenFullSection,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [previewExp, setPreviewExp] = useState<ReadyMadeExperiment | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const filteredExperiments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return READY_MADE_EXPERIMENTS;
    return READY_MADE_EXPERIMENTS.filter(
      (exp) =>
        `exp ${exp.expNo}`.includes(q) ||
        exp.expNo.includes(q) ||
        exp.title.toLowerCase().includes(q) ||
        exp.summary.toLowerCase().includes(q) ||
        exp.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const showStatus = (type: 'success' | 'error', text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => {
      setStatusMessage((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  };

  const handleDownloadPdf = async (exp: ReadyMadeExperiment) => {
    const key = `pdf-${exp.expNo}`;
    try {
      setBusyKey(key);
      await downloadReadyMadePdf(exp);
      showStatus('success', `Exp ${exp.expNo} PDF downloaded (${exp.pdfFileName}).`);
    } catch (err) {
      console.error('Ready-made PDF download failed:', err);
      showStatus('error', `Failed to download Exp ${exp.expNo} PDF. Please try again.`);
    } finally {
      setBusyKey(null);
    }
  };

  const handleDownloadDocx = async (exp: ReadyMadeExperiment) => {
    const key = `docx-${exp.expNo}`;
    try {
      setBusyKey(key);
      await exportReadyMadeDocx(exp);
      showStatus('success', `Exp ${exp.expNo} Word (.docx) generated and downloaded.`);
    } catch (err) {
      console.error('Ready-made DOCX export failed:', err);
      showStatus('error', `Failed to generate Exp ${exp.expNo} Word document.`);
    } finally {
      setBusyKey(null);
    }
  };

  const handleDownloadWithCover = async (exp: ReadyMadeExperiment) => {
    if (!onGetLabCoverPdf) return;
    const key = `cover-${exp.expNo}`;
    try {
      setBusyKey(key);
      const coverBlob = await onGetLabCoverPdf(exp);
      if (!coverBlob) {
        showStatus('error', 'Could not generate cover page PDF.');
        return;
      }
      await combineCoverAndReadyMadePdf(coverBlob, exp);
      showStatus('success', `Exp ${exp.expNo} merged with your Lab Cover page and downloaded!`);
    } catch (err) {
      console.error('Merge with cover failed:', err);
      showStatus('error', `Failed to combine Lab Cover with Exp ${exp.expNo}.`);
    } finally {
      setBusyKey(null);
    }
  };

  return (
    <section
      aria-label="Ready-Made EEE 102 Experiment Reports"
      className={compact ? 'mt-8 pt-6 border-t border-[#FFE4B5]' : 'max-w-6xl mx-auto space-y-6'}
    >
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#FFE4B5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#FFF1D1] text-[#DF301C] shrink-0">
            <BookMarked className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {compact
                ? 'Ready-Made EEE 102 Experiment Reports (Exp 02 – Exp 10)'
                : '8. Ready-Made EEE 102 Lab Experiments (PDF & DOC)'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Download complete ready-made lab reports for Experiments 02–10 in crisp PDF or editable Microsoft Word (.docx) format.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter Exp 02–10..."
              className="w-full sm:w-52 pl-9 pr-3 py-2 text-[16px] sm:text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#00B7CD] bg-white text-slate-800"
            />
          </div>
          {compact && onOpenFullSection && (
            <button
              type="button"
              onClick={onOpenFullSection}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#FFF1D1] text-[#DF301C] hover:bg-[#FFE4B5] transition whitespace-nowrap"
            >
              Open Full Library
            </button>
          )}
        </div>
      </div>

      {/* Inline Status Feedback */}
      {statusMessage && (
        <div
          className={`mt-4 p-3.5 rounded-xl flex items-center gap-2.5 text-xs font-medium ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Cards Grid */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExperiments.map((exp) => {
          const isPdfBusy = busyKey === `pdf-${exp.expNo}`;
          const isDocxBusy = busyKey === `docx-${exp.expNo}`;
          const isCoverBusy = busyKey === `cover-${exp.expNo}`;

          return (
            <div
              key={exp.expNo}
              className="bg-white rounded-2xl border border-[#FFE4B5] p-4 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold bg-[#FFF1D1] text-[#DF301C]">
                    EXP {exp.expNo} • {exp.courseCode}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {exp.pages} pages
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {exp.title}
                </h3>
              </div>

              <div className="pt-2.5 border-t border-slate-100 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(exp)}
                    disabled={busyKey !== null}
                    className="py-2 px-3 rounded-xl bg-[#DF301C] hover:bg-[#C72412] active:bg-[#B01F0E] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 disabled:opacity-50 min-h-[38px]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span>{isPdfBusy ? 'Saving...' : 'PDF'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadDocx(exp)}
                    disabled={busyKey !== null}
                    className="py-2 px-3 rounded-xl bg-[#00B7CD] hover:bg-[#009CB0] active:bg-[#008699] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 disabled:opacity-50 min-h-[38px]"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>{isDocxBusy ? 'Building...' : 'DOC (.docx)'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewExp(exp)}
                    className="flex-1 py-1.5 px-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-semibold transition flex items-center justify-center gap-1.5 min-h-[34px]"
                  >
                    <Eye className="w-3.5 h-3.5 text-slate-500" />
                    <span>Preview PDF</span>
                  </button>

                  {onGetLabCoverPdf && (
                    <button
                      type="button"
                      onClick={() => handleDownloadWithCover(exp)}
                      disabled={busyKey !== null}
                      title="Attach your current EEE Lab Cover -102 page in front of this experiment PDF"
                      className="flex-1 py-1.5 px-2.5 rounded-lg border border-[#FFE4B5] bg-[#FFF1D1]/50 hover:bg-[#FFF1D1] text-[#DF301C] text-[11px] font-semibold transition flex items-center justify-center gap-1.5 disabled:opacity-50 min-h-[34px]"
                    >
                      <Layers className="w-3.5 h-3.5 shrink-0" />
                      <span>{isCoverBusy ? 'Merging...' : '+ Lab Cover'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredExperiments.length === 0 && (
        <div className="mt-4 bg-white rounded-2xl border border-[#FFE4B5] p-8 text-center">
          <FileSpreadsheet className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No matching experiments found</p>
          <p className="text-xs text-slate-500 mt-1">Try searching by experiment number (02–10) or topic name.</p>
        </div>
      )}

      {/* Inline PDF Preview Modal */}
      {previewExp && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview Experiment ${previewExp.expNo}`}
          onClick={() => setPreviewExp(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl h-[86vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-[#FAF7EE] border-b border-[#FFE4B5] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-[#FFF1D1] text-[#DF301C]">
                    EXP {previewExp.expNo}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 truncate">
                    {previewExp.title}
                  </h3>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {previewExp.courseCode} • {previewExp.pages} pages
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(previewExp)}
                  className="px-3 py-1.5 rounded-lg bg-[#DF301C] hover:bg-[#C72412] text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadDocx(previewExp)}
                  className="px-3 py-1.5 rounded-lg bg-[#00B7CD] hover:bg-[#009CB0] text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download DOC</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewExp(null)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100">
              <iframe
                src={previewExp.pdfUrl}
                title={`Experiment ${previewExp.expNo} PDF Preview`}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
