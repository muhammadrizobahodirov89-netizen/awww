import { X, Check, MessageSquare, ShoppingBag, ShieldCheck, Info } from 'lucide-react';
import { CatalogProduct, StoreConfig, formatUsd, formatUzs } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: CatalogProduct | null;
  allProducts: CatalogProduct[];
  storeConfig: StoreConfig;
  cartIds: Set<string>;
  onClose: () => void;
  onAddToCart: (product: CatalogProduct) => void;
  onAskConsultant: (product: CatalogProduct) => void;
  onSelectProduct: (product: CatalogProduct) => void;
}

export function ProductDetailModal({
  product,
  allProducts,
  storeConfig,
  cartIds,
  onClose,
  onAddToCart,
  onAskConsultant,
  onSelectProduct,
}: ProductDetailModalProps) {
  if (!product) return null;

  const crossSellProducts = product.crossSellIds
    .map((id) => allProducts.find((item) => item.id === id && item.inStock))
    .filter((item): item is CatalogProduct => Boolean(item));

  const isInCart = cartIds.has(product.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141517]/55 p-4 md:p-6 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-[#141517]/12 rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Oynani yopish"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F7F5] text-[#141517] hover:bg-[#EAE8E1] transition-colors focus-visible:outline-2 focus-visible:outline-[#D9481E]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-[#EFECE6] flex flex-col justify-between">
            <ProductVisual product={product} className="w-full aspect-[4/3] md:aspect-auto md:min-h-[300px]" />
            <div className="p-5 border-t border-[#141517]/8 bg-[#F7F7F5]">
              <p className="text-xs font-medium text-[#141517]/60 mb-1.5">Oddiy tilda tushuntirish</p>
              <p className="text-sm leading-relaxed text-[#141517]/85">
                {product.specs.simpleExplanation}
              </p>
            </div>
          </div>

          <div className="md:col-span-7 p-6 md:p-8 flex flex-col gap-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#141517]/60 mb-2">
                <span>{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className={product.condition === 'B/U' ? 'text-[#B45309] font-medium' : 'text-[#15803D] font-medium'}>
                  {product.condition}
                </span>
              </div>

              <h2 id="pdp-title" className="text-2xl font-bold tracking-tight text-[#141517] pr-10">
                {product.name}
              </h2>

              <div className="mt-3 flex flex-wrap items-baseline gap-3">
                <span className="font-mono-tabular text-2xl font-semibold text-[#141517]">
                  {formatUsd(product.priceUsd)}
                </span>
                <span className="font-mono-tabular text-sm text-[#141517]/55">
                  ≈ {formatUzs(product.priceUsd, storeConfig.usdToUzsRate)}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#141517]/70">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#D9481E]" />
                  {product.warranty}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5 text-[#141517]/55" />
                  {product.conditionNote}
                </span>
              </div>
            </div>

            <div className="border-t border-[#141517]/8 pt-4 space-y-2.5">
              <h3 className="text-xs font-semibold tracking-wide text-[#141517]/55 uppercase">
                3 ta asosiy kuchli jihati
              </h3>
              <div className="space-y-2 text-sm text-[#141517]/85 leading-relaxed">
                <p>
                  <strong className="font-semibold text-[#141517]">Sensor va Sifat:</strong>{' '}
                  {product.strengths.sensorAndQuality}
                </p>
                <p>
                  <strong className="font-semibold text-[#141517]">Video imkoniyati:</strong>{' '}
                  {product.strengths.videoCapability}
                </p>
                <p>
                  <strong className="font-semibold text-[#141517]">Kimlar uchun ideal:</strong>{' '}
                  {product.strengths.idealUser}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[#141517]/8 pt-4 text-xs">
              <div>
                <span className="block text-[#141517]/55">Sensor / Turi</span>
                <span className="font-medium text-[#141517]">{product.specs.sensorOrType}</span>
              </div>
              <div>
                <span className="block text-[#141517]/55">Video / Chiqish</span>
                <span className="font-medium text-[#141517]">{product.specs.videoOrOutput}</span>
              </div>
              <div>
                <span className="block text-[#141517]/55">Stabilizatsiya / Tezlik</span>
                <span className="font-medium text-[#141517]">{product.specs.stabilizationOrSpeed}</span>
              </div>
              <div>
                <span className="block text-[#141517]/55">Vazni</span>
                <span className="font-mono-tabular font-medium text-[#141517]">{product.specs.weight}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onAddToCart(product)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D9481E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BF3D17] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isInCart ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                {isInCart ? "Savatda (+1 qo'shish)" : "Savatga qo'shish"}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAskConsultant(product);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-4 py-3 text-sm font-medium text-[#141517] hover:bg-[#EAE8E1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" />
                Konsultantdan so'rash
              </button>
            </div>

            {crossSellProducts.length > 0 && (
              <div className="border-t border-[#141517]/8 pt-4">
                <h3 className="text-xs font-semibold tracking-wide text-[#141517]/60 uppercase mb-3">
                  Mos komplektatsiya (Cross-sell tavsiya)
                </h3>
                <div className="space-y-2">
                  {crossSellProducts.map((acc) => {
                    const accInCart = cartIds.has(acc.id);
                    return (
                      <div
                        key={acc.id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-[#141517]/10 bg-[#F7F7F5]/60 px-3.5 py-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProduct(acc)}
                          className="text-left min-w-0 flex-1 cursor-pointer group"
                        >
                          <p className="text-sm font-medium text-[#141517] truncate group-hover:text-[#D9481E] transition-colors">
                            {acc.name}
                          </p>
                          <p className="text-xs text-[#141517]/60 truncate">
                            {acc.categoryLabel} · {acc.condition}
                          </p>
                        </button>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono-tabular text-sm font-semibold text-[#141517]">
                            {formatUsd(acc.priceUsd)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAddToCart(acc)}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              accInCart
                                ? 'bg-[#141517] text-white'
                                : 'bg-white border border-[#141517]/15 text-[#141517] hover:border-[#D9481E] hover:text-[#D9481E]'
                            }`}
                          >
                            {accInCart ? "Qo'shildi" : "Qo'shish"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
