import { useEffect, useMemo, useState } from 'react';
import {
  ShoppingBag,
  Search,
  MessageSquare,
  SlidersHorizontal,
  MapPin,
  Clock,
  Truck,
  CreditCard,
  Phone,
  Check,
} from 'lucide-react';
import {
  CATALOG_ITEMS,
  CatalogProduct,
  DEFAULT_STORE_CONFIG,
  HERO_IMAGE_URL,
  ProductCategory,
  StoreConfig,
  formatUsd,
  formatUzs,
} from './data/catalog';
import { ProductVisual } from './components/ProductVisual';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ComparisonSection } from './components/ComparisonSection';
import { ChatMessage, ConsultantPanel } from './components/ConsultantPanel';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { StoreSettingsModal } from './components/StoreSettingsModal';

const STORE_CONFIG_STORAGE_KEY = 'optikapro_store_config_v1';
const INVENTORY_STOCK_STORAGE_KEY = 'optikapro_stock_map_v1';

const CATEGORY_TABS: Array<{ key: 'all' | ProductCategory; label: string }> = [
  { key: 'all', label: 'Barchasi' },
  { key: 'camera', label: 'Kameralar' },
  { key: 'lens', label: 'Obyektivlar' },
  { key: 'stabilizer_drone', label: 'Dron va Stabilizator' },
  { key: 'lighting_audio', label: 'Chiroq va Ovoz' },
  { key: 'accessory', label: 'Aksessuarlar' },
];

function createWelcomeMessage(storeName: string): ChatMessage {
  return {
    id: 'welcome-msg',
    role: 'assistant',
    content: `Assalomu alaykum! **${storeName}** do'konining bosh konsultanti sizga yordam berishga tayyor.\n\nSizga eng to'g'ri kamera, obyektiv yoki stabilizatorni tanlab berishim uchun quyidagi 3 ta savolga qisqacha javob bering:\n1. **Maqsad:** Texnika nima uchun kerak (to'y va tadbirlar, YouTube/Reels bloging, sayohat, studiya fotosessiyasi yoki boshlang'ich o'rganish)?\n2. **Yo'nalish:** Ko'proq rasm (foto) olasizmi yoki video syomka qilasizmi?\n3. **Byudjet:** Taxminan qancha mablag' ajratgansiz?`,
    suggestedReplies: [
      "To'y va tadbirlar uchun foto-video",
      'YouTube va Reels bloging uchun',
      "Boshlang'ich o'rganish, 1000$ gacha",
    ],
  };
}

export default function App() {
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(() => {
    try {
      const saved = localStorage.getItem(STORE_CONFIG_STORAGE_KEY);
      if (saved) return { ...DEFAULT_STORE_CONFIG, ...JSON.parse(saved) };
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STORE_CONFIG;
  });

  const [stockMap, setStockMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(INVENTORY_STOCK_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return {};
  });

  const inventory = useMemo<CatalogProduct[]>(() => {
    return CATALOG_ITEMS.map((item) => ({
      ...item,
      inStock: stockMap[item.id] !== undefined ? stockMap[item.id] : item.inStock,
    }));
  }, [stockMap]);

  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Catalog filter state
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProductCategory>('all');
  const [conditionFilter, setConditionFilter] = useState<'all' | 'Yangi' | 'B/U'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Comparison state
  const cameraProducts = useMemo(
    () => inventory.filter((p) => p.category === 'camera' && p.inStock),
    [inventory]
  );
  const [compareLeftId, setCompareLeftId] = useState('sony-a7-iv');
  const [compareRightId, setCompareRightId] = useState('canon-r6-ii');

  // Modals & drawers
  const [activeProduct, setActiveProduct] = useState<CatalogProduct | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Consultant chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(storeConfig.storeName),
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_CONFIG_STORAGE_KEY, JSON.stringify(storeConfig));
    } catch {
      // ignore
    }
  }, [storeConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(INVENTORY_STOCK_STORAGE_KEY, JSON.stringify(stockMap));
    } catch {
      // ignore
    }
  }, [stockMap]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inventory.filter((item) => {
      if (!item.inStock) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (conditionFilter !== 'all' && item.condition !== conditionFilter) return false;
      if (q) {
        const haystack = `${item.name} ${item.brand} ${item.categoryLabel} ${item.specs.idealFor}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [inventory, selectedCategory, conditionFilter, searchQuery]);

  const cartIds = useMemo(
    () => new Set(cartItems.map((c) => c.product.id)),
    [cartItems]
  );

  const totalCartCount = cartItems.reduce((sum, c) => sum + c.quantity, 0);

  const handleAddToCart = (product: CatalogProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const sendConsultantQuery = async (
    text: string,
    opts?: { focusProductId?: string; compareIds?: [string, string] }
  ) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
    };

    const nextHistory = [...chatMessages, userMsg];
    setChatMessages(nextHistory);
    setChatError(null);
    setIsChatLoading(true);

    try {
      const res = await fetch('/api/consultant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          storeConfig,
          inventory,
          focusProductId: opts?.focusProductId,
          compareIds: opts?.compareIds,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Serverdan javob olishda xatolik yuz berdi.");
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        recommendedIds: data.recommendedIds ?? [],
        crossSellIds: data.crossSellIds ?? [],
        suggestedReplies: data.suggestedReplies ?? [],
      };
      setChatMessages((prev) => [...prev, assistantMsg]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Konsultant bilan bog'lanishda xatolik yuz berdi.";
      setChatError(msg);
    } finally {
      setIsChatLoading(false);
    }
  };

  const scrollToConsultant = () => {
    const el = document.getElementById('konsultant');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAskAboutProduct = (product: CatalogProduct) => {
    scrollToConsultant();
    sendConsultantQuery(
      `${product.name} (${product.condition}, ${formatUsd(product.priceUsd)}) haqida qisqacha tushuntirib bering va unga qanday obyektiv hamda aksessuarlar olishni maslahat berasiz?`,
      { focusProductId: product.id }
    );
  };

  const handleAskCompare = (left: CatalogProduct, right: CatalogProduct) => {
    scrollToConsultant();
    sendConsultantQuery(
      `${left.name} va ${right.name} modellarini xolis taqqoslab bering: qaysi biri qanday maqsad uchun yaxshiroq?`,
      { compareIds: [left.id, right.id] }
    );
  };

  const handleToggleStock = (productId: string) => {
    setStockMap((prev) => {
      const base = CATALOG_ITEMS.find((p) => p.id === productId)?.inStock ?? true;
      const current = prev[productId] !== undefined ? prev[productId] : base;
      return { ...prev, [productId]: !current };
    });
  };

  const handleResetDefaults = () => {
    setStoreConfig(DEFAULT_STORE_CONFIG);
    setStockMap({});
    setChatMessages([createWelcomeMessage(DEFAULT_STORE_CONFIG.storeName)]);
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#141517]">
      {/* Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#F7F7F5]/95 backdrop-blur-sm border-b border-[#141517]/10">
        <div className="mx-auto max-w-[1240px] px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#"
            className="font-display text-lg font-bold tracking-tight text-[#141517] whitespace-nowrap shrink-0"
          >
            {storeConfig.storeName}
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#141517]/70">
            <a
              href="#konsultant"
              className="hover:text-[#141517] transition-colors whitespace-nowrap shrink-0"
            >
              Konsultant
            </a>
            <a
              href="#katalog"
              className="hover:text-[#141517] transition-colors whitespace-nowrap shrink-0"
            >
              Katalog
            </a>
            <a
              href="#taqqoslash"
              className="hover:text-[#141517] transition-colors whitespace-nowrap shrink-0"
            >
              Taqqoslash
            </a>
            <a
              href="#dokon"
              className="hover:text-[#141517] transition-colors whitespace-nowrap shrink-0"
            >
              Do'kon haqida
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#141517] px-4 py-2 text-xs font-semibold text-white hover:bg-[#D9481E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Savat</span>
            <span className="font-mono-tabular">({totalCartCount})</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-6">
        {/* Hero Split Section */}
        <section className="py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#D9481E] uppercase mb-3">
                  Foto va Video Texnika · Toshkent
                </p>
                <h1
                  className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#141517]"
                  style={{ textWrap: 'balance' }}
                >
                  Maqsadingizga aniq mos tushadigan kamera va optika
                </h1>
                <p className="mt-5 text-base text-[#141517]/70 leading-relaxed max-w-xl">
                  Sony, Canon, Nikon, Fujifilm, DJI va Godox texnikalari. Bosh konsultantimiz byudjet va syomka yo'nalishingizga qarab kamera, obyektiv va kerakli aksessuarlarni oddiy tilda tushuntirib tanlab beradi.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#konsultant"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#D9481E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BF3D17] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Konsultantdan so'rash
                  </a>
                  <a
                    href="#katalog"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#141517]/15 bg-white px-5 py-3 text-sm font-medium text-[#141517] hover:border-[#141517]/40 transition-colors whitespace-nowrap shrink-0"
                  >
                    Katalogni ko'rish
                  </a>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#141517]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#141517]/65">
                <span>Yangi (Korobka) va tekshirilgan B/U</span>
                <span aria-hidden="true">·</span>
                <span>1 yillik rasmiy kafolat</span>
                <span aria-hidden="true">·</span>
                <span>Trade-in mavjud</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] lg:min-h-[420px] rounded-xl overflow-hidden border border-[#141517]/10 bg-[#ECEAE4]">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE_URL}
                    alt="Professional kamera, obyektiv, DJI stabilizator va simsiz mikrofon studiya komplekti"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center text-sm text-[#141517]/60">
                    {storeConfig.storeName} — Foto va Video Texnika Studiyasi
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-column Store Guarantees Strip (below hero split) */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-b border-[#141517]/10 py-6">
            <div>
              <p className="text-sm font-semibold text-[#141517]">1 yillik rasmiy kafolat</p>
              <p className="text-xs text-[#141517]/60 mt-1">
                Yangi va tekshirilgan B/U texnikalar uchun servis kafolati
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#141517]">Trade-in xizmati</p>
              <p className="text-xs text-[#141517]/60 mt-1">
                Eski kamerangizni adolatli baholab, yangisiga almashtiramiz
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#141517]">Muddatli to'lov (Nasiya)</p>
              <p className="text-xs text-[#141517]/60 mt-1">
                Naqd, Click, Payme, Uzum Nasiya va bank o'tkazmasi
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#141517]">Bepul yetkazib berish</p>
              <p className="text-xs text-[#141517]/60 mt-1">
                Toshkentda kuryer bepul, viloyatlarga 1-2 kunda sug'urtalangan pochta
              </p>
            </div>
          </div>
        </section>

        {/* Interactive AI Bosh Konsultant */}
        <ConsultantPanel
          storeConfig={storeConfig}
          inventory={inventory}
          messages={chatMessages}
          isLoading={isChatLoading}
          errorMsg={chatError}
          cartIds={cartIds}
          onSendMessage={(text) => sendConsultantQuery(text)}
          onResetChat={() => {
            setChatError(null);
            setChatMessages([createWelcomeMessage(storeConfig.storeName)]);
          }}
          onAddToCart={handleAddToCart}
          onSelectProduct={(product) => setActiveProduct(product)}
        />

        {/* In-Stock Catalog Grid */}
        <section id="katalog" className="py-16 border-t border-[#141517]/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#D9481E] uppercase mb-2">
                Ombordagi assortiment
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#141517]">
                Sotuvda mavjud texnikalar
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="h-4 w-4 text-[#141517]/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Model yoki brend qidirish..."
                  className="w-56 sm:w-64 rounded-lg border border-[#141517]/15 bg-white pl-9 pr-3 py-2 text-sm text-[#141517] placeholder:text-[#141517]/45 focus:outline-none focus:border-[#D9481E]"
                />
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EAE8E1]/70">
                {(['all', 'Yangi', 'B/U'] as const).map((cond) => (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => setConditionFilter(cond)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      conditionFilter === cond
                        ? 'bg-white text-[#141517] shadow-xs'
                        : 'text-[#141517]/65 hover:text-[#141517]'
                    }`}
                  >
                    {cond === 'all' ? 'Barcha holat' : cond}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedCategory(tab.key)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === tab.key
                    ? 'bg-[#141517] text-white'
                    : 'bg-white border border-[#141517]/12 text-[#141517]/75 hover:border-[#141517]/30 hover:text-[#141517]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filteredCatalog.length === 0 ? (
            <div className="rounded-xl border border-[#141517]/10 bg-white py-14 px-6 text-center space-y-2">
              <p className="text-sm font-semibold text-[#141517]">
                So'rovingiz bo'yicha omborda mahsulot topilmadi
              </p>
              <p className="text-xs text-[#141517]/60">
                Filtrlarni tozalang yoki bosh konsultantdan eng yaqin muqobil modelni so'rang.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setConditionFilter('all');
                  setSearchQuery('');
                }}
                className="mt-2 inline-flex items-center rounded-lg border border-[#141517]/15 px-4 py-2 text-xs font-medium text-[#141517] hover:bg-[#F7F7F5] cursor-pointer"
              >
                Filtrlarni tozalash
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCatalog.map((product) => {
                const inCart = cartIds.has(product.id);
                return (
                  <article
                    key={product.id}
                    className="group rounded-xl border border-[#141517]/10 bg-white overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="text-left cursor-pointer"
                    >
                      <ProductVisual product={product} className="w-full aspect-[4/3]" />
                    </button>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        {/* Clean Zero-Pill Metadata */}
                        <div className="flex items-center gap-2 text-xs text-[#141517]/55 mb-1.5">
                          <span className="uppercase tracking-wide font-medium">{product.brand}</span>
                          <span aria-hidden="true">·</span>
                          <span className={product.condition === 'B/U' ? 'text-[#B45309] font-medium' : ''}>
                            {product.condition}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{product.warranty}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="text-left block w-full cursor-pointer"
                        >
                          <h3 className="text-base font-semibold text-[#141517] group-hover:text-[#D9481E] transition-colors leading-snug">
                            {product.name}
                          </h3>
                        </button>

                        <p className="mt-1.5 text-xs text-[#141517]/65 line-clamp-2 leading-relaxed">
                          {product.specs.idealFor}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#141517]/8 flex items-center justify-between gap-3">
                        <div>
                          <span className="block font-mono-tabular text-base font-semibold text-[#141517]">
                            {formatUsd(product.priceUsd)}
                          </span>
                          <span className="block font-mono-tabular text-[11px] text-[#141517]/50">
                            {formatUzs(product.priceUsd, storeConfig.usdToUzsRate)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="rounded-lg border border-[#141517]/15 px-3 py-2 text-xs font-medium text-[#141517] hover:border-[#141517]/40 transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Batafsil
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAddToCart(product)}
                            className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                              inCart
                                ? 'bg-[#141517] text-white'
                                : 'bg-[#D9481E] text-white hover:bg-[#BF3D17]'
                            }`}
                          >
                            {inCart ? <Check className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
                            {inCart ? 'Savatda' : "Qo'shish"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Model Comparison Section */}
        <ComparisonSection
          cameras={cameraProducts}
          storeConfig={storeConfig}
          leftId={compareLeftId}
          rightId={compareRightId}
          onChangeLeft={setCompareLeftId}
          onChangeRight={setCompareRightId}
          onAskCompare={handleAskCompare}
          onAddToCart={handleAddToCart}
        />

        {/* Store Details & Customization Section */}
        <section id="dokon" className="py-16 border-t border-[#141517]/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#D9481E] uppercase mb-2">
                Do'kon ma'lumotlari
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#141517]">
                {storeConfig.storeName} — Manzil, yetkazish va xizmatlar
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#141517]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#141517] hover:border-[#D9481E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#D9481E]" />
              Do'kon ma'lumotlarini moslash
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-[#141517]/10 bg-white p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#D9481E] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#141517]">Manzil</h3>
                  <p className="mt-1 text-sm text-[#141517]/70 leading-relaxed">
                    {storeConfig.cityAddress}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-3 border-t border-[#141517]/8">
                <Clock className="h-4 w-4 text-[#D9481E] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#141517]">Ish vaqti</h3>
                  <p className="mt-1 text-sm text-[#141517]/70">{storeConfig.workingHours}</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#141517]/10 bg-white p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Truck className="h-4 w-4 text-[#D9481E] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#141517]">Yetkazib berish</h3>
                  <p className="mt-1 text-sm text-[#141517]/70 leading-relaxed">
                    {storeConfig.deliveryInfo}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-3 border-t border-[#141517]/8">
                <CreditCard className="h-4 w-4 text-[#D9481E] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#141517]">To'lov turlari</h3>
                  <p className="mt-1 text-sm text-[#141517]/70 leading-relaxed">
                    {storeConfig.paymentMethods}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#141517]/10 bg-white p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#D9481E] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#141517]">Aloqa</h3>
                  <p className="mt-1 font-mono-tabular text-sm text-[#141517]/80">
                    {storeConfig.contactInfo}
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-[#141517]/8">
                <h3 className="text-sm font-semibold text-[#141517]">Xizmatlar</h3>
                <p className="mt-1 text-sm text-[#141517]/70 leading-relaxed">
                  {storeConfig.services}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#141517]/10 py-8">
        <div className="mx-auto max-w-[1240px] px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#141517]/55">
          <p>
            © {new Date().getFullYear()} {storeConfig.storeName}. Barcha foto va video texnikalar rasmiy kafolat bilan.
          </p>
          <div className="flex items-center gap-6">
            <a href="#konsultant" className="hover:text-[#141517] transition-colors">
              Bosh konsultant
            </a>
            <a href="#katalog" className="hover:text-[#141517] transition-colors">
              Katalog
            </a>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="hover:text-[#141517] transition-colors cursor-pointer"
            >
              Savat ({totalCartCount})
            </button>
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={activeProduct}
        allProducts={inventory}
        storeConfig={storeConfig}
        cartIds={cartIds}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
        onAskConsultant={handleAskAboutProduct}
        onSelectProduct={(p) => setActiveProduct(p)}
      />

      {/* Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        allProducts={inventory}
        storeConfig={storeConfig}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onAddToCart={handleAddToCart}
        onClearCart={() => setCartItems([])}
      />

      {/* Store Settings & Inventory Customization Modal */}
      <StoreSettingsModal
        isOpen={isSettingsOpen}
        storeConfig={storeConfig}
        inventory={inventory}
        onClose={() => setIsSettingsOpen(false)}
        onSaveStoreConfig={(next) => {
          setStoreConfig(next);
          setChatMessages((prev) =>
            prev.length === 1 && prev[0].id === 'welcome-msg'
              ? [createWelcomeMessage(next.storeName)]
              : prev
          );
        }}
        onToggleStock={handleToggleStock}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
