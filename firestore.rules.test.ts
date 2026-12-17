/**
 * Security Rules Specification Verification Matrix for Charvi Cyber Center
 * Documents the 12 adversarial "Dirty Dozen" test payloads and expected PERMISSION_DENIED outcomes.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  targetPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  authContext: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expectedOutcome: 'PERMISSION_DENIED';
  enforcedByRule: string;
}

export const dirtyDozenTestCases: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Identity Spoofing on Order Create',
    targetPath: '/orders/ord_spoof_01',
    operation: 'create',
    authContext: { uid: 'user_a', email: 'a@example.com', email_verified: true },
    payload: { customerId: 'user_b', status: 'received', paymentStatus: 'unpaid', operatorNotes: '' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'orders.create checks incoming().customerId == request.auth.uid',
  },
  {
    id: 2,
    name: 'State Shortcutting on Order Create',
    targetPath: '/orders/ord_shortcut_02',
    operation: 'create',
    authContext: { uid: 'user_a', email: 'a@example.com', email_verified: true },
    payload: { customerId: 'user_a', status: 'completed', paymentStatus: 'paid', operatorNotes: '' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'orders.create mandates status == received and paymentStatus == unpaid for non-admins',
  },
  {
    id: 3,
    name: 'Shadow Field Injection on User Profile',
    targetPath: '/users/user_a',
    operation: 'create',
    authContext: { uid: 'user_a', email: 'a@example.com', email_verified: true },
    payload: { uid: 'user_a', displayName: 'Alice', email: 'a@example.com', phone: '', isAdmin: true },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidUserProfile enforces keys().hasOnly([...]) excluding isAdmin',
  },
  {
    id: 4,
    name: 'Email Spoofing Attack (Unverified Admin Email)',
    targetPath: '/orders/ord_any',
    operation: 'get',
    authContext: { uid: 'attacker', email: 'charvicyber2026@gmail.com', email_verified: false },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isAdmin() requires isVerifiedUser() (email_verified == true)',
  },
  {
    id: 5,
    name: 'Cross-User PII Read',
    targetPath: '/users/user_b',
    operation: 'get',
    authContext: { uid: 'user_a', email: 'a@example.com', email_verified: true },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'users.get restricts access to isOwner(userId) || isAdmin()',
  },
  {
    id: 6,
    name: 'Blanket Order List Scraping',
    targetPath: '/orders',
    operation: 'list',
    authContext: { uid: 'user_a', email: 'a@example.com', email_verified: true },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'orders.list evaluates resource.data.customerId == request.auth.uid',
  },
  {
    id: 7,
    name: 'ID Poisoning',
    targetPath: '/orders/invalid$doc!id',
    operation: 'create',
    authContext: { uid: 'user_a', email: 'a@example.com', email_verified: true },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidId(orderId) rejects non-alphanumeric/dash/underscore IDs',
  },
  {
    id: 8,
    name: 'Value Poisoning on Order Update',
    targetPath: '/orders/ord_user_a',
    operation: 'update',
    authContext: { uid: 'user_a', email: 'a@example.com', email_verified: true },
    payload: { amount: -100, status: 'completed' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidOrder checks amount >= 0 and non-admin update restricts affectedKeys',
  },
  {
    id: 9,
    name: 'Terminal State Bypass',
    targetPath: '/orders/ord_completed',
    operation: 'update',
    authContext: { uid: 'user_a', email: 'a@example.com', email_verified: true },
    payload: { status: 'cancelled' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'customer cancel requires existing().status == received',
  },
  {
    id: 10,
    name: 'Temporal Integrity Forgery',
    targetPath: '/orders/ord_past_time',
    operation: 'create',
    authContext: { uid: 'user_a', email: 'a@example.com', email_verified: true },
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'orders.create checks incoming().createdAt == request.time',
  },
  {
    id: 11,
    name: 'Orphaned Invoice Line Item',
    targetPath: '/invoices/missing_inv/items/item_1',
    operation: 'create',
    authContext: { uid: 'user_a', email: 'a@example.com', email_verified: true },
    payload: { description: 'Print', category: 'printing', quantity: 1, unitPrice: 5, lineTotal: 5 },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'items.create requires existsAfter(/invoices/$(invoiceId))',
  },
  {
    id: 12,
    name: 'Customer Invoice Tampering',
    targetPath: '/invoices/inv_user_a',
    operation: 'update',
    authContext: { uid: 'user_a', email: 'a@example.com', email_verified: true },
    payload: { paymentStatus: 'paid', totalAmount: 0 },
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'invoices.update is restricted strictly to isAdmin()',
  },
];
