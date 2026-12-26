import {Camera, ImagePlus, RotateCcw, Upload} from 'lucide-react';
import {type ChangeEvent, type DragEvent, useRef, useState} from 'react';
import {PROFILE, REAL_PHOTO_URL} from '../data/profile';

export type PhotoFraming = 'full' | 'balanced' | 'portrait';

type PortraitFrameProps = {
  photoUrl: string;
  isCustomPhoto: boolean;
  framing: PhotoFraming;
  error: string | null;
  onSelectFile: (file: File) => void;
  onResetDefault: () => void;
  onChangeFraming: (framing: PhotoFraming) => void;
};

const FRAMING_CLASS: Record<PhotoFraming, string> = {
  full: 'object-cover object-center scale-100',
  balanced: 'object-cover object-[48%_40%] scale-[1.42] origin-[48%_42%]',
  portrait: 'object-cover object-[48%_36%] scale-[1.9] origin-[48%_39%]',
};

const FRAMING_OPTIONS: {id: PhotoFraming; label: string}[] = [
  {id: 'full', label: 'كاملة'},
  {id: 'balanced', label: 'متوسطة'},
  {id: 'portrait', label: 'قريبة'},
];

export function PortraitFrame({
  photoUrl,
  isCustomPhoto,
  framing,
  error,
  onSelectFile,
  onResetDefault,
  onChangeFraming,
}: PortraitFrameProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) onSelectFile(file);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) onSelectFile(file);
  }

  return (
    <div className="flex h-full flex-col gap-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={handleFileChange}
        aria-label="تغيير الصورة الشخصية"
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`group relative flex aspect-[4/5] w-full flex-1 flex-col overflow-hidden rounded-[22px] border transition-colors duration-200 lg:min-h-[470px] ${
          isDragging
            ? 'border-[#38BDF8] bg-[#13203A]'
            : 'border-white/[0.1] bg-[#10192D]'
        }`}
      >
        <img
          src={photoUrl || REAL_PHOTO_URL}
          alt={PROFILE.fullName}
          className={`h-full w-full transition-transform duration-300 ${FRAMING_CLASS[framing]}`}
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090E1B]/95 via-[#090E1B]/50 to-transparent" />

        {isDragging && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#090E1B]/75 text-sm font-semibold text-[#38BDF8] backdrop-blur-sm">
            <Upload className="h-7 w-7" />
            <span>أفلت الصورة لتحديثها</span>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-5">
          <div className="min-w-0">
            <p className="font-display truncate text-base font-bold text-[#F8FAFC]">
              {PROFILE.fullName}
            </p>
            <p className="truncate text-xs text-[#CBD5E1]">
              {PROFILE.location} · MIS {PROFILE.graduationYear}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#090E1B]/85 px-3 py-1.5 text-xs font-medium text-[#F8FAFC] backdrop-blur-md transition-colors hover:bg-[#38BDF8] hover:text-[#061325]"
            >
              {isCustomPhoto ? <Camera className="h-3.5 w-3.5" /> : <ImagePlus className="h-3.5 w-3.5" />}
              <span>تغيير الصورة</span>
            </button>
            {isCustomPhoto && (
              <button
                type="button"
                onClick={onResetDefault}
                aria-label="العودة للصورة الأساسية"
                title="العودة للصورة الأساسية"
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg bg-[#090E1B]/85 text-[#CBD5E1] backdrop-blur-md transition-colors hover:bg-[#16213A] hover:text-[#F8FAFC]"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Framing toolbar */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#10192D] px-3.5 py-2">
        <span className="text-xs text-[#94A3B8]">زاوية عرض الصورة</span>
        <div className="flex items-center gap-1" role="group" aria-label="زاوية عرض الصورة">
          {FRAMING_OPTIONS.map((opt) => {
            const active = framing === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeFraming(opt.id)}
                className={`min-h-[30px] rounded-md px-3 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#38BDF8] text-[#061325]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <p role="alert" className="text-center text-xs text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}
