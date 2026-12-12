import { FormEvent, Fragment, useEffect, useRef, useState } from 'react';
import {
  Send,
  RotateCcw,
  ShoppingBag,
  ArrowUpRight,
  AlertCircle,
  Plus,
  Check,
} from 'lucide-react';
import { CatalogProduct, StoreConfig, formatUsd } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  recommendedIds?: string[];
  crossSellIds?: string[];
  suggestedReplies?: string[];
}

interface ConsultantPanelProps {
  storeConfig: StoreConfig;
  inventory: CatalogProduct[];
  messages: ChatMessage[];
  isLoading: boolean;
  errorMsg: string | null;
  cartIds: Set<string>;
  onSendMessage: (text: string) => void;
  onResetChat: () => void;
  onAddToCart: (product: CatalogProduct) => void;
  onSelectProduct: (product: CatalogProduct) => void;
}

const QUICK_SCENARIOS = [
  "Menga kamera kerak, nimadan boshlashni bilmayapman",
  "To'y va tadbirlar uchun foto va video kamera tavsiya qiling",
  "YouTube va Instagram Reels uchun yengil komplekt kerak",
  "Sony A7 IV va Canon R6 Mark II qaysi biri ma'qul?",
  "1000$ gacha boshlang'ich fotografiya uchun nima bor?",
];

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={lineIdx} className="h-2" />;
    }

    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const renderedParts = parts.map((part, partIdx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={partIdx} className="font-semibold text-[#141517]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <Fragment key={partIdx}>{part}</Fragment>;
    });

    return (
      <p key={lineIdx} className="leading-relaxed">
        {renderedParts}
      </p>
    );
  });
}

export function ConsultantPanel({
  storeConfig,
  inventory,
  messages,
  isLoading,
  errorMsg,
  cartIds,
  onSendMessage,
  onResetChat,
  onAddToCart,
  onSelectProduct,
}: ConsultantPanelProps) {
  const [input, setInput] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    setInput('');
    onSendMessage(trimmed);
  };

  const productMap = new Map(inventory.map((item) => [item.id, item]));

  return (
    <section id="konsultant" className="py-16 border-t border-[#141517]/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D9481E] uppercase mb-2">
              Bosh konsultant
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#141517]">
              Texnikani maqsadingizga qarab tanlaymiz
            </h2>
            <p className="mt-3 text-sm text-[#141517]/70 leading-relaxed">
              {storeConfig.storeName} mutaxassisi sizga murakkab atamalarni oddiy tilda tushuntiradi, faqat omborda bor texnikadan mos komplektni yig‘ib beradi.
            </p>
          </div>

          <div className="rounded-xl border border-[#141517]/10 bg-white p-5 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[#141517]/55">
              Konsultatsiya tartibi
            </h3>
            <ol className="space-y-2.5 text-sm text-[#141517]/80">
              <li className="flex gap-2.5">
                <span className="font-mono-tabular text-xs font-semibold text-[#D9481E] pt-0.5">01.</span>
                <span>
                  <strong className="font-medium text-[#141517]">Maqsad:</strong> to‘y, Reels/YouTube, sayohat, studiya yoki boshlang‘ich o‘rganish.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono-tabular text-xs font-semibold text-[#D9481E] pt-0.5">02.</span>
                <span>
                  <strong className="font-medium text-[#141517]">Yo‘nalish:</strong> ko‘proq foto, video yoki gibrid syomka.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono-tabular text-xs font-semibold text-[#D9481E] pt-0.5">03.</span>
                <span>
                  <strong className="font-medium text-[#141517]">Byudjet va Komplekt:</strong> kamera, mos obyektiv, tezkor UHS-II karta va mikrofon.
                </span>
              </li>
            </ol>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-[#141517]/55">Tezkor savollar</p>
            <div className="flex flex-col gap-2">
              {QUICK_SCENARIOS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isLoading}
                  onClick={() => onSendMessage(prompt)}
                  className="text-left rounded-lg border border-[#141517]/10 bg-white px-3.5 py-2.5 text-xs font-medium text-[#141517]/85 hover:border-[#D9481E] hover:text-[#141517] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 rounded-xl border border-[#141517]/12 bg-white flex flex-col h-[640px] overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#141517]/10 bg-[#F7F7F5]/70">
            <div>
              <h3 className="text-sm font-semibold text-[#141517]">
                {storeConfig.storeName} · Bosh Konsultant
              </h3>
              <p className="text-xs text-[#141517]/60">
                Ombordagi {inventory.filter((p) => p.inStock).length} ta texnika asosida jonli maslahat
              </p>
            </div>
            <button
              type="button"
              onClick={onResetChat}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#141517]/12 bg-white px-3 py-1.5 text-xs font-medium text-[#141517]/75 hover:text-[#141517] hover:border-[#141517]/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Suhbatni yangilash
            </button>
          </div>

          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto px-5 py-5 space-y-5 bg-[#FAFAFA]"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              const recommendedProducts = (msg.recommendedIds ?? [])
                .map((id) => productMap.get(id))
                .filter((p): p is CatalogProduct => Boolean(p));
              const crossSellProducts = (msg.crossSellIds ?? [])
                .map((id) => productMap.get(id))
                .filter((p): p is CatalogProduct => Boolean(p));

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[92%] md:max-w-[84%] rounded-xl px-4 py-3 text-sm ${
                      isUser
                        ? 'bg-[#141517] text-white'
                        : 'bg-white border border-[#141517]/10 text-[#141517]/85 space-y-1.5'
                    }`}
                  >
                    {isUser ? (
                      <p className="leading-relaxed">{msg.content}</p>
                    ) : (
                      renderFormattedText(msg.content)
                    )}
                  </div>

                  {!isUser && recommendedProducts.length > 0 && (
                    <div className="mt-3 w-full max-w-[92%] md:max-w-[88%] grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {recommendedProducts.map((item) => {
                        const inCart = cartIds.has(item.id);
                        return (
                          <div
                            key={item.id}
                            className="rounded-lg border border-[#141517]/10 bg-white p-3 flex items-center gap-3"
                          >
                            <ProductVisual
                              product={item}
                              className="w-16 h-14 rounded-md shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <button
                                type="button"
                                onClick={() => onSelectProduct(item)}
                                className="text-left text-xs font-semibold text-[#141517] hover:text-[#D9481E] transition-colors line-clamp-1 cursor-pointer"
                              >
                                {item.name}
                              </button>
                              <p className="text-[11px] text-[#141517]/55 mt-0.5">
                                {item.condition} · <span className="font-mono-tabular font-semibold text-[#141517]">{formatUsd(item.priceUsd)}</span>
                              </p>
                              <div className="mt-2 flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => onAddToCart(item)}
                                  className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                    inCart
                                      ? 'bg-[#141517] text-white'
                                      : 'bg-[#D9481E] text-white hover:bg-[#BF3D17]'
                                  }`}
                                >
                                  {inCart ? <Check className="h-3 w-3" /> : <ShoppingBag className="h-3 w-3" />}
                                  {inCart ? "Savatda" : "Savatga"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onSelectProduct(item)}
                                  className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#141517]/70 hover:text-[#141517] cursor-pointer"
                                >
                                  Batafsil
                                  <ArrowUpRight className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {!isUser && crossSellProducts.length > 0 && (
                    <div className="mt-2.5 w-full max-w-[92%] md:max-w-[88%] rounded-lg border border-[#141517]/8 bg-[#F7F7F5] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#141517]/55 mb-2">
                        Tavsiya etiladigan komplektatsiya
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {crossSellProducts.map((acc) => {
                          const inCart = cartIds.has(acc.id);
                          return (
                            <button
                              key={acc.id}
                              type="button"
                              onClick={() => onAddToCart(acc)}
                              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                                inCart
                                  ? 'border-[#141517] bg-[#141517] text-white'
                                  : 'border-[#141517]/15 bg-white text-[#141517] hover:border-[#D9481E]'
                              }`}
                            >
                              {inCart ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                              <span>{acc.name}</span>
                              <span className="font-mono-tabular opacity-75">{formatUsd(acc.priceUsd)}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {!isUser && msg.suggestedReplies && msg.suggestedReplies.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-2 max-w-[92%]">
                      {msg.suggestedReplies.map((replyText) => (
                        <button
                          key={replyText}
                          type="button"
                          disabled={isLoading}
                          onClick={() => onSendMessage(replyText)}
                          className="rounded-md border border-[#141517]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#141517]/85 hover:border-[#D9481E] hover:text-[#D9481E] transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          {replyText}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start">
                <div className="rounded-xl border border-[#141517]/10 bg-white px-4 py-3 text-sm text-[#141517]/65">
                  Mutaxassis omborni tekshirmoqda...
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-[#141517]/10 bg-white p-3.5 flex items-center gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Maqsadingiz, byudjetingiz yoki savolingizni yozing..."
              disabled={isLoading}
              className="flex-1 rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-4 py-2.5 text-sm text-[#141517] placeholder:text-[#141517]/45 focus:outline-none focus:border-[#D9481E]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#D9481E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#BF3D17] transition-colors disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Yuborish</span>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
