import type { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewProps {
  id: ProjectItem["id"];
  displayUrl: string;
}

export function ProjectPreview({ id, displayUrl }: ProjectPreviewProps) {
  return (
    <div
      aria-hidden="true"
      className="relative h-52 w-full overflow-hidden border-b border-[#1F2937] bg-[#080D18] p-4 sm:h-56 sm:p-5"
    >
      {/* Top minimal address strip */}
      <div className="mb-3 flex items-center justify-between border-b border-[#1F2937]/80 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-700" />
          <span className="h-2 w-2 rounded-full bg-slate-700" />
          <span className="h-2 w-2 rounded-full bg-slate-700" />
        </div>
        <span className="rounded bg-[#111827] px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
          {displayUrl}
        </span>
        <span className="font-mono text-[10px] tracking-wider text-emerald-400/90 uppercase">
          LIVE
        </span>
      </div>

      {id === "buysell" && <BuySellPreview />}
      {id === "proscan" && <ProScanPreview />}
      {id === "mogs-shop" && <MogsShopPreview />}
      {id === "lecturescribe" && <LectureScribePreview />}
    </div>
  );
}

function BuySellPreview() {
  return (
    <div className="grid h-[calc(100%-2.25rem)] grid-cols-12 gap-3 transition-transform duration-300 group-hover:-translate-y-0.5">
      <div className="col-span-7 flex flex-col justify-between rounded-lg border border-[#1F2937] bg-[#111827]/90 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-tight text-white">
            BuySell Wholesale
          </span>
          <span className="rounded bg-[#F5B942]/12 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#F5B942]">
            B2B · B2C
          </span>
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>MOQ 50+ units</span>
            <span className="font-mono text-slate-200">Tier 1</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>MOQ 250+ units</span>
            <span className="font-mono text-[#3B82F6]">-18% Bulk</span>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-[#1F2937] pt-2">
          <span className="text-[10px] text-slate-400">Africa & Global</span>
          <span className="rounded bg-[#3B82F6] px-2 py-0.5 text-[10px] font-semibold text-white">
            Request Quote
          </span>
        </div>
      </div>

      <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#1F2937] bg-[#0E1627] p-3">
        <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
          PostgreSQL Sync
        </span>
        <div className="space-y-1.5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1F2937]">
            <div className="h-full w-4/5 rounded-full bg-[#3B82F6]" />
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1F2937]">
            <div className="h-full w-3/5 rounded-full bg-[#F5B942]/85" />
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
          <span>Suppliers</span>
          <span className="text-[#F5B942]">Verified</span>
        </div>
      </div>
    </div>
  );
}

function ProScanPreview() {
  return (
    <div className="grid h-[calc(100%-2.25rem)] grid-cols-12 gap-3 transition-transform duration-300 group-hover:-translate-y-0.5">
      <div className="relative col-span-6 flex flex-col items-center justify-center overflow-hidden rounded-lg border border-[#1F2937] bg-[#0E1627] p-3">
        {/* Corner brackets */}
        <span className="absolute top-2.5 left-2.5 h-3 w-3 border-t-2 border-l-2 border-[#3B82F6]" />
        <span className="absolute top-2.5 right-2.5 h-3 w-3 border-t-2 border-r-2 border-[#3B82F6]" />
        <span className="absolute bottom-2.5 left-2.5 h-3 w-3 border-b-2 border-l-2 border-[#3B82F6]" />
        <span className="absolute right-2.5 bottom-2.5 h-3 w-3 border-r-2 border-b-2 border-[#3B82F6]" />

        {/* Stylized crisp barcode bars */}
        <div className="relative flex h-12 items-stretch gap-1 px-2">
          {[3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 3, 2].map((w, idx) => (
            <span
              key={idx}
              style={{ width: `${w * 2}px` }}
              className="rounded-[1px] bg-slate-200/85"
            />
          ))}
          <span className="animate-scan-sweep absolute inset-x-0 top-0 h-0.5 bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]" />
        </div>
        <span className="mt-2 font-mono text-[10px] text-slate-400">
          SKU-836872 · Scanned
        </span>
      </div>

      <div className="col-span-6 flex flex-col justify-between rounded-lg border border-[#1F2937] bg-[#111827]/90 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-white">POS Cart</span>
          <span className="rounded bg-[#F5B942]/12 px-1.5 py-0.5 font-mono text-[10px] text-[#F5B942]">
            PWA / APK
          </span>
        </div>
        <div className="space-y-1 font-mono text-[10px] text-slate-300">
          <div className="flex justify-between">
            <span className="text-slate-400">Items</span>
            <span>04</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Stock Sync</span>
            <span className="text-emerald-400">Active</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#1F2937] pt-2">
          <span className="text-[10px] text-slate-400">Checkout</span>
          <span className="font-mono text-xs font-semibold text-[#F5B942]">
            Instant
          </span>
        </div>
      </div>
    </div>
  );
}

function MogsShopPreview() {
  return (
    <div className="grid h-[calc(100%-2.25rem)] grid-cols-12 gap-3 transition-transform duration-300 group-hover:-translate-y-0.5">
      <div className="col-span-7 flex flex-col justify-between rounded-lg border border-[#1F2937] bg-[#111827]/90 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-tight text-white">
            MOG&apos;s Shop
          </span>
          <span className="rounded bg-[#F5B942]/12 px-1.5 py-0.5 font-mono text-[10px] text-[#F5B942]">
            Storefront
          </span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div className="rounded border border-[#1F2937] bg-[#0B1120] p-2">
            <div className="h-1.5 w-10 rounded bg-slate-600" />
            <div className="mt-1.5 font-mono text-[10px] text-slate-300">
              Retail
            </div>
          </div>
          <div className="rounded border border-[#1F2937] bg-[#0B1120] p-2">
            <div className="h-1.5 w-12 rounded bg-[#3B82F6]/70" />
            <div className="mt-1.5 font-mono text-[10px] text-slate-300">
              Wholesale
            </div>
          </div>
        </div>
        <div className="mt-2 text-[10px] text-slate-400">
          Responsive Catalog & Cart
        </div>
      </div>

      <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#1F2937] bg-[#0E1627] p-3">
        <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
          Payment Rail
        </span>
        <div className="space-y-1">
          <div className="text-xs font-semibold text-white">Paystack</div>
          <div className="text-[10px] text-slate-400">Card · Transfer · USSD</div>
        </div>
        <span className="inline-flex w-full items-center justify-center rounded bg-[#3B82F6] py-1 text-[10px] font-semibold text-white">
          Verified Checkout
        </span>
      </div>
    </div>
  );
}

function LectureScribePreview() {
  const waveHeights = [35, 65, 90, 50, 80, 100, 60, 40, 85, 70, 95, 45, 75, 55];

  return (
    <div className="grid h-[calc(100%-2.25rem)] grid-cols-12 gap-3 transition-transform duration-300 group-hover:-translate-y-0.5">
      <div className="col-span-7 flex flex-col justify-between rounded-lg border border-[#1F2937] bg-[#111827]/90 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-white">
            LectureScribe AI
          </span>
          <span className="rounded bg-[#3B82F6]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#3B82F6]">
            Structured
          </span>
        </div>

        {/* Audio capture waveform */}
        <div className="my-2 flex h-9 items-end gap-1 rounded bg-[#0B1120] px-2.5 py-2">
          {waveHeights.map((height, index) => (
            <span
              key={index}
              style={{ height: `${height}%` }}
              className={`flex-1 rounded-full ${
                index < 9 ? "bg-[#3B82F6]" : "bg-slate-700"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>Capture → Outline</span>
          <span className="text-slate-200">45:12</span>
        </div>
      </div>

      <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#1F2937] bg-[#0E1627] p-3">
        <span className="font-mono text-[10px] tracking-wider text-[#F5B942] uppercase">
          AI Study Notes
        </span>
        <div className="space-y-1.5">
          <div className="h-1.5 w-11/12 rounded bg-slate-500/70" />
          <div className="h-1.5 w-4/5 rounded bg-slate-600/70" />
          <div className="h-1.5 w-3/4 rounded bg-slate-600/50" />
        </div>
        <span className="font-mono text-[10px] text-slate-300">
          Review Ready
        </span>
      </div>
    </div>
  );
}
