import {RotateCcw, Send} from 'lucide-react';
import {type FormEvent, useEffect, useRef, useState} from 'react';
import {QUICK_AI_PROMPTS} from '../data/profile';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isError?: boolean;
};

const INITIAL_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  text: 'أهلاً بك! اسألني عن مؤهل أحمد الدراسي، مشروع التخرج «مفقودات / لقيتك»، مهاراته، أو طرق التواصل المباشرة معه.',
};

function renderSafeText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-[#F8FAFC]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, loading]);

  async function sendQuestion(rawQuestion: string) {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    const historyForApi = messages
      .filter((msg) => msg.id !== 'welcome' && !msg.isError)
      .map((msg) => ({role: msg.role, text: msg.text}));

    const userMessage: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setLastFailedPrompt(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          message: question,
          history: historyForApi,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        setLastFailedPrompt(question);
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            text:
              data.error ||
              'تعذر الحصول على إجابة حالياً. يرجى المحاولة مرة أخرى.',
            isError: true,
          },
        ]);
        return;
      }

      const replyText = data.reply;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: replyText,
        },
      ]);
    } catch {
      setLastFailedPrompt(question);
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text: 'تعذر الاتصال بالخادم. تأكد من الاتصال وحاول مرة أخرى.',
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendQuestion(input);
  }

  function handleReset() {
    if (loading) return;
    setMessages([INITIAL_MESSAGE]);
    setLastFailedPrompt(null);
    setInput('');
  }

  return (
    <section
      id="ai-assistant"
      className="no-print py-10 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#38BDF8]">المساعد الذكي</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              اسأل عن أحمد
            </h2>
            <p className="mt-4 max-w-md text-base leading-8 text-[#94A3B8]">
              محادثة مباشرة مدعومة بخدمة خادم آمنة تجيب بدقة عن بيانات أحمد المؤكدة، مشروع التخرج، المهارات، ومعلومات التواصل.
            </p>

            <div className="mt-8">
              <p className="text-xs font-medium text-[#94A3B8]">أسئلة سريعة مقترحة</p>
              <div className="mt-3 flex flex-col items-start gap-2">
                {QUICK_AI_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendQuestion(prompt)}
                    className="min-h-[40px] rounded-xl border border-white/[0.09] bg-[#10192D] px-4 py-2 text-right text-sm text-[#E2E8F0] transition-colors duration-150 hover:border-[#38BDF8]/60 hover:text-[#38BDF8] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Surface Column */}
          <div className="lg:col-span-7">
            <div className="rounded-[22px] border border-white/[0.09] bg-[#10192D] p-4 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                  مساعد البورتفوليو
                </h3>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={loading || messages.length <= 1}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:bg-[#17223A] hover:text-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>محادثة جديدة</span>
                </button>
              </div>

              <div
                ref={scrollContainerRef}
                className="chat-scroll flex h-[340px] flex-col gap-3 overflow-y-auto pl-1"
                aria-live="polite"
                aria-label="سجل المحادثة"
              >
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-7 sm:text-[15px] ${
                        isUser
                          ? 'self-end bg-[#38BDF8] font-medium text-[#061325]'
                          : msg.isError
                            ? 'self-start border border-rose-500/40 bg-rose-950/30 text-rose-200'
                            : 'self-start bg-[#090E1B] text-[#E2E8F0]'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">
                        {isUser ? msg.text : renderSafeText(msg.text)}
                      </p>
                    </div>
                  );
                })}

                {loading && (
                  <div className="self-start rounded-xl bg-[#090E1B] px-4 py-3 text-sm text-[#94A3B8]">
                    جارٍ إعداد الإجابة...
                  </div>
                )}
              </div>

              {lastFailedPrompt && !loading && (
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => void sendQuestion(lastFailedPrompt)}
                    className="text-xs font-medium text-[#38BDF8] underline-offset-4 hover:underline"
                  >
                    إعادة إرسال السؤال الأخير
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <label htmlFor="ai-question-input" className="sr-only">
                  اكتب سؤالك هنا
                </label>
                <input
                  id="ai-question-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                  maxLength={1000}
                  placeholder="اكتب سؤالك عن أحمد هنا..."
                  className="min-h-[46px] flex-1 rounded-xl border border-white/[0.1] bg-[#090E1B] px-4 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:border-[#38BDF8] focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#38BDF8] px-6 text-sm font-semibold text-[#061325] transition-colors duration-150 hover:bg-[#7DD3FC] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span>إرسال</span>
                  <Send className="h-4 w-4 rotate-180" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
