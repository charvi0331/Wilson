import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Loader2,
  LogIn,
  PackageCheck,
  Receipt,
  Search,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { formatINR } from '../data/rateCard';
import { formatTimestamp } from '../services/shopService';
import { OrderStatus, ServiceOrder } from '../types/shop';
import { ServiceName, StatusLabel } from './CustomerDashboard';

interface OrderTrackingProps {
  orders: ServiceOrder[];
  selectedOrderId: string | null;
  onSelectOrder: (orderId: string) => void;
  onOpenInvoiceById: (invoiceId: string) => void;
  onCreateBillFromOrder: (order: ServiceOrder) => void;
}

function getStepIndex(status: OrderStatus): number {
  switch (status) {
    case 'received':
      return 0;
    case 'processing':
      return 1;
    case 'ready':
      return 2;
    case 'completed':
      return 3;
    default:
      return -1;
  }
}

export function OrderTracking({
  orders,
  selectedOrderId,
  onSelectOrder,
  onOpenInvoiceById,
  onCreateBillFromOrder,
}: OrderTrackingProps) {
  const { user, signInWithGoogle, signingIn } = useAuth();
  const { t } = useLanguage();
  const [trackingQuery, setTrackingQuery] = useState('');

  const steps: { key: Exclude<OrderStatus, 'cancelled'>; label: string; desc: string }[] = useMemo(
    () => [
      { key: 'received', label: t.tracking.step1Title, desc: t.tracking.step1Desc },
      { key: 'processing', label: t.tracking.step2Title, desc: t.tracking.step2Desc },
      { key: 'ready', label: t.tracking.step3Title, desc: t.tracking.step3Desc },
      { key: 'completed', label: t.tracking.step4Title, desc: t.tracking.step4Desc },
    ],
    [t]
  );

  const matchedOrders = useMemo(() => {
    const q = trackingQuery.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.trackingCode.toLowerCase().includes(q) ||
        o.title.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q)
    );
  }, [orders, trackingQuery]);

  const activeOrder = useMemo(() => {
    if (selectedOrderId) {
      const found = orders.find((o) => o.id === selectedOrderId);
      if (found) return found;
    }
    return matchedOrders[0] ?? null;
  }, [orders, selectedOrderId, matchedOrders]);

  if (!user) {
    return (
      <div className="bg-white border border-stone-200 rounded-xl p-10 text-center max-w-xl mx-auto space-y-4">
        <h1 className="font-display text-xl font-bold text-[#14181F]">{t.tracking.title}</h1>
        <p className="text-sm text-stone-600 leading-relaxed">
          {t.tracking.signInDesc}
        </p>
        <button
          type="button"
          onClick={() => void signInWithGoogle()}
          disabled={signingIn}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap"
        >
          <LogIn className="w-4 h-4" />
          {signingIn ? t.nav.signingIn : t.nav.signInGoogle}
        </button>
      </div>
    );
  }

  const stepIndex = activeOrder ? getStepIndex(activeOrder.status) : -1;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14181F] tracking-tight">{t.tracking.title}</h1>
          <p className="text-sm text-stone-500">{t.tracking.subtitle}</p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={trackingQuery}
            onChange={(e) => setTrackingQuery(e.target.value)}
            placeholder={t.tracking.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-sm font-mono bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Order List */}
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-stone-200 bg-[#FAF8F4] flex items-center justify-between">
            <h2 className="text-xs font-semibold text-stone-700">{t.tracking.yourOrders}</h2>
            <span className="text-xs font-mono tabular-nums text-stone-500">
              {matchedOrders.length} {t.tracking.foundSuffix}
            </span>
          </div>
          {matchedOrders.length === 0 ? (
            <div className="p-8 text-center text-xs text-stone-500">
              {t.tracking.noOrders}
            </div>
          ) : (
            <div className="divide-y divide-stone-100 max-h-[540px] overflow-y-auto">
              {matchedOrders.map((order) => {
                const isSelected = activeOrder?.id === order.id;
                return (
                  <button
                    key={order.id}
                    type="button"
                    onClick={() => onSelectOrder(order.id)}
                    className={`w-full text-left px-5 py-4 transition-colors space-y-1.5 ${
                      isSelected ? 'bg-teal-50/70' : 'hover:bg-[#FAF8F4]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold tabular-nums text-teal-700">
                        {order.trackingCode}
                      </span>
                      <StatusLabel status={order.status} />
                    </div>
                    <p className="text-sm font-medium text-[#14181F] truncate">{order.title}</p>
                    <div className="flex items-center justify-between text-xs text-stone-500">
                      <span>{formatTimestamp(order.createdAt)}</span>
                      <span className="font-mono tabular-nums font-medium text-stone-800">
                        {formatINR(order.amount)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Milestone Inspector */}
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-6 space-y-6">
          {!activeOrder ? (
            <div className="py-12 text-center text-sm text-stone-500">
              {t.tracking.selectOrderHint}
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-stone-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span className="font-mono font-semibold text-teal-700 tabular-nums">
                      {activeOrder.trackingCode}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <ServiceName serviceType={activeOrder.serviceType} />
                    <span aria-hidden="true">&middot;</span>
                    <span>{formatTimestamp(activeOrder.createdAt)}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#14181F]">{activeOrder.title}</h2>
                  <p className="text-xs text-stone-600">{activeOrder.detailsSummary}</p>
                </div>

                <div className="text-right space-y-1">
                  <p className="text-xs text-stone-500">{t.tracking.orderTotal}</p>
                  <p className="text-xl font-mono font-bold tabular-nums text-[#14181F]">
                    {formatINR(activeOrder.amount)}
                  </p>
                  <p className="text-xs text-stone-500 capitalize">
                    {t.statuses[activeOrder.paymentStatus] || activeOrder.paymentStatus} &middot;{' '}
                    {activeOrder.paymentMethod.replace(/_/g, ' ')}
                  </p>
                </div>
              </div>

              {/* 4-Stage Milestone Stepper */}
              {activeOrder.status === 'cancelled' ? (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-800">
                  <XCircle className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold">{t.tracking.cancelledTitle}</p>
                    <p className="text-xs text-red-700">
                      {t.tracking.cancelledDesc}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-stone-500">{t.tracking.timelineTitle}</h3>
                  <div className="space-y-3">
                    {steps.map((step, idx) => {
                      const done = idx < stepIndex || activeOrder.status === 'completed';
                      const current = idx === stepIndex && activeOrder.status !== 'completed';
                      return (
                        <div
                          key={step.key}
                          className={`flex items-start gap-3.5 p-3.5 rounded-lg border ${
                            current
                              ? 'border-teal-300 bg-teal-50/50'
                              : done
                                ? 'border-emerald-200 bg-emerald-50/30'
                                : 'border-stone-200 bg-[#FAF8F4]'
                          }`}
                        >
                          <div className="mt-0.5 shrink-0">
                            {done ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            ) : current ? (
                              idx === 1 ? (
                                <Loader2 className="w-4 h-4 text-teal-700" />
                              ) : idx === 2 ? (
                                <PackageCheck className="w-4 h-4 text-emerald-700" />
                              ) : (
                                <Clock className="w-4 h-4 text-amber-600" />
                              )
                            ) : (
                              <Clock className="w-4 h-4 text-stone-300" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p
                                className={`text-sm font-semibold ${
                                  done || current ? 'text-[#14181F]' : 'text-stone-400'
                                }`}
                              >
                                {step.label}
                              </p>
                              <span className="text-xs font-medium text-stone-500">
                                {done
                                  ? t.tracking.stageDone
                                  : current
                                    ? t.tracking.stageCurrent
                                    : t.tracking.stageUpcoming}
                              </span>
                            </div>
                            <p
                              className={`text-xs mt-0.5 ${
                                done || current ? 'text-stone-600' : 'text-stone-400'
                              }`}
                            >
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Notes & Counter Remarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-3.5 bg-[#FAF8F4] border border-stone-200 rounded-lg space-y-1">
                  <p className="text-xs font-medium text-stone-500">{t.tracking.customerNote}</p>
                  <p className="text-xs text-stone-800">
                    {activeOrder.notes || t.tracking.noCustomerNote}
                  </p>
                </div>
                <div className="p-3.5 bg-[#FAF8F4] border border-stone-200 rounded-lg space-y-1">
                  <p className="text-xs font-medium text-stone-500">{t.tracking.counterRemark}</p>
                  <p className="text-xs text-stone-800">
                    {activeOrder.operatorNotes || t.tracking.awaitingOperator}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-stone-100">
                {activeOrder.invoiceId ? (
                  <button
                    type="button"
                    onClick={() => onOpenInvoiceById(activeOrder.invoiceId)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap"
                  >
                    <Receipt className="w-3.5 h-3.5" />
                    {t.tracking.viewPrintBill}
                  </button>
                ) : (
                  activeOrder.status !== 'cancelled' && (
                    <button
                      type="button"
                      onClick={() => onCreateBillFromOrder(activeOrder)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap"
                    >
                      <Receipt className="w-3.5 h-3.5" />
                      {t.tracking.generateBillBtn}
                    </button>
                  )
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
