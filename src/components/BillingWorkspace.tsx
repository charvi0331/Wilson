import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  LogIn,
  Plus,
  Receipt,
  Search,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { CATALOG_LINE_PRESETS, formatINR } from '../data/rateCard';
import {
  createInvoiceWithItems,
  formatTimestamp,
  updateInvoiceStatusByAdmin,
} from '../services/shopService';
import {
  Invoice,
  InvoiceItemCategory,
  InvoiceItemInput,
  PaymentMethod,
  PaymentStatus,
  ServiceOrder,
} from '../types/shop';

interface BillingWorkspaceProps {
  orders: ServiceOrder[];
  invoices: Invoice[];
  prefillOrder: ServiceOrder | null;
  onClearPrefillOrder: () => void;
  onOpenInvoice: (invoice: Invoice) => void;
}

export function BillingWorkspace({
  orders,
  invoices,
  prefillOrder,
  onClearPrefillOrder,
  onOpenInvoice,
}: BillingWorkspaceProps) {
  const { user, profile, isAdmin, signInWithGoogle, signingIn } = useAuth();
  const { t } = useLanguage();

  // Builder state
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [taxRate, setTaxRate] = useState<number>(0);
  const [discount, setDiscount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('paid');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<InvoiceItemInput[]>([
    {
      description: 'A4 Color Laser Print (per page)',
      category: 'printing',
      quantity: 10,
      unitPrice: 10,
      lineTotal: 100,
    },
  ]);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastCreatedNumber, setLastCreatedNumber] = useState<string | null>(null);

  // Ledger search
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (prefillOrder) {
      setSelectedOrderId(prefillOrder.id);
      setCustomerName(prefillOrder.customerName);
      setCustomerPhone(prefillOrder.customerPhone);
      setCustomerEmail(prefillOrder.customerEmail);
      setPaymentMethod(prefillOrder.paymentMethod);
      setItems([
        {
          description: prefillOrder.title,
          category:
            prefillOrder.serviceType === 'printing'
              ? 'printing'
              : prefillOrder.serviceType === 'scanning'
                ? 'scanning'
                : prefillOrder.serviceType === 'govt_services'
                  ? 'govt_services'
                  : 'money_transfer',
          quantity: 1,
          unitPrice: prefillOrder.amount,
          lineTotal: prefillOrder.amount,
        },
      ]);
      onClearPrefillOrder();
    } else if (user && !customerName) {
      setCustomerName(profile?.displayName || user.displayName || '');
      setCustomerPhone(profile?.phone || '');
      setCustomerEmail(user.email || '');
    }
  }, [prefillOrder, onClearPrefillOrder, user, profile, customerName]);

  const unbilledOrders = useMemo(
    () => orders.filter((o) => !o.invoiceId && o.status !== 'cancelled'),
    [orders]
  );

  const handleLinkOrder = (orderId: string) => {
    setSelectedOrderId(orderId);
    const match = orders.find((o) => o.id === orderId);
    if (!match) return;
    setCustomerName(match.customerName);
    setCustomerPhone(match.customerPhone);
    setCustomerEmail(match.customerEmail);
    setPaymentMethod(match.paymentMethod);
    setItems([
      {
        description: match.title,
        category:
          match.serviceType === 'printing'
            ? 'printing'
            : match.serviceType === 'scanning'
              ? 'scanning'
              : match.serviceType === 'govt_services'
                ? 'govt_services'
                : 'money_transfer',
        quantity: 1,
        unitPrice: match.amount,
        lineTotal: match.amount,
      },
    ]);
  };

  const addPresetItem = (presetId: string) => {
    const preset = CATALOG_LINE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setItems((prev) => [
      ...prev,
      {
        description: preset.description,
        category: preset.category,
        quantity: 1,
        unitPrice: preset.unitPrice,
        lineTotal: preset.unitPrice,
      },
    ]);
  };

  const addBlankItem = () => {
    setItems((prev) => [
      ...prev,
      {
        description: '',
        category: 'other',
        quantity: 1,
        unitPrice: 0,
        lineTotal: 0,
      },
    ]);
  };

  const updateItem = (
    idx: number,
    patch: Partial<{
      description: string;
      category: InvoiceItemCategory;
      quantity: number;
      unitPrice: number;
    }>
  ) => {
    setItems((prev) =>
      prev.map((item, i) => {
        if (i !== idx) return item;
        const nextQty = patch.quantity !== undefined ? Math.max(1, patch.quantity) : item.quantity;
        const nextPrice = patch.unitPrice !== undefined ? Math.max(0, patch.unitPrice) : item.unitPrice;
        return {
          ...item,
          ...patch,
          quantity: nextQty,
          unitPrice: nextPrice,
          lineTotal: Math.round(nextQty * nextPrice * 100) / 100,
        };
      })
    );
  };

  const removeItem = (idx: number) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const totals = useMemo(() => {
    const subtotal = Math.round(items.reduce((sum, i) => sum + i.lineTotal, 0) * 100) / 100;
    const safeDiscount = Math.min(subtotal, Math.max(0, Number(discount) || 0));
    const taxable = Math.max(0, subtotal - safeDiscount);
    const taxAmount = Math.round((taxable * taxRate) / 100 * 100) / 100;
    const grandTotal = Math.round((taxable + taxAmount) * 100) / 100;
    return { subtotal, safeDiscount, taxAmount, grandTotal };
  }, [items, discount, taxRate]);

  const handleGenerateBill = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLastCreatedNumber(null);

    if (!user) {
      setErrorMsg('Please sign in with Google to save bills and invoices.');
      return;
    }

    const validItems = items.filter((i) => i.description.trim().length > 0 && i.quantity > 0);
    if (validItems.length === 0) {
      setErrorMsg('Add at least one line item with a description.');
      return;
    }

    if (!customerName.trim()) {
      setErrorMsg('Please enter the customer name for the bill.');
      return;
    }

    setSaving(true);
    try {
      const linkedOrder = selectedOrderId ? orders.find((o) => o.id === selectedOrderId) : undefined;
      const targetCustomerId =
        isAdmin && linkedOrder
          ? linkedOrder.customerId
          : isAdmin && !linkedOrder
            ? user.uid
            : user.uid;

      const canLinkOrder = Boolean(
        linkedOrder &&
          !linkedOrder.invoiceId &&
          (isAdmin ||
            (linkedOrder.customerId === user.uid &&
              linkedOrder.status !== 'completed' &&
              linkedOrder.status !== 'cancelled'))
      );

      const res = await createInvoiceWithItems({
        orderId: linkedOrder?.id || '',
        customerId: targetCustomerId,
        createdBy: user.uid,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail.trim(),
        taxRate,
        discount: totals.safeDiscount,
        paymentStatus: isAdmin ? paymentStatus : 'unpaid',
        paymentMethod,
        status: isAdmin ? (paymentStatus === 'paid' ? 'paid' : 'issued') : 'issued',
        notes: notes.trim(),
        items: validItems,
        isAdminAction: isAdmin,
        canLinkOrder,
      });

      setLastCreatedNumber(res.invoiceNumber);
      setSelectedOrderId('');
      setNotes('');
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : 'Unable to generate invoice.');
    } finally {
      setSaving(false);
    }
  };

  const filteredInvoices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return invoices;
    return invoices.filter(
      (inv) =>
        inv.invoiceNumber.toLowerCase().includes(q) ||
        inv.customerName.toLowerCase().includes(q) ||
        inv.customerPhone.toLowerCase().includes(q)
    );
  }, [invoices, searchQuery]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14181F] tracking-tight">
            {t.billing.title}
          </h1>
          <p className="text-sm text-stone-500">
            {t.billing.subtitle}
          </p>
        </div>
      </div>

      {!user && (
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm text-teal-950">
            <span className="font-semibold">{t.billing.signInBannerBold}</span>{' '}
            {t.billing.signInBannerText}
          </div>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            disabled={signingIn}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
          >
            <LogIn className="w-3.5 h-3.5" />
            {signingIn ? t.nav.signingIn : t.nav.signInGoogle}
          </button>
        </div>
      )}

      {/* Invoice Builder */}
      <form onSubmit={handleGenerateBill} className="bg-white border border-stone-200 rounded-xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-100">
          <h2 className="text-base font-semibold text-[#14181F]">{t.billing.createHeading}</h2>

          {unbilledOrders.length > 0 && (
            <div className="flex items-center gap-2">
              <label className="text-xs text-stone-500 whitespace-nowrap">{t.billing.linkOrderLabel}</label>
              <select
                value={selectedOrderId}
                onChange={(e) => handleLinkOrder(e.target.value)}
                className="px-3 py-1.5 text-xs bg-[#FAF8F4] border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="">{t.billing.standaloneOption}</option>
                {unbilledOrders.map((ord) => (
                  <option key={ord.id} value={ord.id}>
                    {ord.trackingCode} — {ord.title} ({formatINR(ord.amount)})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Customer Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1.5">
              {t.billing.customerNameLabel}
            </label>
            <input
              type="text"
              required
              maxLength={80}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={t.book.customerNamePlaceholder}
              className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1.5">
              {t.billing.phoneLabel}
            </label>
            <input
              type="tel"
              maxLength={20}
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder={t.book.phonePlaceholder}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1.5">
              {t.billing.emailLabel}
            </label>
            <input
              type="email"
              maxLength={120}
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="customer@example.com"
              className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>
        </div>

        {/* Quick Rate Presets */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-stone-600">{t.billing.quickPresetsLabel}</span>
            <button
              type="button"
              onClick={addBlankItem}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              {t.billing.addCustomLine}
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATALOG_LINE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => addPresetItem(preset.id)}
                className="px-2.5 py-1.5 text-xs font-medium text-stone-700 bg-[#FAF8F4] border border-stone-200 rounded-lg hover:bg-teal-50 hover:border-teal-300 hover:text-teal-900 transition-colors whitespace-nowrap"
              >
                + {preset.description.split(' (')[0]} (₹{preset.unitPrice})
              </button>
            ))}
          </div>
        </div>

        {/* Line Items Table */}
        <div className="border border-stone-200 rounded-lg overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#FAF8F4] border-b border-stone-200 text-xs font-medium text-stone-500">
                <th className="py-2.5 px-4">{t.billing.colDescription}</th>
                <th className="py-2.5 px-3 w-36">{t.billing.colCategory}</th>
                <th className="py-2.5 px-3 w-24 text-right">{t.billing.colQty}</th>
                <th className="py-2.5 px-3 w-28 text-right">{t.billing.colRate}</th>
                <th className="py-2.5 px-3 w-28 text-right">{t.billing.colAmount}</th>
                <th className="py-2.5 px-3 w-12"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              {items.map((item, idx) => (
                <tr key={idx}>
                  <td className="py-2 px-4">
                    <input
                      type="text"
                      maxLength={140}
                      value={item.description}
                      onChange={(e) => updateItem(idx, { description: e.target.value })}
                      placeholder={t.billing.colDescription}
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-stone-200 rounded focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </td>
                  <td className="py-2 px-3">
                    <select
                      value={item.category}
                      onChange={(e) =>
                        updateItem(idx, { category: e.target.value as InvoiceItemCategory })
                      }
                      className="w-full px-2 py-1.5 text-xs bg-white border border-stone-200 rounded focus:outline-none focus:ring-2 focus:ring-teal-600"
                    >
                      <option value="printing">{t.billing.catPrinting}</option>
                      <option value="scanning">{t.billing.catScanning}</option>
                      <option value="money_transfer">{t.billing.catTransfer}</option>
                      <option value="govt_services">{t.billing.catGovt}</option>
                      <option value="binding">{t.billing.catBinding}</option>
                      <option value="other">{t.billing.catOther}</option>
                    </select>
                  </td>
                  <td className="py-2 px-3">
                    <input
                      type="number"
                      min={1}
                      max={10000}
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(idx, { quantity: Math.max(1, Number(e.target.value) || 1) })
                      }
                      className="w-full px-2 py-1.5 text-sm text-right font-mono tabular-nums bg-white border border-stone-200 rounded focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </td>
                  <td className="py-2 px-3">
                    <input
                      type="number"
                      min={0}
                      step="0.5"
                      value={item.unitPrice}
                      onChange={(e) =>
                        updateItem(idx, { unitPrice: Math.max(0, Number(e.target.value) || 0) })
                      }
                      className="w-full px-2 py-1.5 text-sm text-right font-mono tabular-nums bg-white border border-stone-200 rounded focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </td>
                  <td className="py-2 px-3 text-right font-mono font-semibold tabular-nums text-[#14181F]">
                    {formatINR(item.lineTotal)}
                  </td>
                  <td className="py-2 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => removeItem(idx)}
                      disabled={items.length <= 1}
                      aria-label="Remove item"
                      className="p-1.5 text-stone-400 hover:text-red-600 disabled:opacity-30 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tax, Discount, Payment & Totals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                {t.billing.gstLabel}
              </label>
              <select
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value={0}>{t.billing.gstZero}</option>
                <option value={5}>5% GST</option>
                <option value={12}>12% GST</option>
                <option value={18}>18% GST</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                {t.billing.discountLabel}
              </label>
              <input
                type="number"
                min={0}
                value={discount}
                onChange={(e) => setDiscount(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                {t.billing.paymentMethodLabel}
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="upi">UPI</option>
                <option value="cash">{t.book.payCash}</option>
                <option value="card">{t.book.payCard}</option>
                <option value="pay_at_pickup">{t.book.payAtPickup}</option>
              </select>
            </div>

            {isAdmin && (
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  {t.billing.paymentStatusLabel}
                </label>
                <select
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value as PaymentStatus)}
                  className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option value="paid">{t.statuses.paid}</option>
                  <option value="unpaid">{t.statuses.unpaid}</option>
                  <option value="partial">{t.statuses.partial}</option>
                </select>
              </div>
            )}

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                {t.billing.remarksLabel}
              </label>
              <input
                type="text"
                maxLength={300}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.billing.remarksPlaceholder}
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAF8F4] border border-stone-200 rounded-xl p-5 space-y-3">
            <div className="flex justify-between text-sm text-stone-600">
              <span>{t.billing.subtotal}</span>
              <span className="font-mono tabular-nums text-[#14181F]">
                {formatINR(totals.subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-sm text-stone-600">
              <span>{t.billing.discount}</span>
              <span className="font-mono tabular-nums text-emerald-700">
                -{formatINR(totals.safeDiscount)}
              </span>
            </div>
            <div className="flex justify-between text-sm text-stone-600">
              <span>{t.billing.gstPrefix} ({taxRate}%)</span>
              <span className="font-mono tabular-nums text-[#14181F]">
                {formatINR(totals.taxAmount)}
              </span>
            </div>
            <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline">
              <span className="text-sm font-bold text-[#14181F]">{t.billing.totalBillAmount}</span>
              <span className="text-2xl font-mono font-bold tabular-nums text-teal-800">
                {formatINR(totals.grandTotal)}
              </span>
            </div>

            {errorMsg && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-2.5">
                {errorMsg}
              </p>
            )}

            {lastCreatedNumber && (
              <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {t.billing.createdSuccessPrefix}{' '}
                  <span className="font-mono font-semibold">{lastCreatedNumber}</span>{' '}
                  {t.billing.createdSuccessSuffix}
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              <Receipt className="w-4 h-4" />
              {saving ? t.billing.generatingBtn : t.billing.saveGenerateBtn}
            </button>
          </div>
        </div>
      </form>

      {/* Saved Invoices Ledger */}
      <section className="bg-white border border-stone-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-bold text-[#14181F]">{t.billing.savedHeading}</h2>
            <p className="text-xs text-stone-500">{t.billing.savedSub}</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.billing.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF8F4] border border-stone-200 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-teal-600"
            />
          </div>
        </div>

        {filteredInvoices.length === 0 ? (
          <div className="p-10 text-center text-xs text-stone-500">
            {user ? t.billing.emptySignedIn : t.billing.emptySignedOut}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-[#FAF8F4] text-xs font-medium text-stone-500">
                  <th className="py-3 px-6">{t.billing.colInvoiceNo}</th>
                  <th className="py-3 px-4">{t.billing.colCustomer}</th>
                  <th className="py-3 px-4">{t.billing.colIssued}</th>
                  <th className="py-3 px-4">{t.billing.colPayment}</th>
                  <th className="py-3 px-4 text-right">{t.billing.colTotal}</th>
                  <th className="py-3 px-6 text-right">{t.billing.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-[#FAF8F4] transition-colors">
                    <td className="py-3 px-6 font-mono text-xs font-semibold tabular-nums text-teal-700 whitespace-nowrap">
                      {inv.invoiceNumber}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-[#14181F]">{inv.customerName}</div>
                      <div className="text-xs text-stone-500">
                        {inv.itemCount}
                        {inv.customerPhone ? ` · ${inv.customerPhone}` : ''}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-stone-500 whitespace-nowrap">
                      {formatTimestamp(inv.createdAt)}
                    </td>
                    <td className="py-3 px-4 text-xs capitalize">
                      <span
                        className={`font-medium ${
                          inv.status === 'void'
                            ? 'text-red-700'
                            : inv.paymentStatus === 'paid'
                              ? 'text-emerald-700'
                              : 'text-amber-700'
                        }`}
                      >
                        {inv.status === 'void'
                          ? t.statuses.void
                          : t.statuses[inv.paymentStatus] || inv.paymentStatus}
                      </span>{' '}
                      <span className="text-stone-400">&middot;</span>{' '}
                      <span className="text-stone-600">{inv.paymentMethod.replace(/_/g, ' ')}</span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-[#14181F] whitespace-nowrap">
                      {formatINR(inv.totalAmount)}
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="inline-flex items-center gap-3">
                        {isAdmin && inv.paymentStatus !== 'paid' && inv.status !== 'void' && (
                          <button
                            type="button"
                            onClick={() =>
                              void updateInvoiceStatusByAdmin(inv.id, {
                                paymentStatus: 'paid',
                                paymentMethod:
                                  inv.paymentMethod === 'pay_at_pickup' ? 'upi' : inv.paymentMethod,
                                status: 'paid',
                              })
                            }
                            className="text-xs font-medium text-emerald-700 hover:underline whitespace-nowrap"
                          >
                            {t.billing.markPaid}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenInvoice(inv)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap"
                        >
                          <Receipt className="w-3.5 h-3.5" />
                          {t.billing.viewPrint}
                        </button>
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
