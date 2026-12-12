import { ArrowRightLeft, MessageSquare, ShoppingBag } from 'lucide-react';
import { CatalogProduct, StoreConfig, formatUsd, formatUzs } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface ComparisonSectionProps {
  cameras: CatalogProduct[];
  storeConfig: StoreConfig;
  leftId: string;
  rightId: string;
  onChangeLeft: (id: string) => void;
  onChangeRight: (id: string) => void;
  onAskCompare: (left: CatalogProduct, right: CatalogProduct) => void;
  onAddToCart: (product: CatalogProduct) => void;
}

export function ComparisonSection({
  cameras,
  storeConfig,
  leftId,
  rightId,
  onChangeLeft,
  onChangeRight,
  onAskCompare,
  onAddToCart,
}: ComparisonSectionProps) {
  const leftProduct = cameras.find((c) => c.id === leftId) ?? cameras[0];
  const rightProduct = cameras.find((c) => c.id === rightId) ?? cameras[1] ?? cameras[0];

  if (!leftProduct || !rightProduct) return null;

  const rows: Array<{ label: string; leftValue: string; rightValue: string }> = [
    {
      label: 'Narxi',
      leftValue: `${formatUsd(leftProduct.priceUsd)} (${formatUzs(leftProduct.priceUsd, storeConfig.usdToUzsRate)})`,
      rightValue: `${formatUsd(rightProduct.priceUsd)} (${formatUzs(rightProduct.priceUsd, storeConfig.usdToUzsRate)})`,
    },
    {
      label: 'Holati va Kafolat',
      leftValue: `${leftProduct.condition} · ${leftProduct.warranty}`,
      rightValue: `${rightProduct.condition} · ${rightProduct.warranty}`,
    },
    {
      label: 'Sensor / Turi',
      leftValue: leftProduct.specs.sensorOrType,
      rightValue: rightProduct.specs.sensorOrType,
    },
    {
      label: 'Video imkoniyati',
      leftValue: leftProduct.specs.videoOrOutput,
      rightValue: rightProduct.specs.videoOrOutput,
    },
    {
      label: 'Stabilizatsiya va Tezlik',
      leftValue: leftProduct.specs.stabilizationOrSpeed,
      rightValue: rightProduct.specs.stabilizationOrSpeed,
    },
    {
      label: 'Vazni',
      leftValue: leftProduct.specs.weight,
      rightValue: rightProduct.specs.weight,
    },
    {
      label: 'Kimlar uchun ideal',
      leftValue: leftProduct.specs.idealFor,
      rightValue: rightProduct.specs.idealFor,
    },
  ];

  return (
    <section id="taqqoslash" className="py-16 border-t border-[#141517]/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#D9481E] uppercase mb-2">
            Xolis tahlil
          </p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#141517]">
            Ikkita modelni yonma-yon taqqoslang
          </h2>
          <p className="mt-2 text-sm text-[#141517]/65 max-w-2xl">
            Qaysi birini tanlashda ikkilanyapsizmi? Parametrlarni solishtiring yoki bosh konsultantdan maqsadingizga mos xolis xulosa oling.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAskCompare(leftProduct, rightProduct)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#141517] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#2A2C30] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <MessageSquare className="h-4 w-4 text-[#D9481E]" />
          AI Xolis Taqqoslash olish
        </button>
      </div>

      <div className="rounded-xl border border-[#141517]/10 bg-white overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-11 border-b border-[#141517]/10">
          <div className="hidden md:flex md:col-span-3 items-center px-6 py-5 bg-[#F7F7F5] text-xs font-semibold uppercase tracking-wide text-[#141517]/55">
            Texnik mezon
          </div>

          {[
            { selected: leftProduct, onChange: onChangeLeft, side: '1-model' },
            { selected: rightProduct, onChange: onChangeRight, side: '2-model' },
          ].map((slot, idx) => (
            <div
              key={slot.side}
              className={`md:col-span-4 p-5 flex flex-col gap-4 ${
                idx === 0 ? 'border-b md:border-b-0 md:border-r border-[#141517]/10' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-medium text-[#141517]/55">{slot.side}</label>
                <ArrowRightLeft className="h-3.5 w-3.5 text-[#141517]/35" />
              </div>
              <select
                value={slot.selected.id}
                onChange={(e) => slot.onChange(e.target.value)}
                aria-label={`${slot.side} tanlash`}
                className="w-full rounded-lg border border-[#141517]/15 bg-[#F7F7F5] px-3 py-2 text-sm font-medium text-[#141517] focus:outline-none focus:border-[#D9481E]"
              >
                {cameras.map((cam) => (
                  <option key={cam.id} value={cam.id}>
                    {cam.name} — {formatUsd(cam.priceUsd)}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-4">
                <ProductVisual product={slot.selected} className="w-24 h-20 rounded-lg shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#141517] truncate">{slot.selected.name}</p>
                  <p className="font-mono-tabular text-sm font-semibold text-[#D9481E] mt-0.5">
                    {formatUsd(slot.selected.priceUsd)}
                  </p>
                  <button
                    type="button"
                    onClick={() => onAddToCart(slot.selected)}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#141517] hover:text-[#D9481E] transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Savatga qo'shish
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="divide-y divide-[#141517]/8">
          {rows.map((row) => (
            <div key={row.label} className="grid grid-cols-1 md:grid-cols-11 text-sm">
              <div className="md:col-span-3 px-6 py-3.5 bg-[#F7F7F5]/60 font-medium text-[#141517]/70">
                {row.label}
              </div>
              <div className="md:col-span-4 px-6 py-3.5 text-[#141517] border-b md:border-b-0 md:border-r border-[#141517]/8 font-mono-tabular">
                {row.leftValue}
              </div>
              <div className="md:col-span-4 px-6 py-3.5 text-[#141517] font-mono-tabular">
                {row.rightValue}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
