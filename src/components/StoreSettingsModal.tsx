import { FormEvent, useState } from 'react';
import { X, RotateCcw } from 'lucide-react';
import { CatalogProduct, DEFAULT_STORE_CONFIG, StoreConfig } from '../data/catalog';

interface StoreSettingsModalProps {
  isOpen: boolean;
  storeConfig: StoreConfig;
  inventory: CatalogProduct[];
  onClose: () => void;
  onSaveStoreConfig: (next: StoreConfig) => void;
  onToggleStock: (productId: string) => void;
  onResetDefaults: () => void;
}

export function StoreSettingsModal({
  isOpen,
  storeConfig,
  inventory,
  onClose,
  onSaveStoreConfig,
  onToggleStock,
  onResetDefaults,
}: StoreSettingsModalProps) {
  const [draft, setDraft] = useState<StoreConfig>(storeConfig);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveStoreConfig(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141517]/55 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="store-settings-title"
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl border border-[#141517]/12 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#141517]/10">
          <div>
            <h2 id="store-settings-title" className="text-lg font-bold text-[#141517]">
              Do'kon ma'lumotlari va Ombor sozlamalari
            </h2>
            <p className="text-xs text-[#141517]/60">
              Kiritilgan ma'lumotlar saytda va AI Bosh Konsultant javoblarida darhol qo‘llaniladi.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F7F5] text-[#141517] hover:bg-[#EAE8E1] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#141517]/70 mb-1">
                Do'kon nomi
              </label>
              <input
                type="text"
                required
                value={draft.storeName}
                onChange={(e) => setDraft({ ...draft, storeName: e.target.value })}
                className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3 py-2 text-sm text-[#141517] focus:outline-none focus:border-[#D9481E]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#141517]/70 mb-1">
                Aloqa (Telefon / Telegram)
              </label>
              <input
                type="text"
                required
                value={draft.contactInfo}
                onChange={(e) => setDraft({ ...draft, contactInfo: e.target.value })}
                className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3 py-2 text-sm text-[#141517] focus:outline-none focus:border-[#D9481E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#141517]/70 mb-1">
                Manzil
              </label>
              <input
                type="text"
                required
                value={draft.cityAddress}
                onChange={(e) => setDraft({ ...draft, cityAddress: e.target.value })}
                className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3 py-2 text-sm text-[#141517] focus:outline-none focus:border-[#D9481E]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#141517]/70 mb-1">
                Ish vaqti
              </label>
              <input
                type="text"
                required
                value={draft.workingHours}
                onChange={(e) => setDraft({ ...draft, workingHours: e.target.value })}
                className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3 py-2 text-sm text-[#141517] focus:outline-none focus:border-[#D9481E]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#141517]/70 mb-1">
              Yetkazib berish shartlari
            </label>
            <input
              type="text"
              required
              value={draft.deliveryInfo}
              onChange={(e) => setDraft({ ...draft, deliveryInfo: e.target.value })}
              className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3 py-2 text-sm text-[#141517] focus:outline-none focus:border-[#D9481E]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#141517]/70 mb-1">
              To'lov turlari
            </label>
            <input
              type="text"
              required
              value={draft.paymentMethods}
              onChange={(e) => setDraft({ ...draft, paymentMethods: e.target.value })}
              className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3 py-2 text-sm text-[#141517] focus:outline-none focus:border-[#D9481E]"
            />
          </div>

          <div className="border-t border-[#141517]/10 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[#141517]/60 mb-2">
              Ombordagi mavjudlikni boshqarish (Konsultant cheklovi)
            </h3>
            <p className="text-xs text-[#141517]/55 mb-3">
              Belgisi o‘chirilgan mahsulotni konsultant "sotuvda yo‘q" deb aytadi va tavsiya qilmaydi.
            </p>
            <div className="max-h-44 overflow-y-auto divide-y divide-[#141517]/8 rounded-lg border border-[#141517]/10">
              {inventory.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center justify-between gap-3 px-3.5 py-2 text-xs hover:bg-[#F7F7F5] cursor-pointer"
                >
                  <span className="font-medium text-[#141517] truncate">
                    {item.name} ({item.condition})
                  </span>
                  <input
                    type="checkbox"
                    checked={item.inStock}
                    onChange={() => onToggleStock(item.id)}
                    className="h-4 w-4 accent-[#D9481E] shrink-0"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#141517]/10">
            <button
              type="button"
              onClick={() => {
                setDraft(DEFAULT_STORE_CONFIG);
                onResetDefaults();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141517]/65 hover:text-[#141517] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Boshlang'ich holatga qaytarish
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[#141517]/15 px-4 py-2 text-sm font-medium text-[#141517] hover:bg-[#F7F7F5] cursor-pointer"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#D9481E] px-5 py-2 text-sm font-semibold text-white hover:bg-[#BF3D17] cursor-pointer"
              >
                Saqlash
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
