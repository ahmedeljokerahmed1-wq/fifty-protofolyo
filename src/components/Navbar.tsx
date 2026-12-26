import {Menu, MessageCircle, X} from 'lucide-react';
import {useState} from 'react';
import {buildWhatsAppUrl, PROFILE} from '../data/profile';

export type ActiveTab = 'overview' | 'skills' | 'assistant' | 'contact';

type NavbarProps = {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
};

const NAV_TABS: {id: ActiveTab; label: string}[] = [
  {id: 'overview', label: 'الرئيسية'},
  {id: 'skills', label: 'المهارات والخبرة'},
  {id: 'assistant', label: 'المساعد الذكي'},
  {id: 'contact', label: 'واتساب والتواصل'},
];

export function Navbar({activeTab, onSelectTab}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  function handleSelect(tab: ActiveTab) {
    onSelectTab(tab);
    setMobileOpen(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/[0.08] bg-[#070B14]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          dir="ltr"
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#F8FAFC] transition-colors hover:text-[#38BDF8]"
        >
          {PROFILE.shortName}
        </button>

        {/* Zone 2: 4 clean single-line tab controls */}
        <nav
          aria-label="أقسام البورتفوليو"
          className="hidden items-center gap-7 md:flex"
          role="tablist"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(tab.id)}
                className={`relative shrink-0 whitespace-nowrap py-5 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#38BDF8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (direct WhatsApp) + mobile drawer trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#22C55E] px-4 py-2 text-sm font-semibold text-[#052E16] transition-colors duration-150 hover:bg-[#4ADE80] md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>واتساب مباشر</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.09] text-[#F8FAFC] transition-colors hover:bg-[#10192D] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#090E1B] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="قائمة الجوال">
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelect(tab.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-right text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#10192D] text-[#38BDF8]'
                      : 'text-[#CBD5E1] hover:bg-[#10192D] hover:text-[#F8FAFC]'
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#22C55E] px-4 text-sm font-semibold text-[#052E16]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>واتساب مباشر</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
