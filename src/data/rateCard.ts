import { GovtServiceGroup, InvoiceItemCategory } from '../types/shop';

export interface PrintOption {
  id: string;
  label: string;
  paperSize: 'A4' | 'A3' | 'Legal' | '4x6 Photo';
  colorMode: 'bw' | 'color';
  pricePerPage: number;
}

export interface ScanOption {
  id: string;
  label: string;
  resolution: string;
  pricePerPage: number;
}

export interface FinishingOption {
  id: string;
  label: string;
  pricePerCopy: number;
}

export interface TransferServiceOption {
  id: string;
  label: string;
  channel: 'IMPS' | 'NEFT' | 'UPI' | 'Utility';
  description: string;
}

export interface CatalogLinePreset {
  id: string;
  description: string;
  category: InvoiceItemCategory;
  unitPrice: number;
}

export const PRINT_OPTIONS: PrintOption[] = [
  { id: 'bw_a4', label: 'Black & White Laser (A4 80gsm)', paperSize: 'A4', colorMode: 'bw', pricePerPage: 2 },
  { id: 'bw_legal', label: 'Black & White Legal Document', paperSize: 'Legal', colorMode: 'bw', pricePerPage: 3 },
  { id: 'color_a4', label: 'Full Color Laser (A4 100gsm)', paperSize: 'A4', colorMode: 'color', pricePerPage: 10 },
  { id: 'color_a3', label: 'Color Poster / CAD Sheet (A3)', paperSize: 'A3', colorMode: 'color', pricePerPage: 25 },
  { id: 'photo_glossy', label: 'Glossy Photo Print (4x6 inch)', paperSize: '4x6 Photo', colorMode: 'color', pricePerPage: 20 },
];

export const FINISHING_OPTIONS: FinishingOption[] = [
  { id: 'none', label: 'Standard Loose / Stapled', pricePerCopy: 0 },
  { id: 'spiral', label: 'Spiral Binding + Clear Cover', pricePerCopy: 35 },
  { id: 'lamination', label: 'Thermal Lamination (A4)', pricePerCopy: 20 },
  { id: 'hardbind', label: 'Hardcover Project Binding', pricePerCopy: 120 },
];

export const SCAN_OPTIONS: ScanOption[] = [
  { id: 'std_pdf', label: 'Standard PDF Scan', resolution: '300 DPI', pricePerPage: 5 },
  { id: 'hq_pdf', label: 'High-Resolution Archival Scan', resolution: '600 DPI', pricePerPage: 10 },
  { id: 'ocr_pdf', label: 'Searchable OCR Text PDF', resolution: '400 DPI + OCR', pricePerPage: 12 },
  { id: 'id_scan', label: 'ID Card / Passport Dual-Side Scan', resolution: '600 DPI', pricePerPage: 15 },
];

export const TRANSFER_OPTIONS: TransferServiceOption[] = [
  { id: 'imps', label: 'Instant IMPS Bank Transfer', channel: 'IMPS', description: '24x7 instant credit to any Indian bank account' },
  { id: 'neft', label: 'NEFT Bank Settlement', channel: 'NEFT', description: 'Standard bank clearing with confirmation receipt' },
  { id: 'upi_payout', label: 'UPI Cash-to-Account Payout', channel: 'UPI', description: 'Direct transfer to verified UPI handle' },
  { id: 'utility', label: 'Electricity / Broadband / Mobile Bill', channel: 'Utility', description: 'BBPS instant bill payment & stamped slip' },
];

export interface GovtServiceOption {
  id: string;
  group: GovtServiceGroup;
  label: string;
  labelKn: string;
  processingEta: string;
  requiredDocs: string[];
  serviceFee: number;
}

export const GOVT_SERVICE_OPTIONS: GovtServiceOption[] = [
  // PAN Card Services
  {
    id: 'pan_new',
    group: 'pan_card',
    label: 'PAN Card Apply (New / Form 49A)',
    labelKn: 'ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಅರ್ಜಿ (ಹೊಸದು / Form 49A)',
    processingEta: '7–14 days (e-PAN in 72 hrs)',
    requiredDocs: ['Aadhaar Card Copy', '2 Passport Photos', 'Signature on Form'],
    serviceFee: 350,
  },
  {
    id: 'pan_correction',
    group: 'pan_card',
    label: 'PAN Card Correction / Name & DOB Update',
    labelKn: 'ಪ್ಯಾನ್ ಕಾರ್ಡ್ ತಿದ್ದುಪಡಿ (ಹೆಸರು / ಜನ್ಮ ದಿನಾಂಕ)',
    processingEta: '10–15 days',
    requiredDocs: ['Existing PAN Copy', 'Aadhaar Card Copy', '2 Passport Photos'],
    serviceFee: 350,
  },
  {
    id: 'pan_reprint',
    group: 'pan_card',
    label: 'Lost / Damaged PAN Card Reprint',
    labelKn: 'ಕಳೆದುಹೋದ ಪ್ಯಾನ್ ಕಾರ್ಡ್ ರೀಪ್ರಿಂಟ್',
    processingEta: '7–12 days',
    requiredDocs: ['PAN Number / Old Copy', 'Aadhaar Card Copy'],
    serviceFee: 250,
  },
  // Caste, Income & Residence Certificates
  {
    id: 'cert_caste_income',
    group: 'income_caste',
    label: 'Caste & Income Certificate',
    labelKn: 'ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
    processingEta: '7–14 working days',
    requiredDocs: ['Aadhaar Card', 'Ration Card', 'Father / Relative Caste Proof', 'Passport Photo'],
    serviceFee: 900,
  },
  {
    id: 'cert_income',
    group: 'income_caste',
    label: 'Income Certificate Application',
    labelKn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿ',
    processingEta: '5–10 working days',
    requiredDocs: ['Aadhaar Card', 'Ration Card / Electricity Bill', 'Self-Declaration', 'Passport Photo'],
    serviceFee: 450,
  },
  {
    id: 'cert_caste',
    group: 'income_caste',
    label: 'Caste Certificate Application',
    labelKn: 'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿ',
    processingEta: '7–14 working days',
    requiredDocs: ['Aadhaar Card', 'Father / Relative Caste Proof', 'School LC / Affidavit', 'Passport Photo'],
    serviceFee: 450,
  },
  {
    id: 'cert_domicile',
    group: 'income_caste',
    label: 'Domicile / Residence Certificate',
    labelKn: 'ವಾಸಸ್ಥಳ ಪ್ರಮಾಣಪತ್ರ',
    processingEta: '7–12 working days',
    requiredDocs: ['Aadhaar Card', 'Address Proof (10+ yrs)', 'Self-Declaration', 'Passport Photo'],
    serviceFee: 450,
  },
  // All Government & Citizen Portal Services
  {
    id: 'govt_voter',
    group: 'all_govt',
    label: 'Voter ID Apply (New / Correction)',
    labelKn: 'ವೋಟರ್ ಐಡಿ ಅರ್ಜಿ (ಹೊಸದು / ತಿದ್ದುಪಡಿ)',
    processingEta: '15–21 days',
    requiredDocs: ['Aadhaar Card', 'Passport Photo', 'Address Proof'],
    serviceFee: 250,
  },
  {
    id: 'govt_aadhar_update',
    group: 'all_govt',
    label: 'Aadhar Card Update (Address / Details)',
    labelKn: 'ಆಧಾರ್ ಕಾರ್ಡ್ ಅಪ್‌ಡೇಟ್',
    processingEta: '5–10 working days',
    requiredDocs: ['Original Aadhaar Card', 'Address / Proof Document', 'Linked Mobile OTP'],
    serviceFee: 350,
  },
  {
    id: 'govt_ssp',
    group: 'all_govt',
    label: 'SSP Apply (State Scholarship Portal)',
    labelKn: 'SSP ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ',
    processingEta: 'Same-day submission',
    requiredDocs: ['Aadhaar Card', 'Caste & Income RD Number', 'Previous Marks Card', 'Bank Passbook'],
    serviceFee: 200,
  },
  {
    id: 'govt_job_apply',
    group: 'all_govt',
    label: 'Online Job Application (Govt / Private)',
    labelKn: 'ಆನ್‌ಲೈನ್ ಉದ್ಯೋಗ ಅರ್ಜಿ (Job Application)',
    processingEta: 'Same-day submission',
    requiredDocs: ['Aadhaar Card', 'Marks Cards / Resume', 'Passport Photo & Signature'],
    serviceFee: 200,
  },
  {
    id: 'govt_ration_ekyc',
    group: 'all_govt',
    label: 'Ration Card e-KYC',
    labelKn: 'ರೇಷನ್ ಕಾರ್ಡ್ e-KYC',
    processingEta: 'Same-day counter update',
    requiredDocs: ['Ration Card Number', 'All Family Member Aadhaar Copies', 'Linked Mobile'],
    serviceFee: 100,
  },
  {
    id: 'govt_birth_reprint',
    group: 'all_govt',
    label: 'Birth Certificate Reprint',
    labelKn: 'ಜನನ ಪ್ರಮಾಣಪತ್ರ ರೀಪ್ರಿಂಟ್',
    processingEta: '1–3 working days',
    requiredDocs: ['Registration Number / Old Copy', 'Hospital / Parent Aadhaar'],
    serviceFee: 250,
  },
  {
    id: 'govt_police_verification',
    group: 'all_govt',
    label: 'Police Verification Certificate (PCC)',
    labelKn: 'ಪೊಲೀಸ್ ಪರಿಶೀಲನೆ (Police Verification)',
    processingEta: '7–15 working days',
    requiredDocs: ['Aadhaar Card', 'Passport / Address Proof', '2 Passport Photos', 'Purpose Letter'],
    serviceFee: 1000,
  },
  {
    id: 'govt_passport',
    group: 'all_govt',
    label: 'Passport Seva Online Form & Appointment',
    labelKn: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಸೇವಾ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ',
    processingEta: 'Same-day slot booking',
    requiredDocs: ['Aadhaar Card', 'PAN / Birth Proof', '10th Marksheet (ECNR)'],
    serviceFee: 250,
  },
  {
    id: 'govt_other',
    group: 'all_govt',
    label: 'Other State / Central Govt Portal Service',
    labelKn: 'ಇತರೆ ರಾಜ್ಯ / ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಸೇವೆ',
    processingEta: 'As per portal timeline',
    requiredDocs: ['Aadhaar Card', 'Supporting Documents at Desk'],
    serviceFee: 100,
  },
];

export const FEATURED_CITIZEN_IDS = [
  'pan_new',
  'govt_voter',
  'govt_aadhar_update',
  'cert_caste_income',
  'govt_ssp',
  'govt_job_apply',
  'govt_ration_ekyc',
  'govt_birth_reprint',
  'govt_police_verification',
] as const;

export const CATALOG_LINE_PRESETS: CatalogLinePreset[] = [
  { id: 'g_pan', description: 'PAN Card Apply', category: 'govt_services', unitPrice: 350 },
  { id: 'g_voter', description: 'Voter ID Apply', category: 'govt_services', unitPrice: 250 },
  { id: 'g_aadhar', description: 'Aadhar Card Update', category: 'govt_services', unitPrice: 350 },
  { id: 'g_caste_inc', description: 'Caste & Income Certificate', category: 'govt_services', unitPrice: 900 },
  { id: 'g_ssp', description: 'SSP Apply', category: 'govt_services', unitPrice: 200 },
  { id: 'g_job', description: 'Online Job Application', category: 'govt_services', unitPrice: 200 },
  { id: 'g_ration', description: 'Ration Card e-KYC', category: 'govt_services', unitPrice: 100 },
  { id: 'g_birth', description: 'Birth Certificate Reprint', category: 'govt_services', unitPrice: 250 },
  { id: 'g_police', description: 'Police Verification', category: 'govt_services', unitPrice: 1000 },
  { id: 'p1', description: 'A4 B&W Laser Print (per page)', category: 'printing', unitPrice: 2 },
  { id: 'p2', description: 'A4 Color Laser Print (per page)', category: 'printing', unitPrice: 10 },
  { id: 'p3', description: 'A3 Color Poster Print', category: 'printing', unitPrice: 25 },
  { id: 'p4', description: '4x6 Glossy Photo Print', category: 'printing', unitPrice: 20 },
  { id: 'b1', description: 'Spiral Binding with Cover', category: 'binding', unitPrice: 35 },
  { id: 'b2', description: 'A4 Thermal Lamination', category: 'binding', unitPrice: 20 },
  { id: 's1', description: 'Document Scan 300 DPI PDF (per page)', category: 'scanning', unitPrice: 5 },
  { id: 's2', description: 'High-Res 600 DPI / OCR Scan (per page)', category: 'scanning', unitPrice: 12 },
  { id: 'm1', description: 'Money Transfer Service Charge (Tier 1)', category: 'money_transfer', unitPrice: 10 },
  { id: 'm2', description: 'Money Transfer Service Charge (Tier 2)', category: 'money_transfer', unitPrice: 20 },
];

export function calculatePrintCost(params: {
  optionId: string;
  pages: number;
  copies: number;
  duplex: boolean;
  finishingId: string;
}): { unitCost: number; finishingCost: number; total: number } {
  const option = PRINT_OPTIONS.find((o) => o.id === params.optionId) ?? PRINT_OPTIONS[0];
  const finishing = FINISHING_OPTIONS.find((f) => f.id === params.finishingId) ?? FINISHING_OPTIONS[0];
  const pages = Math.max(1, Math.floor(params.pages));
  const copies = Math.max(1, Math.floor(params.copies));
  const effectivePageRate = params.duplex ? Math.max(1, option.pricePerPage * 0.85) : option.pricePerPage;
  const printSubtotal = Math.round(pages * copies * effectivePageRate * 100) / 100;
  const finishingCost = finishing.pricePerCopy * copies;
  return {
    unitCost: printSubtotal,
    finishingCost,
    total: Math.round((printSubtotal + finishingCost) * 100) / 100,
  };
}

export function calculateScanCost(params: {
  optionId: string;
  pages: number;
  mergePdf: boolean;
}): { baseCost: number; total: number } {
  const option = SCAN_OPTIONS.find((o) => o.id === params.optionId) ?? SCAN_OPTIONS[0];
  const pages = Math.max(1, Math.floor(params.pages));
  const baseCost = pages * option.pricePerPage;
  const mergeFee = params.mergePdf && pages > 1 ? 5 : 0;
  return {
    baseCost,
    total: baseCost + mergeFee,
  };
}

export function calculateTransferFee(principal: number, channel: TransferServiceOption['channel']): number {
  const amount = Math.max(0, principal);
  if (amount === 0) return 0;
  if (channel === 'Utility') return 5;
  if (amount <= 1000) return 10;
  if (amount <= 5000) return 20;
  return Math.min(150, Math.max(25, Math.round(amount * 0.0075)));
}

export function calculateGovtServiceCost(params: {
  optionId: string;
  priorityDesk: boolean;
  includeLaminatedSlip: boolean;
}): { baseFee: number; priorityFee: number; slipFee: number; total: number } {
  const option = GOVT_SERVICE_OPTIONS.find((g) => g.id === params.optionId) ?? GOVT_SERVICE_OPTIONS[0];
  const baseFee = option.serviceFee;
  const priorityFee = params.priorityDesk ? 40 : 0;
  const slipFee = params.includeLaminatedSlip ? 30 : 0;
  return {
    baseFee,
    priorityFee,
    slipFee,
    total: baseFee + priorityFee + slipFee,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}
