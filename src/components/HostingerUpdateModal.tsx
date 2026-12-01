import { useState } from 'react';
import { X, Download, Copy, Check, AlertTriangle, Code2 } from 'lucide-react';
import { generateSimpleHostingerHtml, HostingerExportConfig } from '../utils/hostingerHtmlGenerator';

interface HostingerUpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: HostingerExportConfig;
  onUpdateConfig: (next: HostingerExportConfig) => void;
  showErrorModalPreview: boolean;
  onToggleErrorModalPreview: (show: boolean) => void;
}

export function HostingerUpdateModal({
  isOpen,
  onClose,
  config,
  onUpdateConfig,
  showErrorModalPreview,
  onToggleErrorModalPreview,
}: HostingerUpdateModalProps) {
  const [activeTab, setActiveTab] = useState<'deploy' | 'code'>('deploy');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const htmlSource = generateSimpleHostingerHtml(config);

  const handleDownloadHtml = () => {
    const blob = new Blob([htmlSource], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'index.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(htmlSource);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hostinger-modal-title"
    >
      <div className="w-full max-w-3xl bg-[#FBF9F5] border border-stone-300 rounded-xl shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-stone-200">
          <div>
            <p className="text-xs font-medium text-stone-500">
              Website Maintenance &amp; Deployment
            </p>
            <h2
              id="hostinger-modal-title"
              className="font-serif text-xl font-semibold text-stone-900"
            >
              AKSHAT MAHAYIDYALAS — Server Update Panel
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close update panel"
            className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-4 bg-white border-b border-stone-200 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('deploy')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'deploy'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Update Details &amp; Export
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('code')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'code'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Simple HTML &amp; JS Source
            </button>
          </div>

          <div className="flex items-center gap-2 pb-2 sm:pb-0">
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download index.html
            </button>
          </div>
        </div>

        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
          {activeTab === 'deploy' ? (
            <>
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
                <AlertTriangle
                  className="w-5 h-5 text-amber-800 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-sm text-amber-950 space-y-1">
                  <p className="font-semibold">
                    Current Server Notice: Website Already Hosted on Server (Temporary Error)
                  </p>
                  <p className="text-amber-900">
                    Upload the downloaded <code className="font-mono text-xs bg-amber-100 px-1.5 py-0.5 rounded">index.html</code> file to your web server&apos;s <code className="font-mono text-xs bg-amber-100 px-1.5 py-0.5 rounded">public_html</code> folder. It uses simple HTML, CSS, and vanilla JavaScript so you can edit text or add campus photos within minutes over the next 2–3 days.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="eta-input"
                    className="block text-xs font-medium text-stone-700 mb-1.5"
                  >
                    Update Timeline Notice
                  </label>
                  <input
                    id="eta-input"
                    type="text"
                    value={config.etaText}
                    onChange={(e) =>
                      onUpdateConfig({ ...config, etaText: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email-input"
                    className="block text-xs font-medium text-stone-700 mb-1.5"
                  >
                    Institute Email
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    value={config.contactEmail}
                    onChange={(e) =>
                      onUpdateConfig({ ...config, contactEmail: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone-input"
                    className="block text-xs font-medium text-stone-700 mb-1.5"
                  >
                    Office Phone Number
                  </label>
                  <input
                    id="phone-input"
                    type="text"
                    value={config.contactPhone}
                    onChange={(e) =>
                      onUpdateConfig({ ...config, contactPhone: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="address-input"
                    className="block text-xs font-medium text-stone-700 mb-1.5"
                  >
                    Campus Address
                  </label>
                  <input
                    id="address-input"
                    type="text"
                    value={config.address}
                    onChange={(e) =>
                      onUpdateConfig({ ...config, address: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
                  />
                </div>
              </div>

              <div className="p-4 bg-white border border-stone-200 rounded-lg space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-stone-900">
                      Visitor Error Notice Overlay
                    </h3>
                    <p className="text-xs text-stone-600">
                      Show a full-screen hosting error &amp; 2–3 day maintenance notice card over the homepage, or dismiss it to browse the institute preview.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onToggleErrorModalPreview(!showErrorModalPreview);
                      onClose();
                    }}
                    className="px-4 py-2 text-xs font-medium border border-stone-300 bg-stone-50 hover:bg-stone-100 text-stone-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {showErrorModalPreview ? 'Hide Error Overlay' : 'Preview Error Overlay'}
                  </button>
                </div>
              </div>

              <div className="p-4 bg-[#F3EFE7] border border-stone-200 rounded-lg space-y-2">
                <h3 className="text-sm font-semibold text-stone-900">
                  3-Step Server Upload Guide (Under 1 Minute)
                </h3>
                <ol className="list-decimal list-inside text-sm text-stone-700 space-y-1.5">
                  <li>
                    Click <strong>Download index.html</strong> above to save the single-file simple HTML + JavaScript page.
                  </li>
                  <li>
                    Open your <strong>Server Control Panel &rarr; File Manager &rarr; public_html</strong>.
                  </li>
                  <li>
                    Upload <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-stone-200">index.html</code> (replace the faulty file if present). You can edit any text right inside the server File Manager within 2–3 days.
                  </li>
                </ol>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-stone-600">
                  <Code2 className="w-4 h-4 text-stone-500" aria-hidden="true" />
                  <span>Single-file plain HTML + CSS + vanilla JavaScript (easy to edit)</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium bg-white border border-stone-300 hover:bg-stone-50 text-stone-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      Copied Code
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy HTML &amp; JS
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 bg-stone-900 text-stone-100 rounded-lg text-xs font-mono overflow-x-auto max-h-[52vh] leading-relaxed">
                <code>{htmlSource}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
