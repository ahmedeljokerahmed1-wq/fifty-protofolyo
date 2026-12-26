import {Download, ExternalLink, Mail, Printer, X} from 'lucide-react';
import {useEffect} from 'react';
import {
  EXPERIENCE,
  GRADUATION_PROJECT,
  LANGUAGES,
  PROFILE,
  REAL_CV_PDF_URL,
  SKILL_CATEGORIES,
} from '../data/profile';
import type {PhotoFraming} from './PortraitFrame';

type CvSheetModalProps = {
  open: boolean;
  onClose: () => void;
  photoUrl: string;
  framing: PhotoFraming;
};

const FRAMING_CLASS: Record<PhotoFraming, string> = {
  full: 'object-cover object-center',
  balanced: 'object-cover object-[48%_40%] scale-[1.35]',
  portrait: 'object-cover object-[48%_36%] scale-[1.75]',
};

export function CvSheetModal({open, onClose, photoUrl, framing}: CvSheetModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040812]/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-sheet-title"
      onClick={onClose}
    >
      <div
        className="print-surface chat-scroll max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[22px] border border-white/[0.09] bg-[#10192D] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-6 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
          <h3 id="cv-sheet-title" className="font-display text-lg font-bold text-[#F8FAFC]">
            ملخص السيرة الذاتية
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق ملخص السيرة الذاتية"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.09] text-[#CBD5E1] transition-colors hover:bg-[#16213A] hover:text-[#F8FAFC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-5 border-b border-white/[0.08] pb-5">
            <div className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#090E1B]">
              <img
                src={photoUrl}
                alt={PROFILE.fullName}
                className={`h-full w-full ${FRAMING_CLASS[framing]}`}
              />
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="font-display text-2xl font-bold text-[#F8FAFC] print-surface">
                {PROFILE.fullName}
              </h4>
              <p className="mt-1 text-sm font-medium text-[#38BDF8] print-muted">
                {PROFILE.role}
              </p>
              <div className="print-muted mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#94A3B8]">
                <span>{PROFILE.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono" dir="ltr">
                  {PROFILE.email}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums" dir="ltr">
                  {PROFILE.phone}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h5 className="font-display text-sm font-semibold text-[#38BDF8]">الخبرة العملية</h5>
            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="mt-2">
                <p className="text-sm font-semibold text-[#F8FAFC]">
                  {exp.role} — {exp.company}
                </p>
                <p className="text-xs text-[#94A3B8]">
                  {exp.location} · {exp.period}
                </p>
              </div>
            ))}
          </div>

          <div>
            <h5 className="font-display text-sm font-semibold text-[#38BDF8]">مشروع التخرج</h5>
            <p className="mt-2 text-sm font-semibold text-[#F8FAFC]">
              {GRADUATION_PROJECT.title}
            </p>
            <p className="mt-1 font-mono text-xs text-[#94A3B8]" dir="ltr">
              {GRADUATION_PROJECT.metaLine}
            </p>
            <p className="print-muted mt-1 text-sm leading-7 text-[#CBD5E1]">
              {GRADUATION_PROJECT.description}
            </p>
          </div>

          <div>
            <h5 className="font-display text-sm font-semibold text-[#38BDF8]">المهارات الأساسية</h5>
            <ul className="mt-2 space-y-1.5 text-sm text-[#CBD5E1] print-muted">
              {SKILL_CATEGORIES.map((cat) => (
                <li key={cat.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-medium text-[#F8FAFC]">{cat.title}</span>
                  <span className="font-mono text-xs text-[#94A3B8]" dir="ltr">
                    {cat.subtitle}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-display text-sm font-semibold text-[#38BDF8]">اللغات</h5>
            <p className="print-muted mt-2 text-sm text-[#CBD5E1]">
              {LANGUAGES.map((l) => `${l.name}: ${l.level}`).join(' · ')}
            </p>
          </div>
        </div>

        <div className="no-print mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
          <a
            href={REAL_CV_PDF_URL}
            download="Ahmed_Saber_Ahmed_IT_Support_CV.pdf"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2 text-sm font-semibold text-[#061325] transition-colors hover:bg-[#7DD3FC]"
          >
            <Download className="h-4 w-4" />
            <span>تحميل PDF</span>
          </a>
          <a
            href="./cv.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.1] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:bg-[#16213A]"
          >
            <ExternalLink className="h-4 w-4" />
            <span>عرض / حفظ CV</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.1] px-4 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-[#16213A]"
          >
            <Printer className="h-4 w-4" />
            <span>طباعة</span>
          </button>
          <a
            href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('فرصة عمل - أحمد صابر أحمد')}`}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.1] px-4 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-[#16213A]"
          >
            <Mail className="h-4 w-4" />
            <span>مراسلة</span>
          </a>
        </div>
      </div>
    </div>
  );
}
