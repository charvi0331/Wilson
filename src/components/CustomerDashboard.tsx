import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FilePlus2,
  Landmark,
  LogIn,
  PackageCheck,
  Printer,
  Receipt,
  ScanLine,
  Search,
  Banknote,
  XCircle,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { formatINR } from '../data/rateCard';
import { cancelCustomerOrder, formatTimestamp } from '../services/shopService';
import {
  ActiveWorkspaceView,
  Invoice,
  OrderStatus,
  ServiceOrder,
  ServiceType,
} from '../types/shop';

interface CustomerDashboardProps {
  orders: ServiceOrder[];
  invoices: Invoice[];
  loading: boolean;
  onNavigate: (view: ActiveWorkspaceView, preselectService?: ServiceType) => void;
  onSelectOrderToTrack: (orderId: string) => void;
  onOpenInvoiceById: (invoiceId: string) => void;
  onCreateBillFromOrder: (order: ServiceOrder) => void;
}

type StatusFilter = 'all' | 'active' | 'completed' | 'cancelled';

export function StatusLabel({ status }: { status: OrderStatus }) {
  const { t } = useLanguage();
  switch (status) {
    case 'received':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          {t.statuses.received}
        </span>
      );
    case 'processing':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 whitespace-nowrap">
          <Loader2 className="w-3.5 h-3.5 shrink-0" />
          {t.statuses.processing}
        </span>
      );
    case 'ready':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap">
          <PackageCheck className="w-3.5 h-3.5 shrink-0" />
          {t.statuses.ready}
        </span>
      );
    case 'completed':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          {t.statuses.completed}
        </span>
      );
    case 'cancelled':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700 whitespace-nowrap">
          <XCircle className="w-3.5 h-3.5 shrink-0" />
          {t.statuses.cancelled}
        </span>
      );
  }
}

export function ServiceName({ serviceType }: { serviceType: ServiceType }) {
  const { t } = useLanguage();
  switch (serviceType) {
    case 'printing':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 whitespace-nowrap">
          <Printer className="w-3.5 h-3.5 text-teal-700 shrink-0" />
          {t.services.printing}
        </span>
      );
    case 'scanning':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 whitespace-nowrap">
          <ScanLine className="w-3.5 h-3.5 text-teal-700 shrink-0" />
          {t.services.scanning}
        </span>
      );
    case 'money_transfer':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 whitespace-nowrap">
          <Banknote className="w-3.5 h-3.5 text-teal-700 shrink-0" />
          {t.services.money_transfer}
        </span>
      );
    case 'govt_services':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 whitespace-nowrap">
          <Landmark className="w-3.5 h-3.5 text-teal-700 shrink-0" />
          {t.services.govt_services}
        </span>
      );
  }
}

export function CustomerDashboard({
  orders,
  invoices,
  loading,
  onNavigate,
  onSelectOrderToTrack,
  onOpenInvoiceById,
  onCreateBillFromOrder,
}: CustomerDashboardProps) {
  const { user, profile, signInWithGoogle, signingIn, updatePhone } = useAuth();
  const { t } = useLanguage();
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [editingPhone, setEditingPhone] = useState(false);
  const [phoneInput, setPhoneInput] = useState(profile?.phone || '');
  const [savingPhone, setSavingPhone] = useState(false);

  const stats = useMemo(() => {
    const activeCount = orders.filter((o) => ['received', 'processing', 'ready'].includes(o.status)).length;
    const totalSpend = orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.amount, 0);
    const unpaidBalance = invoices
      .filter((inv) => inv.status !== 'void' && inv.paymentStatus !== 'paid')
      .reduce((sum, inv) => sum + inv.totalAmount, 0);
    return {
      totalOrders: orders.length,
      activeCount,
      totalSpend,
      unpaidBalance,
    };
  }, [orders, invoices]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (filter === 'active' && !['received', 'processing', 'ready'].includes(order.status)) {
        return false;
      }
      if (filter === 'completed' && order.status !== 'completed') {
        return false;
      }
      if (filter === 'cancelled' && order.status !== 'cancelled') {
        return false;
      }
      if (!q) return true;
      return (
        order.trackingCode.toLowerCase().includes(q) ||
        order.title.toLowerCase().includes(q) ||
        order.detailsSummary.toLowerCase().includes(q)
      );
    });
  }, [orders, filter, searchQuery]);

  const handleCancelOrder = async (orderId: string) => {
    setCancellingId(orderId);
    try {
      await cancelCustomerOrder(orderId);
    } finally {
      setCancellingId(null);
    }
  };

  const handleSavePhone = async () => {
    setSavingPhone(true);
    try {
      await updatePhone(phoneInput);
      setEditingPhone(false);
    } finally {
      setSavingPhone(false);
    }
  };

  if (!user) {
    return (
      <div className="bg-white border border-stone-200 rounded-xl p-10 text-center max-w-xl mx-auto space-y-4">
        <h1 className="font-display text-xl font-bold text-[#14181F]">{t.dashboard.title}</h1>
        <p className="text-sm text-stone-600 leading-relaxed">
          {t.dashboard.signInDesc}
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

  return (
    <div className="space-y-8">
      {/* Header + Quick Contact Phone Sync */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14181F] tracking-tight">
            {t.dashboard.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mt-1">
            <span>{profile?.displayName || user.displayName || t.billing.colCustomer}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{user.email}</span>
            <span aria-hidden="true">&middot;</span>
            {editingPhone ? (
              <span className="inline-flex items-center gap-1.5">
                <input
                  type="tel"
                  maxLength={20}
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder={t.book.phonePlaceholder}
                  className="px-2 py-0.5 text-xs font-mono border border-stone-300 rounded bg-white text-[#14181F]"
                />
                <button
                  type="button"
                  onClick={() => void handleSavePhone()}
                  disabled={savingPhone}
                  className="text-teal-700 font-medium hover:underline"
                >
                  {savingPhone ? t.dashboard.saving : t.dashboard.save}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingPhone(false)}
                  className="text-stone-500 hover:text-stone-800"
                >
                  {t.dashboard.cancel}
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setPhoneInput(profile?.phone || '');
                  setEditingPhone(true);
                }}
                className="text-teal-700 font-medium hover:underline"
              >
                {profile?.phone ? `${t.dashboard.phonePrefix} ${profile.phone}` : t.dashboard.addPhone}
              </button>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('book_service', 'printing')}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
        >
          <FilePlus2 className="w-4 h-4" />
          {t.dashboard.newOrderBtn}
        </button>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-stone-500">{t.dashboard.totalOrders}</p>
          <p className="text-2xl font-mono font-bold tabular-nums text-[#14181F]">
            {stats.totalOrders}
          </p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-stone-500">{t.dashboard.activeJobs}</p>
          <p className="text-2xl font-mono font-bold tabular-nums text-teal-700">
            {stats.activeCount}
          </p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-stone-500">{t.dashboard.totalValue}</p>
          <p className="text-2xl font-mono font-bold tabular-nums text-[#14181F]">
            {formatINR(stats.totalSpend)}
          </p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-1">
          <p className="text-xs text-stone-500">{t.dashboard.pendingBalance}</p>
          <p className="text-2xl font-mono font-bold tabular-nums text-[#14181F]">
            {formatINR(stats.unpaidBalance)}
          </p>
        </div>
      </div>

      {/* Orders Table Card */}
      <section className="bg-white border border-stone-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-4">
          {/* Interactive Filter Controls */}
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg">
            {(
              [
                { id: 'all', label: t.dashboard.filterAll },
                { id: 'active', label: t.dashboard.filterActive },
                { id: 'completed', label: t.dashboard.filterCompleted },
                { id: 'cancelled', label: t.dashboard.filterCancelled },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-white text-teal-900 shadow-sm'
                    : 'text-stone-600 hover:text-[#14181F]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.dashboard.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF8F4] border border-stone-200 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-teal-600"
            />
          </div>
        </div>

        {loading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3].map((row) => (
              <div key={row} className="h-11 bg-stone-100 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <p className="text-sm font-medium text-[#14181F]">
              {orders.length === 0
                ? t.dashboard.emptyTitle
                : t.dashboard.emptyFilteredTitle}
            </p>
            <p className="text-xs text-stone-500 max-w-md mx-auto">
              {orders.length === 0
                ? t.dashboard.emptyDesc
                : t.dashboard.emptyFilteredDesc}
            </p>
            {orders.length === 0 && (
              <button
                type="button"
                onClick={() => onNavigate('book_service', 'printing')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
              >
                {t.dashboard.bookFirstCta}
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-[#FAF8F4] text-xs font-medium text-stone-500">
                  <th className="py-3 px-6">{t.dashboard.colTracking}</th>
                  <th className="py-3 px-4">{t.dashboard.colService}</th>
                  <th className="py-3 px-4">{t.dashboard.colDetails}</th>
                  <th className="py-3 px-4">{t.dashboard.colStatus}</th>
                  <th className="py-3 px-4 text-right">{t.dashboard.colAmount}</th>
                  <th className="py-3 px-6 text-right">{t.dashboard.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#FAF8F4] transition-colors">
                    <td className="py-3 px-6 align-top">
                      <button
                        type="button"
                        onClick={() => onSelectOrderToTrack(order.id)}
                        className="font-mono text-xs font-semibold tabular-nums text-teal-700 hover:underline whitespace-nowrap"
                      >
                        {order.trackingCode}
                      </button>
                      <div className="text-xs text-stone-400 mt-0.5 whitespace-nowrap">
                        {formatTimestamp(order.createdAt)}
                      </div>
                    </td>
                    <td className="py-3 px-4 align-top">
                      <ServiceName serviceType={order.serviceType} />
                    </td>
                    <td className="py-3 px-4 align-top max-w-xs">
                      <div className="font-medium text-[#14181F] truncate">{order.title}</div>
                      <div className="text-xs text-stone-500 truncate">{order.detailsSummary}</div>
                    </td>
                    <td className="py-3 px-4 align-top">
                      <StatusLabel status={order.status} />
                      <div className="text-xs text-stone-500 mt-0.5 capitalize">
                        {t.statuses[order.paymentStatus] || order.paymentStatus} &middot;{' '}
                        {order.paymentMethod.replace(/_/g, ' ')}
                      </div>
                    </td>
                    <td className="py-3 px-4 align-top text-right font-mono font-semibold tabular-nums text-[#14181F] whitespace-nowrap">
                      {formatINR(order.amount)}
                    </td>
                    <td className="py-3 px-6 align-top text-right">
                      <div className="inline-flex items-center justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectOrderToTrack(order.id)}
                          className="text-xs font-medium text-stone-700 hover:text-teal-700 whitespace-nowrap"
                        >
                          {t.dashboard.actionTrack}
                        </button>
                        {order.invoiceId ? (
                          <button
                            type="button"
                            onClick={() => onOpenInvoiceById(order.invoiceId)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap"
                          >
                            <Receipt className="w-3.5 h-3.5" />
                            {t.dashboard.actionInvoice}
                          </button>
                        ) : (
                          order.status !== 'cancelled' && (
                            <button
                              type="button"
                              onClick={() => onCreateBillFromOrder(order)}
                              className="text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap"
                            >
                              {t.dashboard.actionCreateBill}
                            </button>
                          )
                        )}
                        {order.status === 'received' && (
                          <button
                            type="button"
                            disabled={cancellingId === order.id}
                            onClick={() => void handleCancelOrder(order.id)}
                            className="text-xs font-medium text-red-600 hover:underline disabled:opacity-50 whitespace-nowrap"
                          >
                            {cancellingId === order.id
                              ? t.dashboard.actionCancelling
                              : t.dashboard.actionCancel}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
