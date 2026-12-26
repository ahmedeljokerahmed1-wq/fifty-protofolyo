import {
  ArrowUpLeft,
  Camera,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import {type ChangeEvent, useEffect, useRef, useState} from 'react';
import {AiAssistant} from './components/AiAssistant';
import {CvSheetModal} from './components/CvSheetModal';
import {type ActiveTab, Navbar} from './components/Navbar';
import type {PhotoFraming} from './components/PortraitFrame';
import {ProjectModal} from './components/ProjectModal';
import {SafeImage} from './components/SafeImage';
import {
  buildWhatsAppUrl,
  DIAGNOSTIC_COMMANDS,
  EXPERIENCE,
  FOCUS_AREAS,
  GRADUATION_PROJECT,
  HERO_SUMMARY_STRIP,
  IMAGES,
  LANGUAGES,
  LINKEDIN_URL,
  LIVE_APP_URL,
  MARQUEE_ITEMS,
  PROFILE,
  type PortfolioItem,
  QUICK_WHATSAPP_TEMPLATES,
  REAL_CV_PDF_URL,
  REAL_PHOTO_URL,
  SKILL_CATEGORIES,
} from './data/profile';

const AVATAR_STORAGE_KEY = 'ahmed_portfolio_avatar_v1';
const FRAMING_STORAGE_KEY = 'ahmed_portfolio_framing_v1';

const CIRCLE_FRAMING_CLASS: Record<PhotoFraming, string> = {
  full: 'object-cover object-center scale-100',
  balanced: 'object-cover object-[47%_42%] scale-[1.85] origin-[47%_42%]',
  portrait: 'object-cover object-[47%_39%] scale-[2.6] origin-[47%_41%]',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [activeWorkflowId, setActiveWorkflowId] = useState(
    GRADUATION_PROJECT.workflow?.[0]?.id ?? 'report',
  );
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [framing, setFraming] = useState<PhotoFraming>('portrait');
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [whatsappMessage, setWhatsappMessage] = useState<string>(
    QUICK_WHATSAPP_TEMPLATES[0],
  );
  const avatarInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(AVATAR_STORAGE_KEY);
      if (saved) setCustomPhotoUrl(saved);
      const savedFraming = window.localStorage.getItem(FRAMING_STORAGE_KEY);
      if (
        savedFraming === 'full' ||
        savedFraming === 'balanced' ||
        savedFraming === 'portrait'
      ) {
        setFraming(savedFraming);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const photoUrl = customPhotoUrl || REAL_PHOTO_URL;
  const activeWorkflow =
    GRADUATION_PROJECT.workflow?.find((step) => step.id === activeWorkflowId) ??
    GRADUATION_PROJECT.workflow?.[0];

  function goToTab(tab: ActiveTab) {
    setActiveTab(tab);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  async function handleCopy(value: string, field: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Ignore clipboard permission denial
    }
  }

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setAvatarError('يرجى اختيار ملف صورة صالح (JPG أو PNG أو WebP).');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setAvatarError('حجم الصورة كبير، يرجى اختيار صورة أقل من 2 ميجابايت.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (!result) return;
      setCustomPhotoUrl(result);
      setFraming('full');
      setAvatarError(null);
      try {
        window.localStorage.setItem(AVATAR_STORAGE_KEY, result);
        window.localStorage.setItem(FRAMING_STORAGE_KEY, 'full');
      } catch {
        // Keep in memory for this session
      }
    };
    reader.readAsDataURL(file);
  }

  function handleResetDefaultPhoto() {
    setCustomPhotoUrl(null);
    setFraming('portrait');
    setAvatarError(null);
    try {
      window.localStorage.removeItem(AVATAR_STORAGE_KEY);
      window.localStorage.setItem(FRAMING_STORAGE_KEY, 'portrait');
    } catch {
      // Ignore storage errors
    }
  }

  function handleChangeFraming(next: PhotoFraming) {
    setFraming(next);
    try {
      window.localStorage.setItem(FRAMING_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }

  const directWhatsAppUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <div id="top" className="flex min-h-screen flex-col text-[#F8FAFC]">
      <Navbar activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className={`flex-1 ${cvModalOpen ? 'no-print' : ''}`}>
        {/* TAB 1: Elevated Facebook-Style Cover + Circular Profile Avatar on Top-Left */}
        {activeTab === 'overview' && (
          <div key="overview" className="animate-view-in mx-auto max-w-6xl px-5 pt-7 pb-20 sm:px-8 sm:pt-10 sm:pb-24">
            {/* Hero Profile Card */}
            <section className="card-luxury overflow-hidden rounded-[26px] border border-white/[0.1]">
              {/* Cinematic Cover Banner */}
              <div className="relative h-48 w-full overflow-hidden bg-[#081020] sm:h-60 md:h-72">
                <SafeImage
                  src={IMAGES.hero}
                  alt="غلاف البورتفوليو"
                  className="h-full w-full object-cover object-center opacity-55"
                />
                <div
                  aria-hidden="true"
                  className="cover-grid pointer-events-none absolute inset-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1526] via-[#091224]/50 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_65%_at_18%_40%,rgba(56,189,248,0.22)_0%,transparent_75%)]"
                />

                {/* Quick Cover Action on Top Right */}
                <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-3 sm:top-5 sm:right-6 sm:left-6">
                  <span className="text-xs font-medium text-[#CBD5E1]/90">
                    {PROFILE.location} · MIS {PROFILE.graduationYear}
                  </span>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/[0.14] bg-[#070B14]/70 px-3 text-xs font-medium text-[#E2E8F0] backdrop-blur-md transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Profile Header Body with Overlapping Circular Photo on Physical LEFT (Facebook Style) */}
              <div className="relative px-6 pb-8 sm:px-10 sm:pb-10">
                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleAvatarChange}
                  aria-label="تغيير الصورة الشخصية"
                />

                {/* Circular Profile Avatar positioned top-left overlapping the cover */}
                <div className="flex flex-col-reverse gap-5 sm:flex-row sm:items-end sm:justify-between">
                  {/* Right side in RTL: Identity Name & Role */}
                  <div className="min-w-0 pt-2 sm:pt-6">
                    <h1
                      dir="ltr"
                      className="font-display bg-gradient-to-b from-white via-[#F1F5F9] to-[#94A3B8] bg-clip-text text-right text-[clamp(2.35rem,5vw,4rem)] font-bold leading-[1.06] tracking-tight text-transparent"
                    >
                      {PROFILE.fullName}
                    </h1>
                    <p
                      dir="ltr"
                      className="mt-2 text-right font-mono text-sm font-medium text-[#38BDF8] sm:text-base"
                    >
                      {PROFILE.role}
                    </p>
                  </div>

                  {/* Left side in RTL: Facebook-style Overlapping Circular Avatar */}
                  <div className="-mt-20 flex shrink-0 flex-col items-center gap-2 sm:-mt-28 sm:items-end">
                    <div className="group relative h-32 w-32 rounded-full bg-[#090E1B] p-[5px] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.85),0_0_0_1px_rgba(56,189,248,0.35)] sm:h-40 sm:w-40 md:h-44 md:w-44">
                      <div className="h-full w-full overflow-hidden rounded-full bg-[#10192D]">
                        <img
                          src={photoUrl}
                          alt={PROFILE.fullName}
                          className={`h-full w-full transition-transform duration-300 ${CIRCLE_FRAMING_CLASS[framing]}`}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => avatarInputRef.current?.click()}
                        title="تغيير الصورة الشخصية"
                        aria-label="تغيير الصورة الشخصية"
                        className="absolute right-1.5 bottom-1.5 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0B1222] bg-[#16213A] text-[#F8FAFC] shadow-lg transition-colors hover:bg-[#38BDF8] hover:text-[#061325]"
                      >
                        <Camera className="h-4 w-4" />
                      </button>

                      {customPhotoUrl && (
                        <button
                          type="button"
                          onClick={handleResetDefaultPhoto}
                          title="العودة للصورة الأساسية"
                          aria-label="العودة للصورة الأساسية"
                          className="absolute bottom-1.5 left-1.5 inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0B1222] bg-[#16213A] text-[#CBD5E1] shadow-lg transition-colors hover:bg-[#1E2D48] hover:text-[#F8FAFC]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Subtle Zoom Selector for Avatar */}
                    <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#070B14]/70 p-0.5">
                      {(
                        [
                          {id: 'portrait', label: 'قريبة'},
                          {id: 'balanced', label: 'متوسطة'},
                          {id: 'full', label: 'كاملة'},
                        ] as {id: PhotoFraming; label: string}[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleChangeFraming(opt.id)}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                            framing === opt.id
                              ? 'bg-[#38BDF8] text-[#061325]'
                              : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {avatarError && (
                  <p role="alert" className="mt-3 text-xs text-rose-300">
                    {avatarError}
                  </p>
                )}

                <p className="mt-6 max-w-2xl text-base leading-8 text-[#CBD5E1] sm:text-[17px]">
                  {PROFILE.bio}
                </p>

                {/* Primary Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={REAL_CV_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#38BDF8] px-6 py-2.5 text-sm font-semibold text-[#061325] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#7DD3FC]"
                  >
                    <FileText className="h-4 w-4" />
                    <span>عرض الـ CV (PDF)</span>
                  </a>

                  <a
                    href={LIVE_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.12] bg-[#0B1222] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:bg-[#142038]"
                  >
                    <span>تطبيق مفقودات / لقيتك</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => goToTab('skills')}
                    className="inline-flex min-h-[46px] shrink-0 items-center gap-1.5 px-3 text-sm font-medium text-[#94A3B8] underline-offset-8 transition-colors hover:text-[#38BDF8] hover:underline"
                  >
                    <span>المهارات والخبرة</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </button>
                </div>

                {/* Unboxed Quick Utility Links */}
                <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.08] pt-5 text-xs text-[#94A3B8] sm:text-sm">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    dir="ltr"
                    className="font-mono text-xs transition-colors hover:text-[#F8FAFC]"
                  >
                    {PROFILE.email}
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={REAL_CV_PDF_URL}
                    download="Ahmed_Saber_Ahmed_IT_Support_CV.pdf"
                    className="inline-flex items-center gap-1.5 font-medium text-[#CBD5E1] transition-colors hover:text-[#38BDF8]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>تحميل CV</span>
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="./cv.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#CBD5E1] transition-colors hover:text-[#38BDF8]"
                  >
                    نسخة الويب للطباعة
                  </a>
                </div>
              </div>
            </section>

            {/* Elevated 4-column Summary Bento Strip */}
            <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_SUMMARY_STRIP.map((item) => (
                <div
                  key={item.label}
                  className="card-luxury rounded-2xl border border-white/[0.08] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/40"
                >
                  <dt className="text-xs font-medium text-[#94A3B8]">{item.label}</dt>
                  <dd className="font-display mt-2 text-sm font-bold text-[#F8FAFC] sm:text-base">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Tasteful Kinetic Capabilities Marquee Ribbon */}
            <div
              className="mt-10 overflow-hidden border-y border-white/[0.08] py-4"
              dir="ltr"
              aria-hidden="true"
            >
              <div className="marquee-track items-center gap-10">
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                  <span
                    key={`${item}-${idx}`}
                    className="flex shrink-0 items-center gap-10 font-mono text-xs tracking-wide text-[#94A3B8] sm:text-sm"
                  >
                    <span>{item}</span>
                    <span className="text-[#38BDF8]/60">·</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Featured Graduation Project Showcase */}
            <article className="card-luxury mt-12 overflow-hidden rounded-[24px] border border-white/[0.09] transition-colors duration-200 hover:border-[#38BDF8]/35">
              <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                <button
                  type="button"
                  onClick={() => setSelectedProject(GRADUATION_PROJECT)}
                  className="group relative block overflow-hidden bg-[#070B14] text-right lg:col-span-7"
                  aria-label={`عرض تفاصيل مشروع ${GRADUATION_PROJECT.title}`}
                >
                  <SafeImage
                    src={GRADUATION_PROJECT.imageUrl}
                    alt={GRADUATION_PROJECT.imageAlt}
                    fallbackTitle={GRADUATION_PROJECT.title}
                    className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <span>{GRADUATION_PROJECT.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">2026</span>
                    </div>

                    <h2 className="font-display mt-3 text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                      {GRADUATION_PROJECT.title}
                    </h2>

                    <p
                      className="mt-2 font-mono text-xs text-[#38BDF8]"
                      dir="ltr"
                      style={{textAlign: 'right'}}
                    >
                      {GRADUATION_PROJECT.metaLine}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-[#CBD5E1] sm:text-[15px]">
                      {GRADUATION_PROJECT.description}
                    </p>

                    {GRADUATION_PROJECT.workflow && activeWorkflow && (
                      <div className="mt-6 border-t border-white/[0.08] pt-5">
                        <div
                          className="flex flex-wrap gap-1 rounded-xl bg-[#070B14] p-1"
                          role="tablist"
                          aria-label="خطوات عمل تطبيق مفقودات لقيتك"
                        >
                          {GRADUATION_PROJECT.workflow.map((step) => {
                            const selected = step.id === activeWorkflow.id;
                            return (
                              <button
                                key={step.id}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() => setActiveWorkflowId(step.id)}
                                className={`min-h-[38px] flex-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                                  selected
                                    ? 'bg-[#38BDF8] text-[#061325]'
                                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                                }`}
                              >
                                {step.label.replace(/^\d+\.\s*/, '')}
                              </button>
                            );
                          })}
                        </div>
                        <p className="mt-3 text-xs leading-6 text-[#94A3B8] sm:text-sm">
                          <span className="font-semibold text-[#F8FAFC]">
                            {activeWorkflow.title}:{' '}
                          </span>
                          {activeWorkflow.summary}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={LIVE_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#061325] transition-colors hover:bg-[#7DD3FC]"
                    >
                      <span>تجربة التطبيق</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(GRADUATION_PROJECT)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-medium text-[#CBD5E1] underline-offset-4 transition-colors hover:text-[#38BDF8] hover:underline"
                    >
                      <span>التفاصيل الكاملة</span>
                      <ArrowUpLeft className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* TAB 2: Skills, Experience, Diagnostics, Education & Languages */}
        {activeTab === 'skills' && (
          <div key="skills" className="animate-view-in mx-auto max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24">
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-[#38BDF8]">الملف المهني الكامل</p>
                <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                  المهارات والخبرة العملية
                </h1>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={REAL_CV_PDF_URL}
                  download="Ahmed_Saber_Ahmed_IT_Support_CV.pdf"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#061325] transition-colors hover:bg-[#7DD3FC]"
                >
                  <Download className="h-4 w-4" />
                  <span>تحميل CV (PDF)</span>
                </a>
                <button
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#0E1627] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:bg-[#142038]"
                >
                  <FileText className="h-4 w-4" />
                  <span>معاينة سريعة</span>
                </button>
              </div>
            </div>

            {/* Interactive IT Diagnostic Commands Quick Reference */}
            <section className="mt-10">
              <div className="flex items-center gap-2 text-sm font-medium text-[#38BDF8]">
                <Terminal className="h-4 w-4" />
                <span>أوامر الفحص والتشخيص اليومية</span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {DIAGNOSTIC_COMMANDS.map((item) => {
                  const isCopied = copiedField === item.cmd;
                  return (
                    <div
                      key={item.cmd}
                      className="card-luxury flex flex-col justify-between rounded-2xl border border-white/[0.08] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/40"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 rounded-lg bg-[#070B14] px-3 py-2">
                          <code dir="ltr" className="font-mono text-xs text-[#38BDF8]">
                            {item.cmd}
                          </code>
                          <button
                            type="button"
                            onClick={() => void handleCopy(item.cmd, item.cmd)}
                            aria-label={`نسخ الأمر ${item.cmd}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#94A3B8] transition-colors hover:bg-[#142038] hover:text-[#F8FAFC]"
                          >
                            {isCopied ? (
                              <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                        <h3 className="font-display mt-3.5 text-sm font-bold text-[#F8FAFC]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-6 text-[#94A3B8]">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Experience Section */}
            <section className="mt-14 border-t border-white/[0.08] pt-12">
              <p className="text-sm font-medium text-[#38BDF8]">01. الخبرة العملية</p>
              {EXPERIENCE.map((exp) => (
                <div
                  key={exp.id}
                  className="card-luxury mt-5 rounded-[22px] border border-white/[0.09] p-6 sm:p-8"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <h2
                        className="font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl"
                        dir="ltr"
                        style={{textAlign: 'right'}}
                      >
                        {exp.role}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-[#38BDF8]">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-[#94A3B8] tabular-nums">
                      {exp.period}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-3 border-t border-white/[0.08] pt-5 text-sm leading-7 text-[#CBD5E1] sm:text-[15px]">
                    {exp.highlights.map((line, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-mono text-xs leading-7 text-[#38BDF8] tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Technical & Soft Skills (7 Categories) */}
            <section className="mt-16 border-t border-white/[0.08] pt-12">
              <p className="text-sm font-medium text-[#38BDF8]">02. المهارات التقنية والشخصية</p>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                مجالات الدعم الفني والأنظمة والأتمتة
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
                {SKILL_CATEGORIES.map((category) => (
                  <div
                    key={category.id}
                    className="border-t border-white/[0.08] pt-6"
                  >
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      <span className="ml-2 font-mono text-xs text-[#38BDF8] tabular-nums">
                        {category.index}.
                      </span>
                      {category.title}
                    </h3>
                    <p
                      className="mt-1 font-mono text-xs text-[#94A3B8]"
                      dir="ltr"
                      style={{textAlign: 'right'}}
                    >
                      {category.subtitle}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm leading-7 text-[#CBD5E1]">
                      {category.items.map((item, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span aria-hidden="true" className="text-[#38BDF8]">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education & Languages */}
            <section className="mt-16 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-12 md:grid-cols-2">
              <div className="card-luxury rounded-[22px] border border-white/[0.09] p-6 sm:p-7">
                <p className="text-xs font-medium text-[#38BDF8]">03. التعليم</p>
                <h3 className="font-display mt-3 text-xl font-bold text-[#F8FAFC]">
                  {PROFILE.degree}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#CBD5E1]">
                  {PROFILE.institution}
                </p>
                <p className="mt-1 text-xs text-[#94A3B8] tabular-nums">
                  سنة التخرج: {PROFILE.graduationYear}
                </p>
              </div>

              <div className="card-luxury rounded-[22px] border border-white/[0.09] p-6 sm:p-7">
                <p className="text-xs font-medium text-[#38BDF8]">04. اللغات</p>
                <ul className="mt-4 divide-y divide-white/[0.08]">
                  {LANGUAGES.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="font-display text-base font-semibold text-[#F8FAFC]">
                        {lang.name}
                      </span>
                      <span className="text-sm text-[#CBD5E1]">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Focus Areas */}
            <section className="mt-16 border-t border-white/[0.08] pt-12">
              <p className="text-sm font-medium text-[#38BDF8]">05. مجالات التركيز</p>
              <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                {FOCUS_AREAS.map((area) => (
                  <article
                    key={area.id}
                    className="card-luxury group flex h-full flex-col overflow-hidden rounded-[22px] border border-white/[0.09] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/40"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(area)}
                      className="block w-full overflow-hidden bg-[#070B14] text-right"
                      aria-label={`عرض تفاصيل ${area.title}`}
                    >
                      <SafeImage
                        src={area.imageUrl}
                        alt={area.imageAlt}
                        fallbackTitle={area.title}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs text-[#94A3B8]">
                          {area.index}. {area.category}
                        </p>
                        <h3 className="font-display mt-2 text-xl font-bold text-[#F8FAFC]">
                          {area.title}
                        </h3>
                        <p
                          className="mt-2 font-mono text-xs text-[#94A3B8]"
                          dir="ltr"
                          style={{textAlign: 'right'}}
                        >
                          {area.metaLine}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-[#CBD5E1]">
                          {area.description}
                        </p>
                      </div>

                      <div className="mt-5">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(area)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#38BDF8] underline-offset-4 hover:underline"
                        >
                          <span>قراءة التفاصيل</span>
                          <ArrowUpLeft className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: AI Assistant */}
        {activeTab === 'assistant' && (
          <div key="assistant" className="animate-view-in">
            <AiAssistant />
          </div>
        )}

        {/* TAB 4: Dedicated WhatsApp & Direct Contact Tab */}
        {activeTab === 'contact' && (
          <div key="contact" className="animate-view-in mx-auto max-w-6xl px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-[#22C55E]">تواصل فوري ومباشر</p>
                <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                  تواصل معي على واتساب مباشرة
                </h1>
                <p className="mt-4 max-w-xl text-base leading-8 text-[#94A3B8]">
                  أسرع طريقة للتواصل معي بخصوص فرص العمل الحر أو الدعم الفني IT Technical Support هي فتح محادثة واتساب مباشرة على{' '}
                  <span className="font-mono text-[#F8FAFC] tabular-nums" dir="ltr">
                    {PROFILE.phone}
                  </span>
                  .
                </p>

                <div className="card-luxury mt-8 rounded-[24px] border border-white/[0.1] p-6 sm:p-8">
                  <label
                    htmlFor="whatsapp-message"
                    className="font-display block text-sm font-semibold text-[#F8FAFC]"
                  >
                    رسالتك الجاهزة (يمكنك تعديلها أو الإرسال مباشرة)
                  </label>
                  <textarea
                    id="whatsapp-message"
                    rows={4}
                    value={whatsappMessage}
                    onChange={(e) => setWhatsappMessage(e.target.value)}
                    placeholder="اكتب رسالتك هنا..."
                    className="mt-3 w-full resize-none rounded-xl border border-white/[0.1] bg-[#070B14] p-4 text-sm leading-7 text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#22C55E] focus:outline-none"
                  />

                  <div className="mt-4 flex flex-col gap-2">
                    <span className="text-xs text-[#94A3B8]">قوالب سريعة:</span>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_WHATSAPP_TEMPLATES.map((template, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setWhatsappMessage(template)}
                          className={`rounded-lg border px-3 py-1.5 text-right text-xs transition-colors ${
                            whatsappMessage === template
                              ? 'border-[#22C55E]/70 bg-[#22C55E]/15 text-[#86EFAC]'
                              : 'border-white/[0.08] bg-[#070B14] text-[#CBD5E1] hover:border-white/20'
                          }`}
                        >
                          {idx === 0
                            ? 'فرصة عمل'
                            : idx === 1
                              ? 'بخصوص مشروع التخرج'
                              : 'تحديد مقابلة'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#22C55E] px-6 py-3 text-base font-bold text-[#052E16] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#4ADE80]"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>دخول إلى محادثة واتساب الآن</span>
                  </a>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-5 lg:pt-20">
                <div className="card-luxury rounded-[20px] border border-white/[0.09] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#94A3B8]">LinkedIn</span>
                    <ExternalLink className="h-4 w-4 text-[#38BDF8]" />
                  </div>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="mt-2.5 block truncate font-mono text-sm font-medium text-[#F8FAFC] transition-colors hover:text-[#38BDF8]"
                  >
                    {PROFILE.linkedinLabel}
                  </a>
                </div>

                <div className="card-luxury rounded-[20px] border border-white/[0.09] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#94A3B8]">البريد الإلكتروني</span>
                    <Mail className="h-4 w-4 text-[#38BDF8]" />
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    dir="ltr"
                    className="mt-2.5 block truncate font-mono text-sm font-medium text-[#F8FAFC] transition-colors hover:text-[#38BDF8]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopy(PROFILE.email, 'email')}
                    className="mt-4 inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-lg border border-white/[0.09] bg-[#070B14] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/60 hover:text-[#F8FAFC]"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span>تم نسخ البريد</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>نسخ البريد</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="card-luxury rounded-[20px] border border-white/[0.09] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#94A3B8]">رقم الهاتف / واتساب</span>
                    <Phone className="h-4 w-4 text-[#38BDF8]" />
                  </div>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    dir="ltr"
                    className="mt-2.5 block font-mono text-base font-medium text-[#F8FAFC] tabular-nums transition-colors hover:text-[#38BDF8]"
                  >
                    {PROFILE.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopy(PROFILE.phone, 'phone')}
                    className="mt-4 inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-lg border border-white/[0.09] bg-[#070B14] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/60 hover:text-[#F8FAFC]"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span>تم نسخ الرقم</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>نسخ الرقم</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="no-print border-t border-white/[0.08] py-7">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-[#94A3B8] sm:flex-row sm:px-8">
          <p dir="ltr">
            © <span className="tabular-nums">{PROFILE.graduationYear}</span> {PROFILE.fullName} — {PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => goToTab('overview')} className="hover:text-[#F8FAFC]">
              الرئيسية
            </button>
            <button type="button" onClick={() => goToTab('skills')} className="hover:text-[#F8FAFC]">
              المهارات والخبرة
            </button>
            <button type="button" onClick={() => goToTab('assistant')} className="hover:text-[#F8FAFC]">
              المساعد الذكي
            </button>
            <button type="button" onClick={() => goToTab('contact')} className="hover:text-[#F8FAFC]">
              واتساب والتواصل
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
        onAskAssistant={() => goToTab('assistant')}
      />
      <CvSheetModal
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        photoUrl={photoUrl}
        framing={framing}
      />
    </div>
  );
}
