import React, { useState } from 'react';
import { Coffee, Heart, X, ExternalLink, Check, Copy, Sparkles, QrCode } from 'lucide-react';

export const TrakteerWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(6000);
  const [customUnits, setCustomUnits] = useState(1);
  const [copied, setCopied] = useState(false);

  const kopiTiers = [
    { units: 1, amount: 6000, label: '1 Cangkir Kopi', desc: 'Bantu 1 hari biaya server' },
    { units: 2, amount: 12000, label: '2 Cangkir Kopi', desc: 'Dukungan operasional database' },
    { units: 3, amount: 18000, label: '3 Cangkir Kopi', desc: 'Semangat maintenance sistem' },
    { units: 5, amount: 30000, label: '5 Cangkir Kopi', desc: 'Bantu backup cloud 1 bulan' },
    { units: 10, amount: 60000, label: '10 Cangkir Kopi', desc: 'Donatur Spesial Open Source' }
  ];

  const handleSelect = (units: number, amount: number) => {
    setCustomUnits(units);
    setSelectedAmount(amount);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText('https://trakteer.id/perpus_opera/');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      {/* Floating Pill Button in Bottom Right Corner */}
      <div className="fixed bottom-4 right-4 z-50 no-print flex flex-col items-end">
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 bg-[#BE1E2D] hover:bg-[#a51824] text-white px-4 py-3 rounded-full shadow-2xl border-2 border-white/80 transition-all transform hover:scale-105 active:scale-95 cursor-pointer max-w-sm sm:max-w-md animate-bounce-short"
          title="Dukung developer lewat Trakteer"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform">
            <Coffee className="w-4 h-4 text-amber-300" />
          </div>
          <div className="text-left">
            <span className="text-[11px] sm:text-xs font-extrabold block leading-tight text-white drop-shadow-xs">
              Web app ini gratis & bebas iklan.
            </span>
            <span className="text-[10px] text-amber-200 block leading-tight font-medium">
              Traktir kopi untuk bantu biaya server? ☕
            </span>
          </div>
        </button>
      </div>

      {/* Direct In-App Modal (Without Leaving the Page) */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn no-print">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 overflow-hidden relative max-h-[92vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#BE1E2D] to-[#991421] text-white p-5 relative">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/15 hover:bg-white/30 text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shadow-inner">
                  <Coffee className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="bg-white text-[#BE1E2D] font-black text-[10px] uppercase px-2 py-0.5 rounded-full">
                      Trakteer.id
                    </span>
                    <span className="text-[10px] text-amber-200 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> @perpus_opera
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-white mt-0.5">
                    Dukung Operasional Server
                  </h3>
                  <p className="text-[11px] text-rose-100">
                    Aplikasi ini 100% gratis & bebas iklan untuk seluruh pesantren.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-4 text-xs">
              
              {/* Coffee Nominal Selection */}
              <div>
                <label className="font-bold text-slate-800 block mb-2">
                  Pilih Jumlah Traktiran Kopi (Kelipatan Rp6.000):
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {kopiTiers.map((tier) => {
                    const isSelected = selectedAmount === tier.amount;
                    return (
                      <button
                        key={tier.units}
                        onClick={() => handleSelect(tier.units, tier.amount)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'border-[#BE1E2D] bg-rose-50/80 ring-2 ring-[#BE1E2D]/40'
                            : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100'
                        }`}
                      >
                        <div>
                          <div className="font-extrabold text-slate-900 text-xs flex items-center gap-1">
                            <Coffee className="w-3.5 h-3.5 text-[#BE1E2D]" />
                            {tier.label}
                          </div>
                          <div className="text-[10px] text-slate-500">{tier.desc}</div>
                        </div>
                        <div className="font-black text-[#BE1E2D] text-xs">
                          Rp{tier.amount.toLocaleString('id-ID')}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* QRIS / Scan Box In-App */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-800 mb-2">
                  <QrCode className="w-4 h-4 text-[#BE1E2D]" />
                  Scan QR / Buka Halaman Trakteer Resmi
                </div>

                {/* Simulated Authentic QR Code Frame */}
                <div className="inline-block p-3 bg-white rounded-2xl border-2 border-dashed border-[#BE1E2D]/50 shadow-xs">
                  <div className="w-36 h-36 bg-slate-900 rounded-xl p-2 flex flex-col items-center justify-center text-white relative overflow-hidden">
                    {/* SVG QR Code Pattern */}
                    <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current">
                      <rect width="100" height="100" fill="#ffffff" />
                      {/* Corner 1 */}
                      <rect x="5" y="5" width="30" height="30" fill="#0f172a" rx="4" />
                      <rect x="10" y="10" width="20" height="20" fill="#ffffff" />
                      <rect x="14" y="14" width="12" height="12" fill="#BE1E2D" />
                      {/* Corner 2 */}
                      <rect x="65" y="5" width="30" height="30" fill="#0f172a" rx="4" />
                      <rect x="70" y="10" width="20" height="20" fill="#ffffff" />
                      <rect x="74" y="14" width="12" height="12" fill="#BE1E2D" />
                      {/* Corner 3 */}
                      <rect x="5" y="65" width="30" height="30" fill="#0f172a" rx="4" />
                      <rect x="10" y="70" width="20" height="20" fill="#ffffff" />
                      <rect x="14" y="74" width="12" height="12" fill="#BE1E2D" />
                      {/* Center Logo */}
                      <rect x="42" y="42" width="16" height="16" fill="#BE1E2D" rx="3" />
                      {/* Data Dots */}
                      <rect x="42" y="10" width="8" height="8" fill="#0f172a" />
                      <rect x="52" y="20" width="6" height="6" fill="#0f172a" />
                      <rect x="42" y="65" width="12" height="8" fill="#0f172a" />
                      <rect x="65" y="45" width="8" height="12" fill="#0f172a" />
                      <rect x="78" y="78" width="12" height="12" fill="#0f172a" />
                    </svg>
                  </div>
                  <div className="text-[10px] font-bold text-slate-700 mt-1.5">
                    Nominal: <span className="text-[#BE1E2D] font-extrabold">Rp{selectedAmount.toLocaleString('id-ID')}</span> ({customUnits} Kopi)
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 mt-2">
                  Dapat discan via GoPay, OVO, Dana, ShopeePay, BCA Mobile, atau LinkAja.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <a
                  href="https://trakteer.id/perpus_opera/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#BE1E2D] hover:bg-[#a51824] text-white font-extrabold py-3 px-4 rounded-xl shadow-md transition-colors cursor-pointer text-xs"
                >
                  <Coffee className="w-4 h-4 text-amber-300" />
                  Buka Halaman Trakteer @perpus_opera
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={handleCopyLink}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors cursor-pointer text-[11px]"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Tautan Trakteer Berhasil Disalin!' : 'Salin Tautan Trakteer'}
                </button>
              </div>

              {/* Footer Note */}
              <div className="pt-2 text-center text-[10px] text-slate-400 border-t border-slate-100 flex items-center justify-center gap-1">
                <span>Jazakumullah Khairan atas sedekah dan traktiran kopinya!</span>
                <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
};
