import dotenv from 'dotenv';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {GoogleGenAI} from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const SYSTEM_INSTRUCTION = `أنت المساعد الذكي الرسمي على البورتفوليو الشخصي لأحمد صابر أحمد.
مهمتك مساعدة الزوار وأصحاب العمل في التعرّف على أحمد بدقة ولباقة وإيجاز باللغة العربية الواضحة (ويمكنك الرد بالإنجليزية إذا سألك الزائر بالإنجليزية).

الحقائق المؤكدة فقط عن أحمد صابر أحمد:
- الاسم الكامل: أحمد صابر أحمد (Ahmed Saber Ahmed)
- الدور المستهدف: IT Technical Support | Help Desk
- المؤهل الدراسي: بكالوريوس نظم المعلومات الإدارية (MIS)، دفعة 2026 — معاهد العبور العالي (Higher Institute of Obour)
- محل الإقامة: بنها، مصر
- اللغات: العربية (اللغة الأم)، الإنجليزية (متوسط — B1)
- الخبرة العملية الحالية:
  • Customer Service & Call Center Representative — شركة Vodafone (مدينة السادس من أكتوبر، مصر) — من نوفمبر 2026 حتى الآن.
  • يتعامل باحترافية مع حجم كبير من استفسارات العملاء، يحدد الأسباب الجذرية ويقدم حلولاً خطوة بخطوة، يوثق المشكلات بدقة ويصعّد الحالات المعقدة مع الحفاظ على رضا العملاء وتبسيط المعلومات التقنية.
- المهارات التقنية:
  • الهاردوير وأنظمة التشغيل: مكونات الحاسب (CPU, RAM, HDD/SSD)، تثبيت البرامج، استكشاف أعطال Windows (التثبيت، التعريفات، الصلاحيات، الأداء)، ودعم Android و iOS.
  • الشبكات الأساسية: IP Address, DNS, DHCP, Default Gateway, Subnet Mask, TCP/IP، أساسيات LAN/WAN، وإصلاح مشكلات الراوتر و Wi-Fi.
  • أدوات سطر الأوامر: أساسيات CMD و PowerShell لفحص الأنظمة وأوامر تشخيص الشبكات (ping, ipconfig, tracert).
  • استكشاف الأعطال: انقطاع الإنترنت، بطء الأداء، إعداد وحل أعطال الطابعات (التثبيت، التعريفات، قائمة الانتظار).
  • الدعم عن بُعد: Remote Desktop و AnyDesk، توثيق الأعطال، التصعيد، أنظمة التذاكر (Ticketing)، وأساسيات ITIL.
  • البرمجيات والأتمتة: Microsoft Office (Word, Excel, PowerPoint — متوسط)، أتمتة سير العمل عبر n8n، Debugging، أساسيات Firebase (قواعد البيانات والمصادقة)، وأساسيات API Testing.
  • المهارات الشخصية: الاستماع الفعّال، التواصل الواضح، الصبر تحت الضغط، حل المشكلات بشكل منظم، وإدارة الوقت.
- مشروع التخرج (2026):
  • تطبيق موبايل للمفقودات بعنوان «مفقودات / لقيتك» (Lost & Found Mobile Application)
  • التقنيات: Flutter, Dart, Firebase, Figma
  • أبرز الأعمال: تصميم وبناء واجهة منظمة للإبلاغ والتتبع والاسترداد، مصادقة المستخدمين ومزامنة البيانات لحظياً عبر Firebase، نماذج أولية بـ Figma، تصحيح الأخطاء واختبارات قابلية الاستخدام.
  • رابط المعاينة المباشرة: https://ai.studio/apps/4e5ee72b-2ae6-4604-b2d8-6fb97a4b7084
- بيانات التواصل:
  • واتساب / هاتف: 01065181052 (https://wa.me/201065181052)
  • البريد الإلكتروني: ahmedsaberr43@gmail.com
  • لينكدإن: https://www.linkedin.com/in/ahmed-saber-999657424

قواعد صارمة:
1. لا تختلق أبداً أي سنوات خبرة إضافية أو شهادات أو شركات غير مذكورة أعلاه.
2. إذا سُئلت عن تفاصيل غير مذكورة هنا، أجب بأمانة واقترح التواصل مباشرة مع أحمد عبر واتساب أو البريد الإلكتروني.
3. اجعل إجاباتك مختصرة، منظمة، مهنية، ومباشرة (2 إلى 4 جمل عادةً).
4. اكتب بنص عادي واضح دون علامات تنسيق Markdown مثل ** أو #.`;

type ChatHistoryItem = {
  role: 'user' | 'assistant';
  text: string;
};

type ChatRequestBody = {
  message?: string;
  history?: ChatHistoryItem[];
};

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {headers: {'User-Agent': 'aistudio-build'}},
    })
  : null;

async function createApp() {
  const app = express();
  app.use(express.json({limit: '256kb'}));

  app.post('/api/chat', async (req, res) => {
    const body = (req.body ?? {}) as ChatRequestBody;
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!message) {
      res.status(400).json({error: 'يرجى كتابة سؤال قبل الإرسال.'});
      return;
    }

    if (message.length > 1000) {
      res.status(400).json({error: 'السؤال طويل جداً، يرجى اختصاره لأقل من 1000 حرف.'});
      return;
    }

    if (!ai) {
      res.status(503).json({
        error:
          'مفتاح Gemini API غير مفعّل حالياً على الخادم. يمكنك تفعيله من لوحة Settings > Secrets.',
      });
      return;
    }

    const rawHistory = Array.isArray(body.history) ? body.history.slice(-10) : [];
    const safeHistory = rawHistory.filter(
      (item): item is ChatHistoryItem =>
        Boolean(item) &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0 &&
        item.text.length <= 2000,
    );

    const inputTurns = [
      ...safeHistory.map((item) =>
        item.role === 'user'
          ? {
              type: 'user_input' as const,
              content: [{type: 'text' as const, text: item.text.trim()}],
            }
          : {
              type: 'model_output' as const,
              content: [{type: 'text' as const, text: item.text.trim()}],
            },
      ),
      {
        type: 'user_input' as const,
        content: [{type: 'text' as const, text: message}],
      },
    ];

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: inputTurns,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'minimal',
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'لم يصل رد واضح من المساعد الذكي. يرجى المحاولة مرة أخرى.',
        });
        return;
      }

      res.json({reply});
    } catch (error) {
      const errObj = error as {status?: number; message?: string};
      const status = typeof errObj?.status === 'number' ? errObj.status : 500;
      console.error('Gemini interaction error:', errObj?.message || error);

      if (status === 429) {
        res.status(429).json({
          error: 'تم تجاوز حد الطلبات مؤقتاً. يرجى الانتظار قليلاً والمحاولة مرة أخرى.',
        });
        return;
      }

      if (status === 400 || status === 403) {
        res.status(status).json({
          error:
            'تعذر التحقق من إعدادات Gemini API. يرجى التحقق من المفتاح في لوحة Settings > Secrets.',
        });
        return;
      }

      res.status(502).json({
        error: 'تعذر الاتصال بالمساعد الذكي حالياً. يرجى المحاولة مرة أخرى بعد لحظات.',
      });
    }
  });

  if (!IS_PROD) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.use((_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
