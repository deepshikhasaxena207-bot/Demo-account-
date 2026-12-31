import { useRef, useState } from 'react';
import {
  FileText,
  Upload,
  Loader2,
  Globe,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react';

interface DocumentAnalysis {
  documentType: string;
  summary: string;
  keyPoints: string[];
  extractedDetails: Array<{ label: string; value: string }>;
  itemsToVerify: string[];
  answer: string;
}

interface LocalityBriefResult {
  topic: string;
  summary: string;
  sources: Array<{ url: string; title?: string }>;
}

const ACCEPTED_EXTENSIONS = '.pdf,.docx,.xlsx,.pptx';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function PropertyToolsSection() {
  const [activeTab, setActiveTab] = useState<'document' | 'locality'>('document');

  // Document Analyzer State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [docQuestion, setDocQuestion] = useState('');
  const [docLoading, setDocLoading] = useState(false);
  const [docError, setDocError] = useState<string | null>(null);
  const [docResult, setDocResult] = useState<{
    fileName: string;
    sizeBytes: number;
    analysis: DocumentAnalysis;
  } | null>(null);

  // Locality Snapshot State
  const [localityTopic, setLocalityTopic] = useState('');
  const [localityLoading, setLocalityLoading] = useState(false);
  const [localityError, setLocalityError] = useState<string | null>(null);
  const [localityResult, setLocalityResult] = useState<LocalityBriefResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);
    setDocError(null);
  };

  const handleAnalyzeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setDocError('Please select a PDF (.pdf), Word (.docx), Excel (.xlsx), or PowerPoint (.pptx) file.');
      return;
    }

    setDocLoading(true);
    setDocError(null);
    setDocResult(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      if (docQuestion.trim()) {
        formData.append('question', docQuestion.trim());
      }

      const res = await fetch('/api/analyze-document', {
        method: 'POST',
        body: formData,
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Document analysis requires the full-stack server and is unavailable on static GitHub Pages hosting.'
        );
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not analyze the uploaded document.');
      }
      setDocResult(data);
    } catch (err) {
      setDocError(err instanceof Error ? err.message : 'Document analysis failed.');
    } finally {
      setDocLoading(false);
    }
  };

  const handleLocalitySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!localityTopic.trim()) {
      setLocalityError('Enter a neighborhood, sector, or property topic to look up.');
      return;
    }

    setLocalityLoading(true);
    setLocalityError(null);
    setLocalityResult(null);

    try {
      const res = await fetch('/api/locality-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: localityTopic.trim() }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Locality lookup requires the full-stack server and is unavailable on static GitHub Pages hosting.'
        );
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not fetch locality notes.');
      }
      setLocalityResult(data);
    } catch (err) {
      setLocalityError(err instanceof Error ? err.message : 'Lookup failed.');
    } finally {
      setLocalityLoading(false);
    }
  };

  return (
    <section
      id="tools"
      className="bg-white border-y border-slate-200/80 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#9A7432] mb-2">
              Buyer &amp; Seller Desk
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
              Document Review &amp; Locality Snapshot
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Upload property brochures, cost sheets, draft agreements, or
              presentations to extract structured facts, or request a quick
              web-sourced overview of a neighborhood before scheduling a visit.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Advisory Tools"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'document'}
              onClick={() => setActiveTab('document')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'document'
                  ? 'bg-[#0B1F3A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Analyze Document</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'locality'}
              onClick={() => setActiveTab('locality')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'locality'
                  ? 'bg-[#0B1F3A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
              <span>Locality Brief</span>
            </button>
          </div>
        </div>

        {activeTab === 'document' ? (
          <div className="bg-[#FAFBFD] border border-slate-200 rounded-xl p-6 sm:p-8">
            <form onSubmit={handleAnalyzeSubmit} className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-5">
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    Property File (PDF, DOCX, XLSX, PPTX — max 20 MB)
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={ACCEPTED_EXTENSIONS}
                    onChange={handleFileChange}
                    className="hidden"
                    aria-label="Upload property document"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-full min-h-[112px] border border-dashed border-slate-300 hover:border-[#B88E44] bg-white rounded-lg p-5 flex flex-col items-center justify-center text-center transition-colors cursor-pointer"
                  >
                    <Upload className="w-6 h-6 text-[#9A7432] mb-2" aria-hidden="true" />
                    {selectedFile ? (
                      <>
                        <span className="text-sm font-semibold text-[#0B1F3A] break-all">
                          {selectedFile.name}
                        </span>
                        <span className="text-xs text-slate-500 mt-1 tabular-nums">
                          {formatFileSize(selectedFile.size)} · Click to replace
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-sm font-semibold text-[#0B1F3A]">
                          Select a document to review
                        </span>
                        <span className="text-xs text-slate-500 mt-1">
                          Brochures, floor plans, Excel cost sheets, Word drafts, or PPT decks
                        </span>
                      </>
                    )}
                  </button>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                  <div>
                    <label
                      htmlFor="doc-question-input"
                      className="block text-xs font-semibold text-slate-600 mb-2"
                    >
                      Specific Question (Optional)
                    </label>
                    <textarea
                      id="doc-question-input"
                      rows={3}
                      value={docQuestion}
                      onChange={(e) => setDocQuestion(e.target.value)}
                      placeholder="e.g. Summarize the payment schedule, carpet area, lock-in period, or maintenance charges mentioned in this file."
                      className="w-full px-4 py-3 rounded-md border border-slate-300 bg-white text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:border-[#B88E44] focus:ring-2 focus:ring-[#B88E44]/20"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={docLoading}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132D52] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {docLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <FileText className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>{docLoading ? 'Analyzing File…' : 'Summarize & Extract'}</span>
                    </button>
                    {selectedFile && !docLoading && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFile(null);
                          setDocResult(null);
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0B1F3A] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        Clear File
                      </button>
                    )}
                    <span className="text-xs text-slate-500">
                      Files are processed in memory and not stored.
                    </span>
                  </div>
                </div>
              </div>
            </form>

            {docError && (
              <div className="mt-5 flex items-start gap-2.5 text-sm text-red-800 bg-red-50 border border-red-200 rounded-md p-4">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{docError}</span>
              </div>
            )}

            {docResult && (
              <div className="mt-8 pt-7 border-t border-slate-200 space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-[#9A7432]">
                      {docResult.analysis.documentType}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                      {docResult.fileName}
                    </h3>
                  </div>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {formatFileSize(docResult.sizeBytes)}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
                  {docResult.analysis.summary}
                </p>

                {docResult.analysis.answer && (
                  <div className="bg-white border border-slate-200 rounded-lg p-5">
                    <h4 className="text-xs font-semibold text-[#9A7432] mb-1.5">
                      Response Note
                    </h4>
                    <p className="text-sm text-[#0B1F3A] leading-relaxed">
                      {docResult.analysis.answer}
                    </p>
                  </div>
                )}

                {docResult.analysis.extractedDetails.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-[#0B1F3A] mb-3">
                      Extracted Details
                    </h4>
                    <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg">
                      <table className="w-full text-sm text-left">
                        <tbody className="divide-y divide-slate-100">
                          {docResult.analysis.extractedDetails.map((item, idx) => (
                            <tr key={`${item.label}-${idx}`}>
                              <th className="py-3 px-4 font-medium text-slate-600 w-1/3">
                                {item.label}
                              </th>
                              <td className="py-3 px-4 text-[#0B1F3A] tabular-nums">
                                {item.value}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {docResult.analysis.keyPoints.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-[#0B1F3A] mb-3">
                        Key Points
                      </h4>
                      <ul className="space-y-2">
                        {docResult.analysis.keyPoints.map((pt, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-[#9A7432] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {docResult.analysis.itemsToVerify.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-[#0B1F3A] mb-3">
                        Items to Double-Check
                      </h4>
                      <ul className="space-y-2">
                        {docResult.analysis.itemsToVerify.map((it, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <AlertCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-[#FAFBFD] border border-slate-200 rounded-xl p-6 sm:p-8">
            <form onSubmit={handleLocalitySubmit} className="flex flex-col sm:flex-row gap-3.5 items-stretch sm:items-end">
              <div className="flex-1">
                <label
                  htmlFor="locality-topic-input"
                  className="block text-xs font-semibold text-slate-600 mb-2"
                >
                  Neighborhood or Locality Question
                </label>
                <input
                  id="locality-topic-input"
                  type="text"
                  value={localityTopic}
                  onChange={(e) => setLocalityTopic(e.target.value)}
                  placeholder="e.g. Connectivity, schools, and metro access around Sector 150 Noida"
                  className="w-full h-11 px-4 rounded-md border border-slate-300 bg-white text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:border-[#B88E44] focus:ring-2 focus:ring-[#B88E44]/20"
                />
              </div>
              <button
                type="submit"
                disabled={localityLoading}
                className="h-11 inline-flex items-center justify-center gap-2 px-6 rounded-md bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132D52] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
              >
                {localityLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Globe className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{localityLoading ? 'Searching…' : 'Get Locality Brief'}</span>
              </button>
            </form>

            {localityError && (
              <div className="mt-5 flex items-start gap-2.5 text-sm text-red-800 bg-red-50 border border-red-200 rounded-md p-4">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{localityError}</span>
              </div>
            )}

            {localityResult && (
              <div className="mt-7 pt-6 border-t border-slate-200 space-y-5">
                <div>
                  <p className="text-xs font-medium text-[#9A7432] mb-1">
                    Web-Grounded Locality Summary
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                    {localityResult.topic}
                  </h3>
                </div>
                <div className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line max-w-4xl">
                  {localityResult.summary}
                </div>
                {localityResult.sources.length > 0 && (
                  <div className="pt-2">
                    <h4 className="text-xs font-semibold text-slate-600 mb-2">
                      Cited Sources
                    </h4>
                    <ul className="flex flex-wrap gap-x-5 gap-y-2">
                      {localityResult.sources
                        .filter((s) => isSafeHttpUrl(s.url))
                        .map((src, idx) => (
                          <li key={idx}>
                            <a
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1F3A] underline decoration-[#B88E44]/60 underline-offset-4 hover:text-[#9A7432]"
                            >
                              <span>{src.title || src.url}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
