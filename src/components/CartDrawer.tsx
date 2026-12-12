import { FormEvent, useState } from 'react';
import { X, Trash2, Plus, Minus, CheckCircle2, ArrowRight } from 'lucide-react';
import { CatalogProduct, StoreConfig, formatUsd, formatUzs } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  product: CatalogProduct;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  allProducts: CatalogProduct[];
  storeConfig: StoreConfig;
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onAddToCart: (product: CatalogProduct) => void;
  onClearCart: () => void;
}

const PAYMENT_OPTIONS = [
  'Naqd pul',
  'Click / Payme',
  'Uzum Nasiya (muddatli to‘lov)',
  'Bank o‘tkazmasi (Perechisleniye)',
];

const DELIVERY_OPTIONS = [
  "Toshkent bo'ylab bepul kuryer",
  "Viloyatlarga sug'urtalangan pochta (1-2 kun)",
  "Do'kondan o'zim olib ketaman",
];

export function CartDrawer({
  isOpen,
  items,
  allProducts,
  storeConfig,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onAddToCart,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [cityAddress, setCityAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0]);
  const [deliveryMethod, setDeliveryMethod] = useState(DELIVERY_OPTIONS[0]);
  const [hasTradeIn, setHasTradeIn] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    totalUsd: number;
    customerName: string;
    deliveryMethod: string;
    paymentMethod: string;
  } | null>(null);

  if (!isOpen) return null;

  const subtotalUsd = items.reduce(
    (sum, item) => sum + item.product.priceUsd * item.quantity,
    0
  );

  const inCartIds = new Set(items.map((item) => item.product.id));
  const suggestedEssentials = Array.from(
    new Set(items.flatMap((item) => item.product.crossSellIds))
  )
    .filter((id) => !inCartIds.has(id))
    .map((id) => allProducts.find((p) => p.id === id && p.inStock))
    .filter((p): p is CatalogProduct => Boolean(p))
    .slice(0, 3);

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || items.length === 0) return;

    const orderNum = `OP-${Math.floor(1040 + Math.random() * 8900)}`;
    setConfirmedOrder({
      orderNumber: orderNum,
      totalUsd: subtotalUsd,
      customerName: customerName.trim(),
      deliveryMethod,
      paymentMethod,
    });
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141517]/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Savat va komplektatsiya"
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#141517]/12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#141517]/10">
          <div>
            <h2 className="text-lg font-bold text-[#141517]">Savat va Komplekt</h2>
            <p className="text-xs text-[#141517]/60">
              {items.reduce((sum, i) => sum + i.quantity, 0)} ta mahsulot tanlangan
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              onClose();
            }}
            aria-label="Savatni yopish"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F7F5] text-[#141517] hover:bg-[#EAE8E1] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {confirmedOrder ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 space-y-3">
              <div className="flex items-center gap-2 text-emerald-800">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <h3 className="text-base font-bold">
                  Buyurtma #{confirmedOrder.orderNumber} tasdiqlandi
                </h3>
              </div>
              <p className="text-sm text-[#141517]/80 leading-relaxed">
                Rahmat, <strong>{confirmedOrder.customerName}</strong>! Mutaxassisimiz tez orada{' '}
                <strong>{storeConfig.contactInfo}</strong> orqali bog‘lanib, komplektatsiya va kafolat talonini rasmiylashtiradi.
              </p>
              <div className="border-t border-emerald-200 pt-3 text-xs space-y-1.5 text-[#141517]/75">
                <p>
                  <span className="font-medium text-[#141517]">Jami summa:</span>{' '}
                  <span className="font-mono-tabular font-semibold">
                    {formatUsd(confirmedOrder.totalUsd)} ({formatUzs(confirmedOrder.totalUsd, storeConfig.usdToUzsRate)})
                  </span>
                </p>
                <p>
                  <span className="font-medium text-[#141517]">Yetkazib berish:</span>{' '}
                  {confirmedOrder.deliveryMethod}
                </p>
                <p>
                  <span className="font-medium text-[#141517]">To‘lov turi:</span>{' '}
                  {confirmedOrder.paymentMethod}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="w-full rounded-lg bg-[#141517] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#2A2C30] transition-colors cursor-pointer"
              >
                Katalogga qaytish
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm font-medium text-[#141517]/70">
                Savatingiz hozircha bo‘sh.
              </p>
              <p className="text-xs text-[#141517]/55 max-w-xs mx-auto">
                Katalogdan kamera tanlang yoki bosh konsultantdan maqsadingizga mos tayyor komplekt yig‘ib berishini so‘rang.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-3.5 rounded-xl border border-[#141517]/10 bg-[#FAFAFA] p-3"
                  >
                    <ProductVisual product={product} className="w-20 h-16 rounded-lg shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#141517] leading-snug line-clamp-2">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`${product.name} o'chirish`}
                          className="text-[#141517]/40 hover:text-red-600 transition-colors p-1 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#141517]/55 mt-0.5">
                        {product.condition} · {product.warranty}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-[#141517]/15 bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label="Kamaytirish"
                            className="p-1.5 text-[#141517]/70 hover:text-[#141517] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 font-mono-tabular text-xs font-semibold text-[#141517]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label="Ko'paytirish"
                            className="p-1.5 text-[#141517]/70 hover:text-[#141517] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-mono-tabular text-sm font-semibold text-[#141517]">
                          {formatUsd(product.priceUsd * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {suggestedEssentials.length > 0 && (
                <div className="rounded-xl border border-[#141517]/10 bg-[#F7F7F5] p-4 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#141517]/60">
                    Komplektni to‘ldirish (Cross-sell)
                  </p>
                  {suggestedEssentials.map((acc) => (
                    <div
                      key={acc.id}
                      className="flex items-center justify-between gap-2 text-xs bg-white rounded-lg border border-[#141517]/8 px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#141517] truncate">{acc.name}</p>
                        <p className="font-mono-tabular text-[#141517]/60">{formatUsd(acc.priceUsd)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddToCart(acc)}
                        className="rounded border border-[#141517]/15 px-2.5 py-1 font-medium text-[#141517] hover:border-[#D9481E] hover:text-[#D9481E] transition-colors shrink-0 cursor-pointer"
                      >
                        + Qo'shish
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3 pt-2 border-t border-[#141517]/10">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[#141517]/60">
                  Buyurtmani rasmiylashtirish
                </h3>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ismingiz"
                  className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#141517] focus:outline-none focus:border-[#D9481E]"
                />
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Telefon raqamingiz (+998 ...)"
                  className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#141517] focus:outline-none focus:border-[#D9481E]"
                />
                <input
                  type="text"
                  value={cityAddress}
                  onChange={(e) => setCityAddress(e.target.value)}
                  placeholder="Shahar / manzil (yetkazib berish uchun)"
                  className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#141517] focus:outline-none focus:border-[#D9481E]"
                />
                <div>
                  <label className="block text-xs text-[#141517]/60 mb-1">Yetkazib berish</label>
                  <select
                    value={deliveryMethod}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                    className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3 py-2 text-sm text-[#141517] focus:outline-none focus:border-[#D9481E]"
                  >
                    {DELIVERY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#141517]/60 mb-1">To‘lov turi</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3 py-2 text-sm text-[#141517] focus:outline-none focus:border-[#D9481E]"
                  >
                    {PAYMENT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <label className="flex items-center gap-2.5 text-xs text-[#141517]/80 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={hasTradeIn}
                    onChange={(e) => setHasTradeIn(e.target.checked)}
                    className="h-4 w-4 accent-[#D9481E]"
                  />
                  <span>Trade-in: eski kameramni baholatib almashtirmoqchiman</span>
                </label>
              </form>
            </>
          )}
        </div>

        {items.length > 0 && !confirmedOrder && (
          <div className="border-t border-[#141517]/10 bg-[#F7F7F5] px-6 py-4 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-[#141517]/70">Jami summa</span>
              <div className="text-right">
                <span className="block font-mono-tabular text-xl font-bold text-[#141517]">
                  {formatUsd(subtotalUsd)}
                </span>
                <span className="block font-mono-tabular text-xs text-[#141517]/55">
                  ≈ {formatUzs(subtotalUsd, storeConfig.usdToUzsRate)}
                </span>
              </div>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#D9481E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BF3D17] transition-colors cursor-pointer"
            >
              <span>Buyurtmani tasdiqlash</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
