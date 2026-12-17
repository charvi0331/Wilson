# Security Specification — Charvi Cyber Center

## 1. Data Invariants
1. **Owner & PII Isolation**: `/users/{userId}` documents contain PII (`email`, `phone`) and may only be read or written by the matching authenticated user (`request.auth.uid == userId`) or a verified shop admin.
2. **No Self-Promoted Admins**: Users cannot grant themselves admin roles; `/admins/{userId}` is read-only from clients and admin privileges are bootstrapped strictly to verified owner email (`charvicyber2026@gmail.com` with `email_verified == true`) or existing `/admins/{uid}` documents.
3. **Order Identity & Initial State**: Non-admin customers can only create `/orders/{orderId}` with `customerId == request.auth.uid`, `status == 'received'`, `operatorNotes == ''`, and `createdAt == request.time`.
4. **Order Terminal State Locking**: Once an order reaches `completed` or `cancelled`, non-admin users cannot update it. Customers can only cancel an order while its status is `received`, or link their own newly created invoice once (`invoiceId == ''`).
5. **Invoice & Line Item Atomicity**: Every `/invoices/{invoiceId}/items/{itemId}` line item belongs to a parent `/invoices/{invoiceId}` verified via `getAfter()` on create and `get()` on read/update/delete.
6. **Strict Schema & Bounds**: Every document enforces `keys().hasAll(...)` and `keys().hasOnly(...)` on create, `affectedKeys().hasOnly(...)` on update, `isValidId()` on document IDs, and strict `.size()` limits on all strings.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing on Order Create**: Authenticated non-admin user tries to create `/orders/ord1` with `customerId: "other_user_uid"`. -> Expected: `PERMISSION_DENIED`.
2. **State Shortcutting on Order Create**: Customer tries to create `/orders/ord2` with `status: "completed"` and `paymentStatus: "paid"`. -> Expected: `PERMISSION_DENIED`.
3. **Shadow Field Injection on User Profile**: User tries to create `/users/{uid}` with extra field `isAdmin: true`. -> Expected: `PERMISSION_DENIED`.
4. **Email Spoofing Attack**: User with `email: "charvicyber2026@gmail.com"` but `email_verified: false` attempts admin read on `/orders`. -> Expected: `PERMISSION_DENIED`.
5. **Cross-User PII Read**: Authenticated user A tries `get(/users/userB)`. -> Expected: `PERMISSION_DENIED`.
6. **Blanket Order List Scraping**: Authenticated user A tries `list(/orders)` without `where('customerId', '==', userA)`. -> Expected: `PERMISSION_DENIED`.
7. **ID Poisoning**: User tries to create `/orders/bad$id!@#` or a 200-character document ID. -> Expected: `PERMISSION_DENIED`.
8. **Value Poisoning on Order Update**: Customer tries to update `amount: -500` or `status: "completed"` on their own order. -> Expected: `PERMISSION_DENIED`.
9. **Terminal State Bypass**: Customer tries to cancel an order whose existing `status` is `"completed"`. -> Expected: `PERMISSION_DENIED`.
10. **Temporal Integrity Forgery**: User submits `createdAt` in the past instead of `request.time`. -> Expected: `PERMISSION_DENIED`.
11. **Orphaned Invoice Line Item**: User tries to create `/invoices/nonexistent_inv/items/item1` without creating parent invoice in the same batch. -> Expected: `PERMISSION_DENIED`.
12. **Invoice Tampering**: Non-admin customer tries to update `paymentStatus: "paid"` or `totalAmount: 0` on an issued invoice. -> Expected: `PERMISSION_DENIED`.
