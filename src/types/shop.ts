export type ServiceType = 'printing' | 'scanning' | 'money_transfer' | 'govt_services';

export type GovtServiceGroup = 'pan_card' | 'income_caste' | 'all_govt';

export type OrderStatus = 'received' | 'processing' | 'ready' | 'completed' | 'cancelled';

export type PaymentStatus = 'unpaid' | 'paid' | 'partial';

export type PaymentMethod = 'cash' | 'upi' | 'card' | 'pay_at_pickup';

export type InvoiceStatus = 'draft' | 'issued' | 'paid' | 'void';

export type InvoiceItemCategory = 'printing' | 'scanning' | 'money_transfer' | 'govt_services' | 'binding' | 'other';

export const SCHEMA_LIMITS = {
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  TRACKING_CODE_PATTERN: /^CCC-[0-9]{6}$/,
  INVOICE_NUMBER_PATTERN: /^INV-[0-9]{4,8}$/,
  MAX_ID: 128,
  MAX_NAME: 80,
  MAX_PHONE: 20,
  MAX_EMAIL: 120,
  MAX_TITLE: 120,
  MAX_DETAILS: 500,
  MAX_NOTES: 300,
  MAX_ITEM_DESC: 140,
  MAX_ITEMS: 50,
} as const;

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  phone: string;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface ServiceOrder {
  id: string;
  trackingCode: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  serviceType: ServiceType;
  title: string;
  detailsSummary: string;
  quantity: number;
  amount: number;
  feeAmount: number;
  status: OrderStatus;
  paymentStatus: 'unpaid' | 'paid';
  paymentMethod: PaymentMethod;
  notes: string;
  operatorNotes: string;
  invoiceId: string;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface InvoiceItemInput {
  description: string;
  category: InvoiceItemCategory;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface InvoiceItem extends InvoiceItemInput {
  id: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  orderId: string;
  customerId: string;
  createdBy: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  discount: number;
  totalAmount: number;
  itemCount: number;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  status: InvoiceStatus;
  notes: string;
  createdAt: unknown;
  updatedAt: unknown;
}

export type ActiveWorkspaceView =
  | 'overview'
  | 'book_service'
  | 'dashboard'
  | 'track_order'
  | 'billing'
  | 'operator';
