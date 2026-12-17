import { useEffect, useState } from 'react';
import { CheckCircle2, Download, Printer, X, Ban } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { formatINR } from '../data/rateCard';
import {
  fetchInvoiceItems,
  formatTimestamp,
  updateInvoiceStatusByAdmin,
} from '../services/shopService';
import { Invoice, InvoiceItem } from '../types/shop';

interface InvoiceModalProps {
  invoice: Invoice | null;
  linkedTrackingCode?: string;
  onClose: () => void;
}

export function InvoiceModal({
  invoice,
  linkedTrackingCode,
  onClose,
}: InvoiceModalProps) {
  const { isAdmin } = useAuth();
  const { t } = useLanguage();
  const [items, setItems] = useState<InvoiceItem[]>([]);
  const [loadingItems, setLoadingItems] = useState(false);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!invoice) {
      setItems([]);
      return;
    }
    let cancelled = false;
    setLoadingItems(true);
    fetchInvoiceItems(invoice.id)
      .then((rows) => {
        if (!cancelled) setItems(rows);
      })
      .finally(() => {
        if (!cancelled) setLoadingItems(false);
      });
    return () => {
      cancelled = true;
    };
  }, [invoice]);

  if (!invoice) return null;

  const handleDownloadCsv = () => {
    const header = ['Invoice Number', 'Customer', 'Item Description', 'Category', 'Quantity', 'Unit Price (INR)', 'Line Total (INR)'];
    const rows = items.map((item) => [
      invoice.invoiceNumber,
      `"${invoice.customerName.replace(/"/g, '""')}"`,
      `"${item.description.replace(/"/g, '""')}"`,
      item.category,
      String(item.quantity),
      item.unitPrice.toFixed(2),
      item.lineTotal.toFixed(2),
    ]);
    rows.push(['', '', 'Subtotal', '', '', '', invoice.subtotal.toFixed(2)]);
    rows.push(['', '', 'Discount', '', '', '', invoice.discount.toFixed(2)]);
    rows.push(['', '', `Tax (${invoice.taxRate}%)`, '', '', '', invoice.taxAmount.toFixed(2)]);
    rows.push(['', '', 'Grand Total', '', '', '', invoice.totalAmount.toFixed(2)]);

    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${invoice.invoiceNumber}_Charvi_Cyber_Center.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleMarkPaid = async () => {
    setUpdating(true);
    try {
      await updateInvoiceStatusByAdmin(invoice.id, {
        paymentStatus: 'paid',
        paymentMethod: invoice.paymentMethod === 'pay_at_pickup' ? 'upi' : invoice.paymentMethod,
        status: 'paid',
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleVoidInvoice = async () => {
    setUpdating(true);
    try {
      await updateInvoiceStatusByAdmin(invoice.id, {
        paymentStatus: invoice.paymentStatus,
        paymentMethod: invoice.paymentMethod,
        status: 'void',
      });
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-[1px] flex items-center justify-center p-4 overflow-y-auto print:static print:bg-white print:p-0">
      <div className="bg-white border border-stone-200 rounded-xl max-w-3xl w-full overflow-hidden my-auto print-only-area">
        {/* Toolbar (Hidden on print) */}
        <div className="no-print px-6 py-4 bg-[#FAF8F4] border-b border-stone-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold text-[#14181F]">
              {invoice.invoiceNumber}
            </span>
            <span className="text-xs text-stone-500 capitalize">
              {invoice.status === 'void'
                ? t.statuses.void
                : t.statuses[invoice.paymentStatus] || invoice.paymentStatus}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isAdmin && invoice.status !== 'void' && invoice.paymentStatus !== 'paid' && (
              <button
                type="button"
                disabled={updating}
                onClick={() => void handleMarkPaid()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors whitespace-nowrap"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t.invoiceModal.markPaid}
              </button>
            )}
            {isAdmin && invoice.status !== 'void' && (
              <button
                type="button"
                disabled={updating}
                onClick={() => void handleVoidInvoice()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors whitespace-nowrap"
              >
                <Ban className="w-3.5 h-3.5" />
                {t.invoiceModal.voidBtn}
              </button>
            )}
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-[#FAF8F4] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              {t.invoiceModal.csvBtn}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              {t.invoiceModal.printPdfBtn}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close invoice preview"
              className="p-1.5 text-stone-500 hover:text-[#14181F] rounded-lg hover:bg-stone-200/70 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Document */}
        <div className="p-8 sm:p-10 space-y-8 text-[#14181F]">
          {/* Shop Header */}
          <div className="flex flex-wrap items-start justify-between gap-6 pb-6 border-b border-stone-200">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#14181F]">
                {t.brandName}
              </h2>
              <p className="text-xs text-stone-600">
                {t.nav.footerTagline}
              </p>
              <p className="text-xs text-stone-500">Email: charvicyber2026@gmail.com</p>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <p className="text-xs font-semibold text-stone-500 tracking-wide">
                {t.invoiceModal.taxInvoiceLabel}
              </p>
              <p className="text-lg font-mono font-bold tabular-nums text-[#14181F]">
                {invoice.invoiceNumber}
              </p>
              <p className="text-xs text-stone-500">
                {t.invoiceModal.issuedPrefix} {formatTimestamp(invoice.createdAt)}
              </p>
              {linkedTrackingCode && (
                <p className="text-xs font-mono text-teal-700">
                  {t.invoiceModal.orderRefPrefix} {linkedTrackingCode}
                </p>
              )}
            </div>
          </div>

          {/* Customer & Payment Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-1">
              <p className="text-xs font-medium text-stone-500">{t.invoiceModal.billedTo}</p>
              <p className="font-semibold text-[#14181F]">{invoice.customerName}</p>
              {invoice.customerPhone && (
                <p className="text-xs font-mono text-stone-600">
                  {t.dashboard.phonePrefix} {invoice.customerPhone}
                </p>
              )}
              {invoice.customerEmail && (
                <p className="text-xs text-stone-600">{invoice.customerEmail}</p>
              )}
            </div>

            <div className="sm:text-right space-y-1">
              <p className="text-xs font-medium text-stone-500">{t.invoiceModal.settlementDetails}</p>
              <p className="text-sm font-semibold capitalize text-[#14181F]">
                {t.invoiceModal.statusPrefix}{' '}
                {invoice.status === 'void'
                  ? t.statuses.void
                  : t.statuses[invoice.paymentStatus] || invoice.paymentStatus}
              </p>
              <p className="text-xs text-stone-600 capitalize">
                {t.invoiceModal.methodPrefix} {invoice.paymentMethod.replace(/_/g, ' ')}
              </p>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="border border-stone-200 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF8F4] border-b border-stone-200 text-xs font-medium text-stone-600">
                  <th className="py-2.5 px-4 w-12">#</th>
                  <th className="py-2.5 px-4">{t.invoiceModal.colDesc}</th>
                  <th className="py-2.5 px-4 text-right">{t.invoiceModal.colQty}</th>
                  <th className="py-2.5 px-4 text-right">{t.invoiceModal.colRate}</th>
                  <th className="py-2.5 px-4 text-right">{t.invoiceModal.colAmount}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {loadingItems ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-xs text-stone-500">
                      {t.invoiceModal.loadingItems}
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-xs text-stone-500">
                      {t.invoiceModal.noItems}
                    </td>
                  </tr>
                ) : (
                  items.map((item, idx) => (
                    <tr key={item.id}>
                      <td className="py-3 px-4 font-mono text-xs text-stone-500 tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-[#14181F]">{item.description}</div>
                        <div className="text-xs text-stone-500 capitalize">
                          {item.category.replace(/_/g, ' ')}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-stone-700">
                        {item.quantity}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-stone-700">
                        {formatINR(item.unitPrice)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-[#14181F]">
                        {formatINR(item.lineTotal)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Totals & Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-7 space-y-1.5">
              <p className="text-xs font-medium text-stone-500">{t.invoiceModal.notesTerms}</p>
              <p className="text-xs text-stone-600 leading-relaxed">
                {invoice.notes || t.invoiceModal.defaultTerms}
              </p>
            </div>

            <div className="sm:col-span-5 bg-[#FAF8F4] border border-stone-200 rounded-lg p-4 space-y-2 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>{t.invoiceModal.subtotal}</span>
                <span className="font-mono tabular-nums text-[#14181F]">
                  {formatINR(invoice.subtotal)}
                </span>
              </div>
              {invoice.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>{t.invoiceModal.discount}</span>
                  <span className="font-mono tabular-nums">-{formatINR(invoice.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>GST ({invoice.taxRate}%)</span>
                <span className="font-mono tabular-nums text-[#14181F]">
                  {formatINR(invoice.taxAmount)}
                </span>
              </div>
              <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline">
                <span className="font-bold text-[#14181F]">{t.invoiceModal.grandTotal}</span>
                <span className="text-lg font-mono font-bold tabular-nums text-teal-800">
                  {formatINR(invoice.totalAmount)}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500">
            <span>{t.invoiceModal.footerNote}</span>
            <span>{t.invoiceModal.signatory}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
