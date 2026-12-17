import { useMemo, useState } from 'react';
import { Receipt, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatINR } from '../data/rateCard';
import { formatTimestamp, updateOrderByAdmin } from '../services/shopService';
import { OrderStatus, PaymentMethod, ServiceOrder } from '../types/shop';
import { ServiceName, StatusLabel } from './CustomerDashboard';

interface OperatorConsoleProps {
  orders: ServiceOrder[];
  onOpenInvoiceById: (invoiceId: string) => void;
  onCreateBillFromOrder: (order: ServiceOrder) => void;
}

export function OperatorConsole({
  orders,
  onOpenInvoiceById,
  onCreateBillFromOrder,
}: OperatorConsoleProps) {
  const { t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.trackingCode.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.title.toLowerCase().includes(q)
      );
    });
  }, [orders, statusFilter, searchQuery]);

  const handleUpdateOrder = async (
    order: ServiceOrder,
    patch: Partial<{
      status: OrderStatus;
      paymentStatus: 'unpaid' | 'paid';
      paymentMethod: PaymentMethod;
      operatorNotes: string;
    }>
  ) => {
    setSavingId(order.id);
    try {
      await updateOrderByAdmin(order.id, {
        status: patch.status ?? order.status,
        paymentStatus: patch.paymentStatus ?? order.paymentStatus,
        paymentMethod: patch.paymentMethod ?? order.paymentMethod,
        operatorNotes: patch.operatorNotes ?? (noteDrafts[order.id] ?? order.operatorNotes),
      });
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14181F] tracking-tight">
            {t.operator.title}
          </h1>
          <p className="text-sm text-stone-500">
            {t.operator.subtitle}
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.operator.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 border border-stone-300/70 rounded-lg w-fit">
        {(
          [
            { id: 'all', label: t.dashboard.filterAll },
            { id: 'received', label: t.statuses.received },
            { id: 'processing', label: t.statuses.processing },
            { id: 'ready', label: t.statuses.ready },
            { id: 'completed', label: t.statuses.completed },
            { id: 'cancelled', label: t.statuses.cancelled },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setStatusFilter(tab.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              statusFilter === tab.id
                ? 'bg-white text-teal-900 shadow-sm'
                : 'text-stone-700 hover:text-[#14181F]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <section className="bg-white border border-stone-200 rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-stone-500">
            {t.operator.emptyQueue}
          </div>
        ) : (
          <div className="divide-y divide-stone-200">
            {filtered.map((order) => {
              const currentNote = noteDrafts[order.id] ?? order.operatorNotes;
              const isBusy = savingId === order.id;

              return (
                <div key={order.id} className="p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                        <span className="font-mono font-semibold text-teal-700 tabular-nums">
                          {order.trackingCode}
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <ServiceName serviceType={order.serviceType} />
                        <span aria-hidden="true">&middot;</span>
                        <span>{order.customerName}</span>
                        {order.customerPhone && (
                          <>
                            <span aria-hidden="true">&middot;</span>
                            <span className="font-mono">{order.customerPhone}</span>
                          </>
                        )}
                        <span aria-hidden="true">&middot;</span>
                        <span>{formatTimestamp(order.createdAt)}</span>
                      </div>
                      <h3 className="text-sm font-semibold text-[#14181F]">{order.title}</h3>
                      <p className="text-xs text-stone-600">{order.detailsSummary}</p>
                    </div>

                    <div className="text-right space-y-1">
                      <p className="text-base font-mono font-bold tabular-nums text-[#14181F]">
                        {formatINR(order.amount)}
                      </p>
                      <div>
                        <StatusLabel status={order.status} />
                      </div>
                    </div>
                  </div>

                  {/* Operator Controls */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center pt-2 border-t border-stone-100">
                    <div className="md:col-span-3">
                      <label className="block text-[11px] font-medium text-stone-500 mb-1">
                        {t.operator.orderStatus}
                      </label>
                      <select
                        disabled={isBusy}
                        value={order.status}
                        onChange={(e) =>
                          void handleUpdateOrder(order, {
                            status: e.target.value as OrderStatus,
                          })
                        }
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      >
                        <option value="received">{t.statuses.received}</option>
                        <option value="processing">{t.statuses.processing}</option>
                        <option value="ready">{t.statuses.ready}</option>
                        <option value="completed">{t.statuses.completed}</option>
                        <option value="cancelled">{t.statuses.cancelled}</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[11px] font-medium text-stone-500 mb-1">
                        {t.operator.payment}
                      </label>
                      <select
                        disabled={isBusy}
                        value={order.paymentStatus}
                        onChange={(e) =>
                          void handleUpdateOrder(order, {
                            paymentStatus: e.target.value as 'unpaid' | 'paid',
                          })
                        }
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                      >
                        <option value="unpaid">{t.statuses.unpaid}</option>
                        <option value="paid">{t.statuses.paid}</option>
                      </select>
                    </div>

                    <div className="md:col-span-5">
                      <label className="block text-[11px] font-medium text-stone-500 mb-1">
                        {t.operator.counterRemark}
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          maxLength={300}
                          value={currentNote}
                          onChange={(e) =>
                            setNoteDrafts((prev) => ({
                              ...prev,
                              [order.id]: e.target.value,
                            }))
                          }
                          placeholder={t.operator.remarkPlaceholder}
                          className="flex-1 px-2.5 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                        />
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void handleUpdateOrder(order, { operatorNotes: currentNote })
                          }
                          className="px-3 py-1.5 text-xs font-medium text-stone-700 bg-[#FAF8F4] border border-stone-300 rounded-lg hover:bg-stone-200 transition-colors whitespace-nowrap shrink-0"
                        >
                          {t.operator.saveNote}
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-2 flex justify-end pt-4 md:pt-5">
                      {order.invoiceId ? (
                        <button
                          type="button"
                          onClick={() => onOpenInvoiceById(order.invoiceId)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 transition-colors whitespace-nowrap"
                        >
                          <Receipt className="w-3.5 h-3.5" />
                          {t.operator.viewBill}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onCreateBillFromOrder(order)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap"
                        >
                          <Receipt className="w-3.5 h-3.5" />
                          {t.operator.createBill}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
