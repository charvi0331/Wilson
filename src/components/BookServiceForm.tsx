import React, { useEffect, useState } from 'react';
import {
  Banknote,
  CheckCircle2,
  FileUp,
  Landmark,
  Printer,
  Receipt,
  ScanLine,
  ArrowRight,
  LogIn,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  calculateGovtServiceCost,
  calculatePrintCost,
  calculateScanCost,
  calculateTransferFee,
  FINISHING_OPTIONS,
  formatINR,
  GOVT_SERVICE_OPTIONS,
  PRINT_OPTIONS,
  SCAN_OPTIONS,
  TRANSFER_OPTIONS,
} from '../data/rateCard';
import { createServiceOrder } from '../services/shopService';
import {
  ActiveWorkspaceView,
  GovtServiceGroup,
  InvoiceItemInput,
  PaymentMethod,
  ServiceType,
} from '../types/shop';

interface BookServiceFormProps {
  initialService?: ServiceType;
  initialGovtGroup?: GovtServiceGroup;
  initialGovtOptionId?: string;
  onNavigate: (view: ActiveWorkspaceView) => void;
  onOpenInvoiceById: (invoiceId: string) => void;
}

export function BookServiceForm({
  initialService = 'printing',
  initialGovtGroup = 'pan_card',
  initialGovtOptionId,
  onNavigate,
  onOpenInvoiceById,
}: BookServiceFormProps) {
  const { user, profile, isAdmin, signInWithGoogle, signingIn } = useAuth();
  const { language, t } = useLanguage();

  const [serviceType, setServiceType] = useState<ServiceType>(initialService);

  useEffect(() => {
    setServiceType(initialService);
  }, [initialService]);

  // Customer contact fields
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pay_at_pickup');
  const [notes, setNotes] = useState('');
  const [autoGenerateBill, setAutoGenerateBill] = useState(true);

  useEffect(() => {
    if (profile?.displayName && !customerName) {
      setCustomerName(profile.displayName);
    } else if (user?.displayName && !customerName) {
      setCustomerName(user.displayName);
    }
    if (profile?.phone && !customerPhone) {
      setCustomerPhone(profile.phone);
    }
  }, [profile, user, customerName, customerPhone]);

  // Printing state
  const [printOptionId, setPrintOptionId] = useState(PRINT_OPTIONS[0].id);
  const [printPages, setPrintPages] = useState(10);
  const [printCopies, setPrintCopies] = useState(1);
  const [duplex, setDuplex] = useState(false);
  const [finishingId, setFinishingId] = useState(FINISHING_OPTIONS[0].id);
  const [selectedFileLabel, setSelectedFileLabel] = useState('');

  // Scanning state
  const [scanOptionId, setScanOptionId] = useState(SCAN_OPTIONS[0].id);
  const [scanPages, setScanPages] = useState(5);
  const [mergePdf, setMergePdf] = useState(true);
  const [scanDelivery, setScanDelivery] = useState('Email PDF');

  // Money transfer state
  const [transferOptionId, setTransferOptionId] = useState(TRANSFER_OPTIONS[0].id);
  const [beneficiaryName, setBeneficiaryName] = useState('');
  const [maskedAccountRef, setMaskedAccountRef] = useState('');
  const [transferAmount, setTransferAmount] = useState(1000);

  // Govt services state (PAN, Income/Caste, All Govt)
  const [govtGroup, setGovtGroup] = useState<GovtServiceGroup>(initialGovtGroup);
  const [govtOptionId, setGovtOptionId] = useState(() => {
    if (initialGovtOptionId) {
      const found = GOVT_SERVICE_OPTIONS.find((g) => g.id === initialGovtOptionId);
      if (found) return found.id;
    }
    return GOVT_SERVICE_OPTIONS.find((g) => g.group === initialGovtGroup)?.id ?? GOVT_SERVICE_OPTIONS[0].id;
  });
  const [applicantName, setApplicantName] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [customGovtPortalName, setCustomGovtPortalName] = useState('');
  const [govtPriorityDesk, setGovtPriorityDesk] = useState(false);
  const [govtLaminatedSlip, setGovtLaminatedSlip] = useState(false);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialGovtOptionId) {
      const match = GOVT_SERVICE_OPTIONS.find((g) => g.id === initialGovtOptionId);
      if (match) {
        setGovtGroup(match.group);
        setGovtOptionId(match.id);
        return;
      }
    }
    setGovtGroup(initialGovtGroup);
    const firstInGroup = GOVT_SERVICE_OPTIONS.find((g) => g.group === initialGovtGroup);
    if (firstInGroup) setGovtOptionId(firstInGroup.id);
  }, [initialGovtGroup, initialGovtOptionId]);

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdResult, setCreatedResult] = useState<{
    orderId: string;
    trackingCode: string;
    invoiceId: string;
    invoiceNumber: string;
  } | null>(null);

  const selectedPrint = PRINT_OPTIONS.find((o) => o.id === printOptionId) ?? PRINT_OPTIONS[0];
  const selectedFinishing = FINISHING_OPTIONS.find((f) => f.id === finishingId) ?? FINISHING_OPTIONS[0];
  const selectedScan = SCAN_OPTIONS.find((o) => o.id === scanOptionId) ?? SCAN_OPTIONS[0];
  const selectedTransfer = TRANSFER_OPTIONS.find((t) => t.id === transferOptionId) ?? TRANSFER_OPTIONS[0];
  const filteredGovtOptions = GOVT_SERVICE_OPTIONS.filter((g) => g.group === govtGroup);
  const selectedGovt =
    GOVT_SERVICE_OPTIONS.find((g) => g.id === govtOptionId) ??
    filteredGovtOptions[0] ??
    GOVT_SERVICE_OPTIONS[0];

  const printCalc = calculatePrintCost({
    optionId: printOptionId,
    pages: printPages,
    copies: printCopies,
    duplex,
    finishingId,
  });

  const scanCalc = calculateScanCost({
    optionId: scanOptionId,
    pages: scanPages,
    mergePdf,
  });

  const safeTransferPrincipal = Math.max(0, Math.min(200000, Number(transferAmount) || 0));
  const transferFee = calculateTransferFee(safeTransferPrincipal, selectedTransfer.channel);
  const transferTotal = Math.round((safeTransferPrincipal + transferFee) * 100) / 100;

  const govtCalc = calculateGovtServiceCost({
    optionId: selectedGovt.id,
    priorityDesk: govtPriorityDesk,
    includeLaminatedSlip: govtLaminatedSlip,
  });

  const computedTotal =
    serviceType === 'printing'
      ? printCalc.total
      : serviceType === 'scanning'
        ? scanCalc.total
        : serviceType === 'govt_services'
          ? govtCalc.total
          : transferTotal;

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKB = Math.max(1, Math.round(file.size / 1024));
    setSelectedFileLabel(`${file.name} (${sizeKB} KB)`);
  };

  const buildOrderPayload = () => {
    if (serviceType === 'printing') {
      const totalPages = Math.max(1, Math.floor(printPages)) * Math.max(1, Math.floor(printCopies));
      const lineItems: InvoiceItemInput[] = [
        {
          description: `${selectedPrint.label} (${printPages} pg x ${printCopies} copy, ${duplex ? 'Double-sided' : 'Single-sided'})`,
          category: 'printing',
          quantity: totalPages,
          unitPrice: Math.round((printCalc.unitCost / totalPages) * 100) / 100,
          lineTotal: printCalc.unitCost,
        },
      ];
      if (printCalc.finishingCost > 0) {
        lineItems.push({
          description: selectedFinishing.label,
          category: 'binding',
          quantity: Math.max(1, Math.floor(printCopies)),
          unitPrice: selectedFinishing.pricePerCopy,
          lineTotal: printCalc.finishingCost,
        });
      }
      return {
        title: `${selectedPrint.paperSize} ${selectedPrint.colorMode === 'bw' ? 'B&W' : 'Color'} Print (${printPages}p x ${printCopies})`,
        detailsSummary: [
          selectedPrint.label,
          `${printPages} pages`,
          `${printCopies} copies`,
          duplex ? 'Double-sided' : 'Single-sided',
          selectedFinishing.id !== 'none' ? selectedFinishing.label : 'Loose sheets',
          selectedFileLabel ? `File: ${selectedFileLabel}` : null,
        ]
          .filter(Boolean)
          .join(' · '),
        quantity: totalPages,
        amount: printCalc.total,
        feeAmount: 0,
        lineItems,
      };
    }

    if (serviceType === 'scanning') {
      const pages = Math.max(1, Math.floor(scanPages));
      const lineItems: InvoiceItemInput[] = [
        {
          description: `${selectedScan.label} (${selectedScan.resolution})`,
          category: 'scanning',
          quantity: pages,
          unitPrice: selectedScan.pricePerPage,
          lineTotal: scanCalc.baseCost,
        },
      ];
      if (scanCalc.total > scanCalc.baseCost) {
        lineItems.push({
          description: 'Multi-page PDF Merge & Indexing',
          category: 'scanning',
          quantity: 1,
          unitPrice: scanCalc.total - scanCalc.baseCost,
          lineTotal: scanCalc.total - scanCalc.baseCost,
        });
      }
      return {
        title: `${selectedScan.label} (${pages} pages)`,
        detailsSummary: `${selectedScan.resolution} · ${pages} pages · ${mergePdf ? 'Merged single PDF' : 'Separate files'} · Delivery: ${scanDelivery}`,
        quantity: pages,
        amount: scanCalc.total,
        feeAmount: 0,
        lineItems,
      };
    }

    if (serviceType === 'govt_services') {
      const applicant = applicantName.trim() || customerName.trim() || 'Applicant';
      const serviceTitle =
        selectedGovt.id === 'govt_other' && customGovtPortalName.trim()
          ? customGovtPortalName.trim()
          : selectedGovt.label;
      const readyDocsList = selectedGovt.requiredDocs.filter((d) => checkedDocs[d]);
      const lineItems: InvoiceItemInput[] = [
        {
          description: `${serviceTitle} — ${applicant}`,
          category: 'govt_services',
          quantity: 1,
          unitPrice: govtCalc.baseFee,
          lineTotal: govtCalc.baseFee,
        },
      ];
      if (govtCalc.priorityFee > 0) {
        lineItems.push({
          description: 'Priority / Tatkal Desk Handling',
          category: 'govt_services',
          quantity: 1,
          unitPrice: govtCalc.priorityFee,
          lineTotal: govtCalc.priorityFee,
        });
      }
      if (govtCalc.slipFee > 0) {
        lineItems.push({
          description: 'Printed & Laminated Acknowledgement Copy',
          category: 'binding',
          quantity: 1,
          unitPrice: govtCalc.slipFee,
          lineTotal: govtCalc.slipFee,
        });
      }
      return {
        title: `${serviceTitle} (${applicant})`,
        detailsSummary: [
          `Applicant: ${applicant}`,
          guardianName.trim() ? `Father/Guardian: ${guardianName.trim()}` : null,
          `ETA: ${selectedGovt.processingEta}`,
          readyDocsList.length > 0
            ? `Docs ready: ${readyDocsList.join(', ')}`
            : 'Documents to be verified at desk',
          govtPriorityDesk ? 'Priority Desk' : 'Standard Queue',
        ]
          .filter(Boolean)
          .join(' · '),
        quantity: 1,
        amount: govtCalc.total,
        feeAmount: govtCalc.total,
        lineItems,
      };
    }

    // Money transfer
    const payee = beneficiaryName.trim() || 'Beneficiary';
    const refText = maskedAccountRef.trim() || 'Counter Verified';
    const lineItems: InvoiceItemInput[] = [
      {
        description: `${selectedTransfer.label} to ${payee} (${refText})`,
        category: 'money_transfer',
        quantity: 1,
        unitPrice: safeTransferPrincipal,
        lineTotal: safeTransferPrincipal,
      },
      {
        description: `Remittance Service Charge (${selectedTransfer.channel})`,
        category: 'money_transfer',
        quantity: 1,
        unitPrice: transferFee,
        lineTotal: transferFee,
      },
    ];
    return {
      title: `${selectedTransfer.channel} Transfer to ${payee}`,
      detailsSummary: `${selectedTransfer.label} · Payee: ${payee} · Ref: ${refText} · Principal: ${formatINR(safeTransferPrincipal)} + Fee: ${formatINR(transferFee)}`,
      quantity: 1,
      amount: transferTotal,
      feeAmount: transferFee,
      lineItems,
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!user) {
      setErrorMsg('Please sign in with Google first to submit and track your service order.');
      return;
    }

    if (!customerName.trim()) {
      setErrorMsg('Please enter the customer name.');
      return;
    }

    if (serviceType === 'money_transfer' && (!beneficiaryName.trim() || safeTransferPrincipal <= 0)) {
      setErrorMsg('Please enter a beneficiary name and a transfer amount greater than ₹0.');
      return;
    }

    if (serviceType === 'govt_services' && !applicantName.trim() && !customerName.trim()) {
      setErrorMsg('Please enter the applicant full name.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = buildOrderPayload();
      const result = await createServiceOrder({
        customerId: user.uid,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: user.email || '',
        serviceType,
        title: payload.title,
        detailsSummary: payload.detailsSummary,
        quantity: payload.quantity,
        amount: payload.amount,
        feeAmount: payload.feeAmount,
        paymentMethod,
        notes: notes.trim(),
        createdBy: user.uid,
        isAdminAction: isAdmin,
        lineItems: payload.lineItems,
        generateInvoice: autoGenerateBill,
      });

      setCreatedResult(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to submit order.';
      setErrorMsg(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (createdResult) {
    return (
      <div className="max-w-2xl mx-auto bg-white border border-stone-200 rounded-xl p-8 space-y-6">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-[#14181F]">{t.book.submittedTitle}</h2>
            <p className="text-sm text-stone-600">
              {t.book.submittedDesc}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-stone-100">
          <div className="p-4 bg-[#FAF8F4] rounded-lg border border-stone-200 space-y-1">
            <p className="text-xs text-stone-500">{t.book.trackingCodeLabel}</p>
            <p className="text-lg font-mono font-semibold tabular-nums text-[#14181F]">
              {createdResult.trackingCode}
            </p>
          </div>
          <div className="p-4 bg-[#FAF8F4] rounded-lg border border-stone-200 space-y-1">
            <p className="text-xs text-stone-500">{t.book.generatedBillLabel}</p>
            <p className="text-lg font-mono font-semibold tabular-nums text-[#14181F]">
              {createdResult.invoiceNumber || t.book.notRequested}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {createdResult.invoiceId && (
            <button
              type="button"
              onClick={() => onOpenInvoiceById(createdResult.invoiceId)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Receipt className="w-4 h-4" />
              {t.book.viewPrintInvoice}
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('track_order')}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-[#FAF8F4] transition-colors whitespace-nowrap shrink-0"
          >
            {t.book.trackLiveStatus}
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setCreatedResult(null);
              setNotes('');
              setSelectedFileLabel('');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-stone-600 hover:text-[#14181F] transition-colors whitespace-nowrap shrink-0"
          >
            {t.book.placeAnotherOrder}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14181F] tracking-tight">{t.book.title}</h1>
          <p className="text-sm text-stone-500">
            {t.book.subtitle}
          </p>
        </div>

        {/* Segmented Service Selector */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 border border-stone-300/70 rounded-lg">
          <button
            type="button"
            onClick={() => setServiceType('printing')}
            className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              serviceType === 'printing'
                ? 'bg-white text-teal-900 shadow-sm'
                : 'text-stone-700 hover:text-[#14181F]'
            }`}
          >
            <Printer className="w-3.5 h-3.5" />
            {t.book.tabPrinting}
          </button>
          <button
            type="button"
            onClick={() => setServiceType('scanning')}
            className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              serviceType === 'scanning'
                ? 'bg-white text-teal-900 shadow-sm'
                : 'text-stone-700 hover:text-[#14181F]'
            }`}
          >
            <ScanLine className="w-3.5 h-3.5" />
            {t.book.tabScanning}
          </button>
          <button
            type="button"
            onClick={() => setServiceType('money_transfer')}
            className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              serviceType === 'money_transfer'
                ? 'bg-white text-teal-900 shadow-sm'
                : 'text-stone-700 hover:text-[#14181F]'
            }`}
          >
            <Banknote className="w-3.5 h-3.5" />
            {t.book.tabTransfer}
          </button>
          <button
            type="button"
            onClick={() => setServiceType('govt_services')}
            className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              serviceType === 'govt_services'
                ? 'bg-white text-teal-900 shadow-sm'
                : 'text-stone-700 hover:text-[#14181F]'
            }`}
          >
            <Landmark className="w-3.5 h-3.5" />
            {t.book.tabGovt}
          </button>
        </div>
      </div>

      {!user && (
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm text-teal-950">
            <span className="font-semibold">{t.book.signInBannerBold}</span>{' '}
            {t.book.signInBannerText}
          </div>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            disabled={signingIn}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            <LogIn className="w-3.5 h-3.5" />
            {signingIn ? t.nav.signingIn : t.nav.signInGoogle}
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Service Configuration Form */}
        <div className="lg:col-span-8 bg-white border border-stone-200 rounded-xl p-6 space-y-6">
          {serviceType === 'printing' && (
            <div className="space-y-5">
              <h2 className="text-base font-semibold text-[#14181F] pb-3 border-b border-stone-100">
                {t.book.printSpecHeading}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.paperPreset}
                  </label>
                  <select
                    value={printOptionId}
                    onChange={(e) => setPrintOptionId(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  >
                    {PRINT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label} — ₹{opt.pricePerPage}/pg
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.numPages}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5000}
                    value={printPages}
                    onChange={(e) => setPrintPages(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.numCopies}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={printCopies}
                    onChange={(e) => setPrintCopies(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.printSides}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDuplex(false)}
                      className={`px-3 py-2 text-xs font-medium border rounded-lg transition-colors whitespace-nowrap ${
                        !duplex
                          ? 'bg-teal-50 border-teal-600 text-teal-900'
                          : 'bg-white border-stone-300 text-stone-700 hover:bg-[#FAF8F4]'
                      }`}
                    >
                      {t.book.singleSided}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDuplex(true)}
                      className={`px-3 py-2 text-xs font-medium border rounded-lg transition-colors whitespace-nowrap ${
                        duplex
                          ? 'bg-teal-50 border-teal-600 text-teal-900'
                          : 'bg-white border-stone-300 text-stone-700 hover:bg-[#FAF8F4]'
                      }`}
                    >
                      {t.book.doubleSided}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.bindingLamination}
                  </label>
                  <select
                    value={finishingId}
                    onChange={(e) => setFinishingId(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  >
                    {FINISHING_OPTIONS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label} {f.pricePerCopy > 0 ? `(+₹${f.pricePerCopy})` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.attachDoc}
                  </label>
                  <label className="flex items-center justify-between gap-3 px-4 py-3 border border-dashed border-stone-300 rounded-lg bg-[#FAF8F4] hover:bg-stone-100 cursor-pointer transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <FileUp className="w-4 h-4 text-stone-500 shrink-0" />
                      <span className="text-xs text-stone-700 truncate">
                        {selectedFileLabel || t.book.attachDocPlaceholder}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-teal-700 whitespace-nowrap shrink-0">
                      {t.book.browseFile}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                      onChange={handleFilePick}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {serviceType === 'scanning' && (
            <div className="space-y-5">
              <h2 className="text-base font-semibold text-[#14181F] pb-3 border-b border-stone-100">
                {t.book.scanSpecHeading}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.scanMode}
                  </label>
                  <select
                    value={scanOptionId}
                    onChange={(e) => setScanOptionId(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  >
                    {SCAN_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label} ({opt.resolution}) — ₹{opt.pricePerPage}/pg
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.docPageCount}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={2000}
                    value={scanPages}
                    onChange={(e) => setScanPages(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.deliveryChannel}
                  </label>
                  <select
                    value={scanDelivery}
                    onChange={(e) => setScanDelivery(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  >
                    <option value="Email PDF">Email PDF</option>
                    <option value="WhatsApp Document">WhatsApp Document</option>
                    <option value="USB / Pendrive at Counter">USB / Pendrive at Counter</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2.5 text-sm text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={mergePdf}
                      onChange={(e) => setMergePdf(e.target.checked)}
                      className="rounded border-stone-300 text-teal-700 focus:ring-teal-600"
                    />
                    {t.book.mergePdfLabel}
                  </label>
                </div>
              </div>
            </div>
          )}

          {serviceType === 'money_transfer' && (
            <div className="space-y-5">
              <h2 className="text-base font-semibold text-[#14181F] pb-3 border-b border-stone-100">
                {t.book.transferSpecHeading}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.transferChannel}
                  </label>
                  <select
                    value={transferOptionId}
                    onChange={(e) => setTransferOptionId(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  >
                    {TRANSFER_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label} — {opt.description}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.beneficiaryName}
                  </label>
                  <input
                    type="text"
                    maxLength={80}
                    placeholder={t.book.beneficiaryPlaceholder}
                    value={beneficiaryName}
                    onChange={(e) => setBeneficiaryName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.maskedRef}
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    placeholder={t.book.maskedRefPlaceholder}
                    value={maskedAccountRef}
                    onChange={(e) => setMaskedAccountRef(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                  <p className="text-xs text-stone-500 mt-1">
                    {t.book.maskedRefHint}
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.transferAmount}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={200000}
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>
              </div>
            </div>
          )}

          {serviceType === 'govt_services' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
                <h2 className="text-base font-semibold text-[#14181F]">
                  {t.book.govtSpecHeading}
                </h2>
                <span className="text-xs text-stone-500">
                  {t.book.etaPrefix} {selectedGovt.processingEta}
                </span>
              </div>

              {/* Sub-Category Tabs: PAN Card, Income & Caste, All Govt */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'pan_card', label: t.book.govtGroupPan },
                    { id: 'income_caste', label: t.book.govtGroupIncomeCaste },
                    { id: 'all_govt', label: t.book.govtGroupAll },
                  ] as const
                ).map((grp) => (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => {
                      setGovtGroup(grp.id);
                      const first = GOVT_SERVICE_OPTIONS.find((g) => g.group === grp.id);
                      if (first) setGovtOptionId(first.id);
                    }}
                    className={`px-3 py-2.5 text-xs font-medium border rounded-lg transition-colors whitespace-nowrap ${
                      govtGroup === grp.id
                        ? 'bg-teal-50 border-teal-600 text-teal-900'
                        : 'bg-white border-stone-300 text-stone-700 hover:bg-[#FAF8F4]'
                    }`}
                  >
                    {grp.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.selectAppType}
                  </label>
                  <select
                    value={selectedGovt.id}
                    onChange={(e) => setGovtOptionId(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  >
                    {filteredGovtOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {language === 'kn' ? opt.labelKn : opt.label} — ₹{opt.serviceFee}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedGovt.id === 'govt_other' && (
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      {t.book.customPortalLabel}
                    </label>
                    <input
                      type="text"
                      maxLength={90}
                      value={customGovtPortalName}
                      onChange={(e) => setCustomGovtPortalName(e.target.value)}
                      placeholder={t.book.customPortalPlaceholder}
                      className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.applicantName}
                  </label>
                  <input
                    type="text"
                    maxLength={80}
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder={customerName || t.book.customerNamePlaceholder}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.book.guardianName}
                  </label>
                  <input
                    type="text"
                    maxLength={80}
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    placeholder={t.book.guardianPlaceholder}
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div className="sm:col-span-2 p-4 bg-[#FAF8F4] border border-stone-200 rounded-lg space-y-2.5">
                  <p className="text-xs font-semibold text-stone-700">
                    {t.book.docsChecklistTitle}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedGovt.requiredDocs.map((docName) => (
                      <label
                        key={docName}
                        className="flex items-center gap-2 text-xs text-stone-700 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(checkedDocs[docName])}
                          onChange={(e) =>
                            setCheckedDocs((prev) => ({
                              ...prev,
                              [docName]: e.target.checked,
                            }))
                          }
                          className="rounded border-stone-300 text-teal-700 focus:ring-teal-600"
                        />
                        {docName}
                      </label>
                    ))}
                  </div>
                  <p className="text-xs text-stone-500">
                    {t.book.docsPrivacyNote}
                  </p>
                </div>

                <div className="sm:col-span-2 space-y-2">
                  <label className="flex items-center gap-2.5 text-sm text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={govtPriorityDesk}
                      onChange={(e) => setGovtPriorityDesk(e.target.checked)}
                      className="rounded border-stone-300 text-teal-700 focus:ring-teal-600"
                    />
                    {t.book.priorityDeskLabel}
                  </label>
                  <label className="flex items-center gap-2.5 text-sm text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={govtLaminatedSlip}
                      onChange={(e) => setGovtLaminatedSlip(e.target.checked)}
                      className="rounded border-stone-300 text-teal-700 focus:ring-teal-600"
                    />
                    {t.book.laminatedCopyLabel}
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Customer Contact & Instructions */}
          <div className="pt-4 border-t border-stone-200 space-y-4">
            <h3 className="text-sm font-semibold text-[#14181F]">{t.book.customerPrefsHeading}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  {t.book.customerName}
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
                  {t.book.phoneNumber}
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
                  {t.book.paymentMethod}
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                  className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option value="pay_at_pickup">{t.book.payAtPickup}</option>
                  <option value="upi">{t.book.payUpi}</option>
                  <option value="cash">{t.book.payCash}</option>
                  <option value="card">{t.book.payCard}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                {t.book.specialNotes}
              </label>
              <textarea
                rows={2}
                maxLength={300}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.book.specialNotesPlaceholder}
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 resize-none"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm text-stone-700 cursor-pointer">
              <input
                type="checkbox"
                checked={autoGenerateBill}
                onChange={(e) => setAutoGenerateBill(e.target.checked)}
                className="rounded border-stone-300 text-teal-700 focus:ring-teal-600"
              />
              {t.book.autoGenerateBill}
            </label>
          </div>
        </div>

        {/* Right: Live Summary & Checkout Panel */}
        <aside className="lg:col-span-4 bg-white border border-stone-200 rounded-xl p-6 space-y-5 lg:sticky lg:top-6">
          <div className="pb-3 border-b border-stone-100">
            <h2 className="text-base font-semibold text-[#14181F]">{t.book.estimateTitle}</h2>
            <p className="text-xs text-stone-500">{t.book.estimateSub}</p>
          </div>

          <div className="space-y-3 text-sm">
            {serviceType === 'printing' && (
              <>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-600">
                    {selectedPrint.paperSize} ({printPages}p &times; {printCopies})
                  </span>
                  <span className="font-mono tabular-nums text-[#14181F]">
                    {formatINR(printCalc.unitCost)}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-600">{selectedFinishing.label}</span>
                  <span className="font-mono tabular-nums text-[#14181F]">
                    {formatINR(printCalc.finishingCost)}
                  </span>
                </div>
              </>
            )}

            {serviceType === 'scanning' && (
              <>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-600">
                    {selectedScan.label} ({scanPages}p)
                  </span>
                  <span className="font-mono tabular-nums text-[#14181F]">
                    {formatINR(scanCalc.baseCost)}
                  </span>
                </div>
                {scanCalc.total > scanCalc.baseCost && (
                  <div className="flex justify-between gap-4">
                    <span className="text-stone-600">{t.book.pdfMergeLabel}</span>
                    <span className="font-mono tabular-nums text-[#14181F]">
                      {formatINR(scanCalc.total - scanCalc.baseCost)}
                    </span>
                  </div>
                )}
              </>
            )}

            {serviceType === 'money_transfer' && (
              <>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-600">{t.book.transferPrincipal}</span>
                  <span className="font-mono tabular-nums text-[#14181F]">
                    {formatINR(safeTransferPrincipal)}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-600">
                    {t.book.serviceFee} ({selectedTransfer.channel})
                  </span>
                  <span className="font-mono tabular-nums text-[#14181F]">
                    {formatINR(transferFee)}
                  </span>
                </div>
              </>
            )}

            {serviceType === 'govt_services' && (
              <>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-600">
                    {language === 'kn' ? selectedGovt.labelKn : selectedGovt.label}
                  </span>
                  <span className="font-mono tabular-nums text-[#14181F]">
                    {formatINR(govtCalc.baseFee)}
                  </span>
                </div>
                {govtCalc.priorityFee > 0 && (
                  <div className="flex justify-between gap-4">
                    <span className="text-stone-600">{t.book.priorityFeeLabel}</span>
                    <span className="font-mono tabular-nums text-[#14181F]">
                      {formatINR(govtCalc.priorityFee)}
                    </span>
                  </div>
                )}
                {govtCalc.slipFee > 0 && (
                  <div className="flex justify-between gap-4">
                    <span className="text-stone-600">{t.book.laminatedFeeLabel}</span>
                    <span className="font-mono tabular-nums text-[#14181F]">
                      {formatINR(govtCalc.slipFee)}
                    </span>
                  </div>
                )}
              </>
            )}

            <div className="pt-3 border-t border-stone-200 flex items-baseline justify-between gap-4">
              <span className="font-semibold text-[#14181F]">{t.book.estimatedTotal}</span>
              <span className="text-2xl font-mono font-bold tabular-nums text-teal-800">
                {formatINR(computedTotal)}
              </span>
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors disabled:opacity-60 whitespace-nowrap"
          >
            {submitting
              ? t.book.submittingBtn
              : autoGenerateBill
                ? t.book.submitWithBillBtn
                : t.book.submitOrderBtn}
          </button>

          <p className="text-xs text-stone-500 leading-relaxed">
            {t.book.trackingHint}
          </p>
        </aside>
      </form>
    </div>
  );
}
