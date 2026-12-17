import { useState } from 'react';
import {
  ArrowRight,
  Banknote,
  FileText,
  Landmark,
  Printer,
  Receipt,
  ScanLine,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  FEATURED_CITIZEN_IDS,
  GOVT_SERVICE_OPTIONS,
  PRINT_OPTIONS,
  SCAN_OPTIONS,
} from '../data/rateCard';
import { ActiveWorkspaceView, GovtServiceGroup, ServiceType } from '../types/shop';

interface ShopOverviewProps {
  onNavigate: (
    view: ActiveWorkspaceView,
    preselectService?: ServiceType,
    preselectGovtGroup?: GovtServiceGroup,
    preselectGovtOptionId?: string
  ) => void;
}

const STUDIO_IMAGE_URL = '/src/assets/images/charvi_atelier_desk_1797490549271.jpg';

export function ShopOverview({ onNavigate }: ShopOverviewProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const { language, t } = useLanguage();

  const featuredCitizenServices = FEATURED_CITIZEN_IDS.map((id) =>
    GOVT_SERVICE_OPTIONS.find((opt) => opt.id === id)
  ).filter((opt): opt is (typeof GOVT_SERVICE_OPTIONS)[number] => Boolean(opt));

  return (
    <div className="space-y-10">
      {/* Editorial Split Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-8 sm:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-teal-700 tracking-wide">
              {t.overview.kicker}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#14181F] tracking-tight leading-[1.12] text-balance">
              {t.overview.heroTitle}
            </h1>
            <p className="text-base text-stone-600 leading-relaxed max-w-2xl">
              {t.overview.heroBody}
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('book_service', 'govt_services', 'pan_card', 'pan_new')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
              >
                {t.overview.bookServiceBtn}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('billing')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-stone-800 bg-[#FAF8F4] border border-stone-300 rounded-lg hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Receipt className="w-4 h-4 text-teal-700" />
                {t.overview.createBillBtn}
              </button>
            </div>

            <div className="pt-5 border-t border-stone-200 grid grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-stone-500">{t.overview.printingTitle}</p>
                <p className="text-sm font-mono font-semibold tabular-nums text-[#14181F] mt-0.5">
                  {t.overview.printingPrice}
                </p>
              </div>
              <div>
                <p className="text-xs text-stone-500">{t.overview.scanningTitle}</p>
                <p className="text-sm font-mono font-semibold tabular-nums text-[#14181F] mt-0.5">
                  {t.overview.scanningPrice}
                </p>
              </div>
              <div>
                <p className="text-xs text-stone-500">{t.overview.govtTitle}</p>
                <p className="text-sm font-mono font-semibold tabular-nums text-teal-800 mt-0.5">
                  {t.overview.govtPrice}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-stone-200 border border-stone-200 rounded-xl overflow-hidden min-h-[280px]">
          {!imageFailed ? (
            <img
              src={STUDIO_IMAGE_URL}
              alt="Charvi Cyber Center digital printing and citizen services counter"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-full lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-stone-100 to-stone-200 flex flex-col items-center justify-center p-6 text-center gap-3">
              <Printer className="w-10 h-10 text-teal-700" />
              <p className="text-sm font-semibold text-stone-800">{t.brandName}</p>
              <p className="text-xs text-stone-500">{t.nav.footerTagline}</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Citizen & Government Services Directory (All 9 Requested Services) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#14181F] tracking-tight">
              {t.overview.govtSectionTitle}
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              {t.overview.govtSectionSub}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('billing')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 hover:underline whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            {t.overview.openBillingLink}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredCitizenServices.map((svc) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => onNavigate('book_service', 'govt_services', svc.group, svc.id)}
              className="group text-left bg-white border border-stone-200 rounded-xl p-5 hover:border-teal-600 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 text-teal-700">
                    <Landmark className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-medium text-stone-500">{svc.processingEta}</span>
                  </div>
                  <span className="font-mono text-base font-bold tabular-nums text-teal-800 whitespace-nowrap shrink-0">
                    ₹{svc.serviceFee.toLocaleString('en-IN')}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#14181F] group-hover:text-teal-800 transition-colors">
                  {language === 'kn' ? svc.labelKn : svc.label}
                </h3>
                <p className="text-xs text-stone-500 line-clamp-1">
                  {svc.requiredDocs.slice(0, 3).join(' · ')}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-teal-700">
                <span>{t.overview.actionApplyOnline}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Core Print, Scan & Money Transfer Counter */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('book_service', 'printing')}
          className="text-left bg-white border border-stone-200 rounded-xl p-6 hover:border-teal-600 transition-colors space-y-3"
        >
          <div className="flex items-center justify-between">
            <Printer className="w-5 h-5 text-teal-700" />
            <span className="text-xs font-mono font-semibold tabular-nums text-stone-600">
              {t.overview.printingPrice}
            </span>
          </div>
          <h2 className="text-base font-semibold text-[#14181F]">{t.overview.printingTitle}</h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            {t.overview.printingDesc}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('book_service', 'scanning')}
          className="text-left bg-white border border-stone-200 rounded-xl p-6 hover:border-teal-600 transition-colors space-y-3"
        >
          <div className="flex items-center justify-between">
            <ScanLine className="w-5 h-5 text-teal-700" />
            <span className="text-xs font-mono font-semibold tabular-nums text-stone-600">
              {t.overview.scanningPrice}
            </span>
          </div>
          <h2 className="text-base font-semibold text-[#14181F]">{t.overview.scanningTitle}</h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            {t.overview.scanningDesc}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('book_service', 'money_transfer')}
          className="text-left bg-white border border-stone-200 rounded-xl p-6 hover:border-teal-600 transition-colors space-y-3"
        >
          <div className="flex items-center justify-between">
            <Banknote className="w-5 h-5 text-teal-700" />
            <span className="text-xs font-mono font-semibold tabular-nums text-stone-600">
              {t.overview.transferPrice}
            </span>
          </div>
          <h2 className="text-base font-semibold text-[#14181F]">{t.overview.transferTitle}</h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            {t.overview.transferDesc}
          </p>
        </button>
      </section>

      {/* Complete Transparent Shop Rate Card Table */}
      <section className="bg-white border border-stone-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#14181F]">
              {t.overview.rateCardTitle}
            </h2>
            <p className="text-xs text-stone-500">{t.overview.rateCardSub}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('track_order')}
            className="text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
          >
            {t.overview.trackExistingLink}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-[#FAF8F4] text-xs font-medium text-stone-500">
                <th className="py-3 px-6">{t.overview.colService}</th>
                <th className="py-3 px-4">{t.overview.colSpec}</th>
                <th className="py-3 px-4 text-right">{t.overview.colRate}</th>
                <th className="py-3 px-6 text-right">{t.overview.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              {GOVT_SERVICE_OPTIONS.map((govt) => (
                <tr key={govt.id} className="hover:bg-[#FAF8F4] transition-colors">
                  <td className="py-3 px-6 font-medium text-[#14181F]">
                    {language === 'kn' ? govt.labelKn : govt.label}
                  </td>
                  <td className="py-3 px-4 text-stone-600">
                    {t.services.govt_services} · {govt.processingEta}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-[#14181F] whitespace-nowrap">
                    ₹{govt.serviceFee.toFixed(2)}
                  </td>
                  <td className="py-3 px-6 text-right">
                    <button
                      type="button"
                      onClick={() => onNavigate('book_service', 'govt_services', govt.group, govt.id)}
                      className="text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap shrink-0"
                    >
                      {t.overview.actionApplyOnline}
                    </button>
                  </td>
                </tr>
              ))}
              {PRINT_OPTIONS.map((opt) => (
                <tr key={opt.id} className="hover:bg-[#FAF8F4] transition-colors">
                  <td className="py-3 px-6 font-medium text-[#14181F]">{opt.label}</td>
                  <td className="py-3 px-4 text-stone-600">
                    {t.services.printing} · {opt.paperSize} · {opt.colorMode === 'bw' ? 'Monochrome' : 'Full Color'}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-[#14181F] whitespace-nowrap">
                    ₹{opt.pricePerPage.toFixed(2)} / pg
                  </td>
                  <td className="py-3 px-6 text-right">
                    <button
                      type="button"
                      onClick={() => onNavigate('book_service', 'printing')}
                      className="text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap shrink-0"
                    >
                      {t.overview.actionOrderPrint}
                    </button>
                  </td>
                </tr>
              ))}
              {SCAN_OPTIONS.map((opt) => (
                <tr key={opt.id} className="hover:bg-[#FAF8F4] transition-colors">
                  <td className="py-3 px-6 font-medium text-[#14181F]">{opt.label}</td>
                  <td className="py-3 px-4 text-stone-600">
                    {t.services.scanning} · {opt.resolution}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-[#14181F] whitespace-nowrap">
                    ₹{opt.pricePerPage.toFixed(2)}
                  </td>
                  <td className="py-3 px-6 text-right">
                    <button
                      type="button"
                      onClick={() => onNavigate('book_service', 'scanning')}
                      className="text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap shrink-0"
                    >
                      {t.overview.actionBookScan}
                    </button>
                  </td>
                </tr>
              ))}
              <tr className="hover:bg-[#FAF8F4] transition-colors">
                <td className="py-3 px-6 font-medium text-[#14181F]">{t.overview.transferRowTitle}</td>
                <td className="py-3 px-4 text-stone-600">{t.overview.transferRowSpec}</td>
                <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-[#14181F] whitespace-nowrap">
                  {t.overview.transferRowRate}
                </td>
                <td className="py-3 px-6 text-right">
                  <button
                    type="button"
                    onClick={() => onNavigate('book_service', 'money_transfer')}
                    className="text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap shrink-0"
                  >
                    {t.overview.actionStartTransfer}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
