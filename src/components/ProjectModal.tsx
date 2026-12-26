import {ExternalLink, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {PortfolioItem} from '../data/profile';
import {SafeImage} from './SafeImage';

type ProjectModalProps = {
  item: PortfolioItem | null;
  onClose: () => void;
  onAskAssistant: () => void;
};

export function ProjectModal({item, onClose, onAskAssistant}: ProjectModalProps) {
  const [activeStepId, setActiveStepId] = useState<string>('');

  useEffect(() => {
    if (item?.workflow?.length) {
      setActiveStepId(item.workflow[0].id);
    } else {
      setActiveStepId('');
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;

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
  }, [item, onClose]);

  if (!item) return null;

  const activeStep = item.workflow?.find((step) => step.id === activeStepId) ?? item.workflow?.[0];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#040812]/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="chat-scroll max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[22px] border border-white/[0.09] bg-[#10192D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#10192D]/95 px-6 py-4 backdrop-blur">
          <div className="min-w-0">
            <p className="truncate text-xs text-[#94A3B8]">
              {item.index}. {item.category}
            </p>
            <h3
              id="project-modal-title"
              className="font-display truncate text-lg font-bold text-[#F8FAFC] sm:text-xl"
            >
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق التفاصيل"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1E2C45] text-[#CBD5E1] transition-colors hover:bg-[#17223A] hover:text-[#F8FAFC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#090E1B]">
            <SafeImage
              src={item.imageUrl}
              alt={item.imageAlt}
              fallbackTitle={item.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <p className="mt-5 font-mono text-xs text-[#94A3B8]" dir="ltr">
            {item.metaLine}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-8 text-[#E2E8F0]">
            {item.description}
          </p>

          <div className="mt-8 border-t border-[#1E2C45] pt-6">
            <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
              محاور العمل والتنفيذ
            </h4>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#CBD5E1]">
              {item.details.map((detail, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="font-mono text-xs leading-7 text-[#38BDF8] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {item.workflow && activeStep && (
            <div className="mt-8 border-t border-[#1E2C45] pt-6">
              <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                تدفق الاستخدام داخل التطبيق
              </h4>
              <div
                className="mt-4 flex flex-wrap gap-1.5 rounded-xl bg-[#090E1B] p-1.5"
                role="tablist"
                aria-label="مراحل التطبيق"
              >
                {item.workflow.map((step) => {
                  const selected = step.id === activeStep.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveStepId(step.id)}
                      className={`min-h-[40px] flex-1 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                        selected
                          ? 'bg-[#38BDF8] text-[#071222]'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    >
                      {step.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl bg-[#090E1B] p-5">
                <h5 className="font-display text-base font-semibold text-[#F8FAFC]">
                  {activeStep.title}
                </h5>
                <p className="mt-2 text-sm leading-7 text-[#94A3B8]">
                  {activeStep.summary}
                </p>
                <p className="mt-3 text-sm font-medium text-[#38BDF8]">
                  {activeStep.outcome}
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            <div className="flex flex-wrap items-center gap-3">
              {item.demoUrl && (
                <a
                  href={item.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2 text-sm font-semibold text-[#061325] transition-colors hover:bg-[#7DD3FC]"
                >
                  <span>فتح التطبيق المباشر</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAskAssistant();
                }}
                className="text-sm font-medium text-[#38BDF8] underline-offset-4 hover:underline"
              >
                اسأل المساعد الذكي
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/[0.1] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:bg-[#16213A]"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
