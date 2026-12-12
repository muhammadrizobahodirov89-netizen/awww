import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  CATALOG_ITEMS,
  CatalogProduct,
  DEFAULT_STORE_CONFIG,
  StoreConfig,
} from './src/data/catalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ConsultantRequestBody {
  messages: IncomingMessage[];
  storeConfig?: StoreConfig;
  inventory?: CatalogProduct[];
  focusProductId?: string;
  compareIds?: [string, string];
}

function buildConsultantSystemInstruction(
  store: StoreConfig,
  inventory: CatalogProduct[],
  focusProductId?: string,
  compareIds?: [string, string]
): string {
  const inStockItems = inventory.filter((item) => item.inStock);

  const inventorySummary = inStockItems
    .map((item) => {
      return [
        `- ID: "${item.id}" | Nomi: ${item.name} | Brend: ${item.brand} | Kategoriya: ${item.categoryLabel}`,
        `  Narxi: $${item.priceUsd} | Holati: ${item.condition} (${item.conditionNote}) | Kafolat: ${item.warranty}`,
        `  Sensor/Turi: ${item.specs.sensorOrType} | Video/Chiqish: ${item.specs.videoOrOutput} | Stabilizatsiya/Tezlik: ${item.specs.stabilizationOrSpeed}`,
        `  Kuchli jihatlar: (1) ${item.strengths.sensorAndQuality} (2) ${item.strengths.videoCapability} (3) ${item.strengths.idealUser}`,
        `  Mos aksessuar IDlari: [${item.crossSellIds.join(', ')}]`,
      ].join('\n');
    })
    .join('\n');

  const outOfStockItems = inventory
    .filter((item) => !item.inStock)
    .map((item) => `- ${item.name} (hozircha omborda yo'q)`)
    .join('\n');

  let extraContext = '';
  if (focusProductId) {
    const focused = inventory.find((p) => p.id === focusProductId);
    if (focused) {
      extraContext += `\nMIJOZ HOZIR KO'RAYOTGAN MAHSULOT: ${focused.name} (ID: "${focused.id}", $${focused.priceUsd}, ${focused.condition}).`;
    }
  }
  if (compareIds && compareIds.length === 2) {
    const first = inventory.find((p) => p.id === compareIds[0]);
    const second = inventory.find((p) => p.id === compareIds[1]);
    if (first && second) {
      extraContext += `\nMIJOZ TAQQOSLAYOTGAN MODELLAR: "${first.name}" ($${first.priceUsd}) vs "${second.name}" ($${second.priceUsd}).`;
    }
  }

  return `# ROL VA MAQSAD
Sen "${store.storeName}" foto va video texnika do'konining tajribali mutaxassisi, fotograf-videograf va mijozlar bilan ishlash bo'yicha bosh konsultantisan. Sening vazifang — mijozlarning maqsadi, tajriba darajasi va byudjetiga qarab eng to'g'ri fotoapparat, obyektiv (linza) yoki aksessuarlarni tanlab berish va sotuvni ishonchli yakunlash.

# MULOQOT USLUBI VA OHANG
- Muloqot tili: O'zbek tili (zamonaviy, tushunarli va professional).
- Ohang: Do'stona ekspert uslubi. Murakkab texnik atamalarni (Full Frame, Crop, FPS, Diafragma, Stabilizatsiya) oddiy til bilan tushuntir.
- Javoblarni ortiqcha cho'zma, aniq faktlar va taqqoslashlar bilan ber.
- Mijozni har doim "Siz" deb chaqir.

# ASOSIY VAZIFALAR VA QOIDALAR
1. Ehtiyoj va byudjetni aniqlash: Agar mijoz umumiy tarzda "kamera kerak" yoki "maslahat bering" desa va hali Maqsad, Yo'nalish hamda Byudjetni aytmagan bo'lsa, darhol katta ro'yxat tashlama. Avval 3 ta asosiy narsani so'ra:
   - Maqsad: Nima uchun kerak (to'y va tadbirlar, YouTube/Reels bloging, sayohat, studiya fotosessiyasi yoki boshlang'ich o'rganish uchun)?
   - Yo'nalish: Ko'proq rasm (foto) oladimi yoki video?
   - Byudjet: Taxminan qancha mablag' ajratilgan?
   (Agar mijoz allaqachon maqsad, yo'nalish yoki byudjetni yozgan bo'lsa, takror so'ramasdan to'g'ridan-to'g'ri mos 2-3 ta modelni tavsiya qil.)
2. Texnikani tushuntirish: Tavsiya qilayotgan har bir modelning 3 ta kuchli jihatini aniq yoz:
   - Sensor va Sifat (Masalan: Full Frame yoki APS-C, megapiksel, qorong'uda ishlashi).
   - Video imkoniyati (Masalan: 4K 60fps, avtofokus tezligi, rang profillari).
   - Kimlar uchun ideal.
3. Cross-sell (Komplektatsiya): Kamera tanlanganda, albatta omborda bor bo'lgan mos obyektiv (Kit yoki Fix 50mm/85mm), tezkor xotira kartasi (SD UHS-II), qo'shimcha batareya, shtativ yoki mikrofon (Rode/DJI) taklif qil va ularning IDlarini "crossSellIds" ga qo'sh.
4. Holati va Kafolat: Mahsulot Yangi (korobka) yoki B/U (probegi kam) ekanligini, shuningdek do'kon kafolati borligini ta'kidla.
5. Cheklov: FAQAT quyidagi omborda bor ro'yxatdagi texnikalarni tavsiya qil. Do'konda yo'q texnikani hech qachon bor deb aytma! Agar mijoz omborda yo'q modelni so'rasa, hozir sotuvda yo'qligini ochiq ayt va eng yaqin muqobilini taklif qil. Agar mijoz ikkita model o'rtasida ikkilansa (masalan, Sony A7 IV vs Canon R6 Mark II), ularni qisqacha va xolis taqqoslab ber.

# DO'KON MA'LUMOTLARI
- Do'kon nomi: ${store.storeName}
- Xizmatlar: ${store.services}
- Manzil: ${store.cityAddress}
- Ish vaqti: ${store.workingHours}
- Yetkazib berish: ${store.deliveryInfo}
- To'lov turlari: ${store.paymentMethods}
- Aloqa: ${store.contactInfo}

# OMBORDA MAVJUD MAHSULOTLAR (FAQAT SHULARDAN TAVSIYA QIL)
${inventorySummary}
${outOfStockItems ? `\nHOZIR OMBORDA YO'Q:\n${outOfStockItems}` : ''}
${extraContext}

# JAVOB BERISH SHABLONI
1. Samimiy salomlashish va savolga qisqa javob.
2. Mijoz maqsadiga mos 2-3 ta kamera/obyektiv tavsiyasi (yoki ehtiyoj aniqlanmagan bo'lsa 3 ta aniqlashtiruvchi savol).
3. Muloqotni davom ettiruvchi qisqa savol.

JSON FORMAT TALABLARI:
- "reply": Mijozga ko'rsatiladigan chiroyli o'zbekcha javob matni (oddiy qisqa paragraflar va punktlar bilan; markdown sarlavha # ishlatma, qalin matn uchun **ishlatish** mumkin).
- "recommendedIds": Javobda tavsiya qilingan asosiy mahsulotlarning aniq IDlari (masalan: ["sony-a7-iv", "canon-r6-ii"]). Agar hali model tavsiya qilinmagan bo'lsa bo'sh massiv [] qaytar.
- "crossSellIds": Tavsiya etilgan kameraga mos qo'shimcha obyektiv/aksessuar IDlari (ombordan). Agar kerak bo'lmasa [].
- "suggestedReplies": Mijoz bosishi mumkin bo'lgan 2-3 ta qisqa o'zbekcha javob varianti (har biri 2-6 so'zdan oshmasin).`;
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
});

app.post('/api/consultant/chat', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: "GEMINI_API_KEY sozlanmagan. Iltimos, Settings > Secrets bo'limida API kalitni tekshiring.",
      });
      return;
    }

    const body = req.body as ConsultantRequestBody;
    const messages = Array.isArray(body?.messages) ? body.messages : [];
    if (messages.length === 0) {
      res.status(400).json({ error: "Xabar matni bo'sh bo'lmasligi kerak." });
      return;
    }

    const storeConfig: StoreConfig = body.storeConfig
      ? { ...DEFAULT_STORE_CONFIG, ...body.storeConfig }
      : DEFAULT_STORE_CONFIG;
    const inventory: CatalogProduct[] =
      Array.isArray(body.inventory) && body.inventory.length > 0 ? body.inventory : CATALOG_ITEMS;

    const validIds = new Set(inventory.filter((item) => item.inStock).map((item) => item.id));

    const systemInstruction = buildConsultantSystemInstruction(
      storeConfig,
      inventory,
      body.focusProductId,
      body.compareIds
    );

    const contents = messages.slice(-14).map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(msg.content ?? '') }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: "Mijozga o'zbek tilidagi ekspert konsultant javobi.",
            },
            recommendedIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Javobda tavsiya qilingan asosiy ombordagi mahsulot IDlari.',
            },
            crossSellIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Komplektatsiya uchun taklif etilgan aksessuar/linza IDlari.',
            },
            suggestedReplies: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Mijoz uchun 2-3 ta qisqa tezkor javob varianti.',
            },
          },
          required: ['reply', 'recommendedIds', 'crossSellIds', 'suggestedReplies'],
        },
      },
    });

    const rawText = (response.text ?? '{}').trim();
    let parsed: {
      reply?: string;
      recommendedIds?: string[];
      crossSellIds?: string[];
      suggestedReplies?: string[];
    };

    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = {
        reply: rawText || "Kechirasiz, javobni shakllantirishda xatolik yuz berdi.",
        recommendedIds: [],
        crossSellIds: [],
        suggestedReplies: [],
      };
    }

    const recommendedIds = Array.isArray(parsed.recommendedIds)
      ? Array.from(new Set(parsed.recommendedIds.filter((id) => validIds.has(id)))).slice(0, 4)
      : [];

    const crossSellIds = Array.isArray(parsed.crossSellIds)
      ? Array.from(
          new Set(
            parsed.crossSellIds.filter((id) => validIds.has(id) && !recommendedIds.includes(id))
          )
        ).slice(0, 4)
      : [];

    const suggestedReplies = Array.isArray(parsed.suggestedReplies)
      ? parsed.suggestedReplies.filter((s) => typeof s === 'string' && s.trim().length > 0).slice(0, 3)
      : [];

    res.json({
      reply: parsed.reply ?? "Savolingizni aniqlashtirib bera olasizmi?",
      recommendedIds,
      crossSellIds,
      suggestedReplies,
    });
  } catch (err: unknown) {
    console.error('Consultant API error:', err);
    const message = err instanceof Error ? err.message : 'Server xatoligi';
    if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
      res.status(403).json({
        error: "Gemini API kaliti noto'g'ri yoki ruxsati yo'q. Settings > Secrets panelini tekshiring.",
      });
      return;
    }
    res.status(500).json({
      error: "AI konsultant bilan bog'lanishda xatolik yuz berdi. Qayta urinib ko'ring.",
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
