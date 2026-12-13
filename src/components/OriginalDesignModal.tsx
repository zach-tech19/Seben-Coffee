import React, { useState } from 'react';
import { Coffee, X } from 'lucide-react';

interface OriginalDesignModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OriginalDesignModal: React.FC<OriginalDesignModalProps> = ({ isOpen, onClose }) => {
  const [imgError, setImgError] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="design-modal-title">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#D59638]/40 bg-[#120B07] text-[#FAF5EE] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#D59638]/20 px-6 py-4">
          <div>
            <h2 id="design-modal-title" className="text-lg font-bold text-white">
              Original UI/UX Design Reference
            </h2>
            <p className="text-xs text-[#C9B9A6]">
              Your uploaded SE7EN COFFEE menu layout translated into an organized responsive web page.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#C9B9A6] transition-colors hover:bg-white/5 hover:text-white"
            aria-label="Close design reference modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid gap-6 md:grid-cols-12 items-start">
            <div className="md:col-span-6 overflow-hidden rounded-xl border border-[#D59638]/30 bg-[#0B0705]">
              {!imgError ? (
                <img
                  src="/assets/aistudio/47f5567b-788a-4f91-ab9d-500762c7b73d_f095499b.png"
                  alt="Uploaded SE7EN COFFEE UI/UX menu reference poster"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-auto object-contain"
                />
              ) : (
                <div className="flex aspect-[2/3] flex-col items-center justify-center p-8 text-center">
                  <Coffee className="mb-3 h-10 w-10 text-[#E8AF4E]" aria-hidden="true" />
                  <p className="text-sm font-semibold text-white">SE7EN COFFEE Reference</p>
                  <p className="mt-1 text-xs text-[#C9B9A6]">
                    Espresso obsidian &amp; brushed metallic gold menu poster.
                  </p>
                </div>
              )}
            </div>

            <div className="md:col-span-6 space-y-4 text-sm">
              <h3 className="text-base font-bold text-[#F4C86C]">Design Fidelity Mapping</h3>
              <ul className="space-y-3 text-[#D8CBB8]">
                <li className="border-b border-white/8 pb-3">
                  <strong className="block text-white">Palette &amp; Surface Contrast</strong>
                  Espresso obsidian canvas (#0B0705), roasted mahogany frames (#130C08), and metallic gold accents (#E5A946 to #FCE19A).
                </li>
                <li className="border-b border-white/8 pb-3">
                  <strong className="block text-white">Typography &amp; Bilingual Support</strong>
                  Geometric display lettering paired with italic script taglines and crisp Ethiopic glyphs for all 14 menu items.
                </li>
                <li className="border-b border-white/8 pb-3">
                  <strong className="block text-white">Gold-Framed Menu Cards</strong>
                  Rounded-right gradient category tabs, dotted price leaders, tabular Birr figures, and interactive order controls.
                </li>
                <li>
                  <strong className="block text-white">Wave Footer &amp; Highlights</strong>
                  Sweeping gold ribbon divider leading into the 3-pillar café promise and sign-off bar.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
