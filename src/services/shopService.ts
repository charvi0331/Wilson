import {
  collection,
  doc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
  Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  Invoice,
  InvoiceItem,
  InvoiceItemInput,
  InvoiceStatus,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  SCHEMA_LIMITS,
  ServiceOrder,
  ServiceType,
} from '../types/shop';

function generateId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`;
}

export function generateTrackingCode(): string {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `CCC-${digits}`;
}

export function generateInvoiceNumber(): string {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `INV-${digits}`;
}

export function timestampToMs(ts: unknown): number {
  if (!ts) return 0;
  if (ts instanceof Date) return ts.getTime();
  if (typeof ts === 'object' && ts !== null && 'toMillis' in ts && typeof (ts as { toMillis: () => number }).toMillis === 'function') {
    return (ts as { toMillis: () => number }).toMillis();
  }
  if (typeof ts === 'object' && ts !== null && 'seconds' in ts && typeof (ts as { seconds: number }).seconds === 'number') {
    return (ts as { seconds: number }).seconds * 1000;
  }
  return 0;
}

export function formatTimestamp(ts: unknown): string {
  const ms = timestampToMs(ts);
  if (!ms) return 'Just now';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ms));
}

function clampString(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export interface CreateOrderWithInvoiceParams {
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
  paymentMethod: PaymentMethod;
  notes: string;
  createdBy: string;
  isAdminAction: boolean;
  lineItems: InvoiceItemInput[];
  generateInvoice?: boolean;
}

export async function createServiceOrder(
  params: CreateOrderWithInvoiceParams
): Promise<{ orderId: string; trackingCode: string; invoiceId: string; invoiceNumber: string }> {
  const orderId = generateId('ord');
  const trackingCode = generateTrackingCode();
  const shouldGenerateInvoice = params.generateInvoice !== false && params.lineItems.length > 0;
  const invoiceId = shouldGenerateInvoice ? generateId('inv') : '';
  const invoiceNumber = shouldGenerateInvoice ? generateInvoiceNumber() : '';

  const safeCustomerId = clampString(params.customerId, SCHEMA_LIMITS.MAX_ID).replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeCreatedBy = clampString(params.createdBy, SCHEMA_LIMITS.MAX_ID).replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeName = clampString(params.customerName || 'Customer', SCHEMA_LIMITS.MAX_NAME) || 'Customer';
  const safePhone = clampString(params.customerPhone || '', SCHEMA_LIMITS.MAX_PHONE);
  const safeEmail = clampString(params.customerEmail || '', SCHEMA_LIMITS.MAX_EMAIL);
  const safeTitle = clampString(params.title || 'Cyber Center Service', SCHEMA_LIMITS.MAX_TITLE) || 'Service Order';
  const safeDetails = clampString(params.detailsSummary || safeTitle, SCHEMA_LIMITS.MAX_DETAILS) || safeTitle;
  const safeNotes = clampString(params.notes || '', SCHEMA_LIMITS.MAX_NOTES);
  const safeQuantity = Math.min(10000, Math.max(1, Math.round(params.quantity)));
  const safeAmount = Math.min(500000, Math.max(0, Math.round(params.amount * 100) / 100));
  const safeFee = Math.min(50000, Math.max(0, Math.round(params.feeAmount * 100) / 100));

  const batch = writeBatch(db);
  const orderRef = doc(db, 'orders', orderId);

  batch.set(orderRef, {
    trackingCode,
    customerId: safeCustomerId,
    customerName: safeName,
    customerPhone: safePhone,
    customerEmail: safeEmail,
    serviceType: params.serviceType,
    title: safeTitle,
    detailsSummary: safeDetails,
    quantity: safeQuantity,
    amount: safeAmount,
    feeAmount: safeFee,
    status: 'received',
    paymentStatus: 'unpaid',
    paymentMethod: params.paymentMethod,
    notes: safeNotes,
    operatorNotes: '',
    invoiceId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  if (shouldGenerateInvoice) {
    const items = params.lineItems.slice(0, SCHEMA_LIMITS.MAX_ITEMS);
    const subtotal = Math.round(items.reduce((acc, item) => acc + item.lineTotal, 0) * 100) / 100;
    const invoiceRef = doc(db, 'invoices', invoiceId);

    batch.set(invoiceRef, {
      invoiceNumber,
      orderId,
      customerId: safeCustomerId,
      createdBy: safeCreatedBy,
      customerName: safeName,
      customerPhone: safePhone,
      customerEmail: safeEmail,
      subtotal,
      taxRate: 0,
      taxAmount: 0,
      discount: 0,
      totalAmount: subtotal,
      itemCount: items.length,
      paymentStatus: 'unpaid',
      paymentMethod: params.paymentMethod,
      status: 'issued',
      notes: safeNotes,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    items.forEach((item, index) => {
      const itemRef = doc(db, 'invoices', invoiceId, 'items', `item_${index + 1}`);
      batch.set(itemRef, {
        description: clampString(item.description || 'Service item', SCHEMA_LIMITS.MAX_ITEM_DESC) || 'Service item',
        category: item.category,
        quantity: Math.min(10000, Math.max(1, item.quantity)),
        unitPrice: Math.min(500000, Math.max(0, Math.round(item.unitPrice * 100) / 100)),
        lineTotal: Math.min(1000000, Math.max(0, Math.round(item.lineTotal * 100) / 100)),
      });
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `orders/${orderId}`);
  }

  return { orderId, trackingCode, invoiceId, invoiceNumber };
}

export interface CreateStandaloneInvoiceParams {
  orderId?: string;
  customerId: string;
  createdBy: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  taxRate: number;
  discount: number;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  status: InvoiceStatus;
  notes: string;
  items: InvoiceItemInput[];
  isAdminAction: boolean;
  canLinkOrder?: boolean;
}

export async function createInvoiceWithItems(
  params: CreateStandaloneInvoiceParams
): Promise<{ invoiceId: string; invoiceNumber: string }> {
  const invoiceId = generateId('inv');
  const invoiceNumber = generateInvoiceNumber();
  const safeOrderId = params.orderId ? clampString(params.orderId, SCHEMA_LIMITS.MAX_ID) : '';
  const safeCustomerId = clampString(params.customerId, SCHEMA_LIMITS.MAX_ID).replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeCreatedBy = clampString(params.createdBy, SCHEMA_LIMITS.MAX_ID).replace(/[^a-zA-Z0-9_-]/g, '_');
  const safeName = clampString(params.customerName || 'Walk-in Customer', SCHEMA_LIMITS.MAX_NAME) || 'Walk-in Customer';
  const safePhone = clampString(params.customerPhone || '', SCHEMA_LIMITS.MAX_PHONE);
  const safeEmail = clampString(params.customerEmail || '', SCHEMA_LIMITS.MAX_EMAIL);
  const safeNotes = clampString(params.notes || '', SCHEMA_LIMITS.MAX_NOTES);

  const items = params.items.slice(0, SCHEMA_LIMITS.MAX_ITEMS);
  if (items.length === 0) {
    throw new Error('At least one line item is required to create an invoice.');
  }

  const subtotal = Math.round(items.reduce((sum, item) => sum + item.lineTotal, 0) * 100) / 100;
  const taxRate = Math.min(28, Math.max(0, params.taxRate));
  const discount = Math.min(subtotal, Math.max(0, Math.round(params.discount * 100) / 100));
  const taxableBase = Math.max(0, subtotal - discount);
  const taxAmount = Math.round((taxableBase * taxRate) / 100 * 100) / 100;
  const totalAmount = Math.round((taxableBase + taxAmount) * 100) / 100;

  const batch = writeBatch(db);
  const invoiceRef = doc(db, 'invoices', invoiceId);

  batch.set(invoiceRef, {
    invoiceNumber,
    orderId: safeOrderId,
    customerId: safeCustomerId,
    createdBy: safeCreatedBy,
    customerName: safeName,
    customerPhone: safePhone,
    customerEmail: safeEmail,
    subtotal,
    taxRate,
    taxAmount,
    discount,
    totalAmount,
    itemCount: items.length,
    paymentStatus: params.isAdminAction ? params.paymentStatus : 'unpaid',
    paymentMethod: params.paymentMethod,
    status: params.isAdminAction ? params.status : 'issued',
    notes: safeNotes,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  items.forEach((item, index) => {
    const itemRef = doc(db, 'invoices', invoiceId, 'items', `item_${index + 1}`);
    batch.set(itemRef, {
      description: clampString(item.description || 'Service item', SCHEMA_LIMITS.MAX_ITEM_DESC) || 'Service item',
      category: item.category,
      quantity: Math.min(10000, Math.max(1, item.quantity)),
      unitPrice: Math.min(500000, Math.max(0, Math.round(item.unitPrice * 100) / 100)),
      lineTotal: Math.min(1000000, Math.max(0, Math.round(item.lineTotal * 100) / 100)),
    });
  });

  if (safeOrderId && params.canLinkOrder) {
    batch.update(doc(db, 'orders', safeOrderId), {
      invoiceId,
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `invoices/${invoiceId}`);
  }

  return { invoiceId, invoiceNumber };
}

export async function cancelCustomerOrder(orderId: string): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status: 'cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateOrderByAdmin(
  orderId: string,
  updates: {
    status: OrderStatus;
    paymentStatus: 'unpaid' | 'paid';
    paymentMethod: PaymentMethod;
    operatorNotes: string;
  }
): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status: updates.status,
      paymentStatus: updates.paymentStatus,
      paymentMethod: updates.paymentMethod,
      operatorNotes: clampString(updates.operatorNotes, SCHEMA_LIMITS.MAX_NOTES),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateInvoiceStatusByAdmin(
  invoiceId: string,
  updates: {
    paymentStatus: PaymentStatus;
    paymentMethod: PaymentMethod;
    status: InvoiceStatus;
  }
): Promise<void> {
  const path = `invoices/${invoiceId}`;
  try {
    await updateDoc(doc(db, 'invoices', invoiceId), {
      paymentStatus: updates.paymentStatus,
      paymentMethod: updates.paymentMethod,
      status: updates.status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeCustomerOrders(
  uid: string,
  onData: (orders: ServiceOrder[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'orders';
  const q = query(collection(db, path), where('customerId', '==', uid), limit(50));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ServiceOrder[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ServiceOrder, 'id'>),
      }));
      items.sort((a, b) => timestampToMs(b.createdAt) - timestampToMs(a.createdAt));
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError) onError(wrapped as Error);
      }
    }
  );
}

export function subscribeAllOrdersForAdmin(
  onData: (orders: ServiceOrder[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'orders';
  const q = query(collection(db, path), limit(100));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ServiceOrder[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ServiceOrder, 'id'>),
      }));
      items.sort((a, b) => timestampToMs(b.createdAt) - timestampToMs(a.createdAt));
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError) onError(wrapped as Error);
      }
    }
  );
}

export function subscribeCustomerInvoices(
  uid: string,
  onData: (invoices: Invoice[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'invoices';
  const q = query(collection(db, path), where('customerId', '==', uid), limit(50));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: Invoice[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Invoice, 'id'>),
      }));
      items.sort((a, b) => timestampToMs(b.createdAt) - timestampToMs(a.createdAt));
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError) onError(wrapped as Error);
      }
    }
  );
}

export function subscribeAllInvoicesForAdmin(
  onData: (invoices: Invoice[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = 'invoices';
  const q = query(collection(db, path), limit(100));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: Invoice[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Invoice, 'id'>),
      }));
      items.sort((a, b) => timestampToMs(b.createdAt) - timestampToMs(a.createdAt));
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError) onError(wrapped as Error);
      }
    }
  );
}

export async function fetchInvoiceItems(invoiceId: string): Promise<InvoiceItem[]> {
  const path = `invoices/${invoiceId}/items`;
  try {
    const q = query(collection(db, 'invoices', invoiceId, 'items'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<InvoiceItem, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
