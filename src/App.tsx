import { useEffect, useMemo, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import {
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  PackageSearch,
  PlusCircle,
  Receipt,
  ShieldCheck,
  Store,
  X,
} from 'lucide-react';
import { BillingWorkspace } from './components/BillingWorkspace';
import { BookServiceForm } from './components/BookServiceForm';
import { CustomerDashboard } from './components/CustomerDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { InvoiceModal } from './components/InvoiceModal';
import { OperatorConsole } from './components/OperatorConsole';
import { OrderTracking } from './components/OrderTracking';
import { ShopOverview } from './components/ShopOverview';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { db, handleFirestoreError, OperationType } from './lib/firebase';
import {
  subscribeAllInvoicesForAdmin,
  subscribeAllOrdersForAdmin,
  subscribeCustomerInvoices,
  subscribeCustomerOrders,
} from './services/shopService';
import {
  ActiveWorkspaceView,
  GovtServiceGroup,
  Invoice,
  ServiceOrder,
  ServiceType,
} from './types/shop';

function WorkspaceShell() {
  const {
    user,
    profile,
    authReady,
    isAdmin,
    signingIn,
    authError,
    signInWithGoogle,
    signOutUser,
  } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const [activeView, setActiveView] = useState<ActiveWorkspaceView>('overview');
  const [preselectService, setPreselectService] = useState<ServiceType>('printing');
  const [preselectGovtGroup, setPreselectGovtGroup] = useState<GovtServiceGroup>('pan_card');
  const [preselectGovtOptionId, setPreselectGovtOptionId] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [prefillOrderForBill, setPrefillOrderForBill] = useState<ServiceOrder | null>(null);
  const [activeModalInvoice, setActiveModalInvoice] = useState<Invoice | null>(null);

  const uid = user?.uid ?? null;

  useEffect(() => {
    if (!authReady || !uid) {
      setOrders([]);
      setInvoices([]);
      setDataLoading(false);
      return;
    }

    setDataLoading(true);
    setSyncError(null);

    const handleSubError = (err: Error) => {
      setSyncError(err.message);
      setDataLoading(false);
    };

    const unsubOrders = isAdmin
      ? subscribeAllOrdersForAdmin((rows) => {
          setOrders(rows);
          setDataLoading(false);
        }, handleSubError)
      : subscribeCustomerOrders(
          uid,
          (rows) => {
            setOrders(rows);
            setDataLoading(false);
          },
          handleSubError
        );

    const unsubInvoices = isAdmin
      ? subscribeAllInvoicesForAdmin((rows) => {
          setInvoices(rows);
        }, handleSubError)
      : subscribeCustomerInvoices(
          uid,
          (rows) => {
            setInvoices(rows);
          },
          handleSubError
        );

    return () => {
      unsubOrders();
      unsubInvoices();
    };
  }, [authReady, uid, isAdmin]);

  // Keep activeModalInvoice synced with live invoice updates
  const syncedModalInvoice = useMemo(() => {
    if (!activeModalInvoice) return null;
    return invoices.find((i) => i.id === activeModalInvoice.id) ?? activeModalInvoice;
  }, [activeModalInvoice, invoices]);

  const linkedTrackingCode = useMemo(() => {
    if (!syncedModalInvoice?.orderId) return undefined;
    return orders.find((o) => o.id === syncedModalInvoice.orderId)?.trackingCode;
  }, [syncedModalInvoice, orders]);

  const handleNavigate = (
    view: ActiveWorkspaceView,
    service?: ServiceType,
    govtGroup?: GovtServiceGroup,
    govtOptionId?: string
  ) => {
    if (service) setPreselectService(service);
    if (govtGroup) setPreselectGovtGroup(govtGroup);
    setPreselectGovtOptionId(govtOptionId);
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  const handleSelectOrderToTrack = (orderId: string) => {
    setSelectedOrderId(orderId);
    setActiveView('track_order');
  };

  const handleOpenInvoiceById = async (invoiceId: string) => {
    const existing = invoices.find((i) => i.id === invoiceId);
    if (existing) {
      setActiveModalInvoice(existing);
      return;
    }
    const path = `invoices/${invoiceId}`;
    try {
      const snap = await getDoc(doc(db, 'invoices', invoiceId));
      if (snap.exists()) {
        setActiveModalInvoice({
          id: snap.id,
          ...(snap.data() as Omit<Invoice, 'id'>),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }
  };

  const handleCreateBillFromOrder = (order: ServiceOrder) => {
    setPrefillOrderForBill(order);
    setActiveView('billing');
  };

  const navItems: {
    id: ActiveWorkspaceView;
    label: string;
    shortLabel: string;
    icon: typeof Store;
  }[] = [
    { id: 'overview', label: t.nav.overview, shortLabel: t.nav.overviewShort, icon: Store },
    { id: 'book_service', label: t.nav.bookService, shortLabel: t.nav.bookServiceShort, icon: PlusCircle },
    { id: 'dashboard', label: t.nav.dashboard, shortLabel: t.nav.dashboardShort, icon: LayoutDashboard },
    { id: 'track_order', label: t.nav.trackOrder, shortLabel: t.nav.trackOrderShort, icon: PackageSearch },
    { id: 'billing', label: t.nav.billing, shortLabel: t.nav.billingShort, icon: Receipt },
  ];

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#14181F] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="no-print bg-[#11171A] border-b border-stone-800 px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNavigate('overview')}
          className="text-lg font-bold tracking-tight text-white font-display whitespace-nowrap shrink-0 text-left"
        >
          {t.brandName}
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                activeView === item.id
                  ? 'text-white border-teal-400'
                  : 'border-transparent hover:text-white hover:border-stone-600'
              }`}
            >
              {item.shortLabel}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu button on small viewports) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('book_service', 'printing')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-600 rounded-lg hover:bg-teal-500 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.newOrder}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 text-stone-200 border border-stone-700 rounded-lg hover:bg-stone-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Workspace Language Strip */}
      <div className="no-print lg:hidden bg-[#182024] border-b border-stone-800 px-6 py-2 flex items-center justify-between gap-4">
        <span className="text-xs font-medium text-stone-400 whitespace-nowrap">{t.nav.languageLabel}</span>
        <div className="inline-flex items-center gap-1 p-0.5 bg-[#0F1417] border border-stone-700 rounded-lg">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              language === 'en' ? 'bg-teal-600 text-white' : 'text-stone-300 hover:text-white'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLanguage('kn')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              language === 'kn' ? 'bg-teal-600 text-white' : 'text-stone-300 hover:text-white'
            }`}
          >
            ಕನ್ನಡ
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="no-print lg:hidden bg-[#161D21] border-b border-stone-800 px-6 py-4 space-y-2 text-stone-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  activeView === item.id
                    ? 'bg-teal-950 text-teal-300 border border-teal-800/70'
                    : 'text-stone-300 hover:bg-stone-800/80'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
          {isAdmin && (
            <button
              type="button"
              onClick={() => handleNavigate('operator')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                activeView === 'operator'
                  ? 'bg-teal-950 text-teal-300 border border-teal-800/70'
                  : 'text-stone-300 hover:bg-stone-800/80'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              {t.nav.operator}
            </button>
          )}

          <div className="pt-3 border-t border-stone-800">
            {user ? (
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    {profile?.displayName || user.displayName || 'Customer'}
                  </p>
                  <p className="text-xs text-stone-400 truncate">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-200 border border-stone-700 rounded-lg hover:bg-stone-800 whitespace-nowrap"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {t.nav.signOut}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                disabled={signingIn}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-teal-600 rounded-lg hover:bg-teal-500"
              >
                <LogIn className="w-4 h-4" />
                {signingIn ? t.nav.signingIn : t.nav.signInGoogle}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Workspace Layout: Dark Architectural Sidebar + Warm Travertine Content Viewport */}
      <div className="no-print flex-1 flex max-w-[1440px] w-full mx-auto">
        {/* Left Sidebar (Desktop 256px) */}
        <aside className="hidden lg:flex lg:w-64 shrink-0 flex-col justify-between bg-[#161D21] border-r border-stone-800 p-5 text-stone-200">
          <div className="space-y-6">
            {/* Language Toggle */}
            <div className="space-y-2 pb-4 border-b border-stone-800">
              <p className="px-1 text-xs font-medium text-stone-400">{t.nav.languageLabel}</p>
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#0F1417] border border-stone-700/80 rounded-lg">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    language === 'en'
                      ? 'bg-teal-600 text-white'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('kn')}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    language === 'kn'
                      ? 'bg-teal-600 text-white'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  ಕನ್ನಡ
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="px-3 text-xs font-medium text-stone-400">{t.nav.workspace}</p>
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavigate(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-teal-950/90 text-teal-300 border border-teal-800/80'
                          : 'text-stone-300 border border-transparent hover:bg-stone-800/70 hover:text-white'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-teal-400' : 'text-stone-400'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {isAdmin && (
              <div className="space-y-1.5 pt-4 border-t border-stone-800">
                <p className="px-3 text-xs font-medium text-stone-400">{t.nav.shopManagement}</p>
                <button
                  type="button"
                  onClick={() => handleNavigate('operator')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                    activeView === 'operator'
                      ? 'bg-teal-950/90 text-teal-300 border border-teal-800/80'
                      : 'text-stone-300 border border-transparent hover:bg-stone-800/70 hover:text-white'
                  }`}
                >
                  <ShieldCheck
                    className={`w-4 h-4 shrink-0 ${
                      activeView === 'operator' ? 'text-teal-400' : 'text-stone-400'
                    }`}
                  />
                  <span className="truncate">{t.nav.operator}</span>
                </button>
              </div>
            )}
          </div>

          {/* Account Card in Sidebar Footer */}
          <div className="pt-4 border-t border-stone-800 space-y-3">
            {!authReady ? (
              <div className="h-12 bg-stone-800 rounded-lg animate-pulse" />
            ) : user ? (
              <div className="space-y-2.5">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    {profile?.displayName || user.displayName || 'Customer'}
                  </p>
                  <p className="text-xs text-stone-400 truncate">{user.email}</p>
                  {isAdmin && (
                    <p className="text-xs font-medium text-teal-400 mt-0.5">
                      {t.nav.shopOwnerAccess}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-stone-200 bg-stone-800/80 border border-stone-700 rounded-lg hover:bg-stone-800 transition-colors whitespace-nowrap"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {t.nav.signOut}
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-stone-400 leading-relaxed">
                  {t.nav.signInPrompt}
                </p>
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  disabled={signingIn}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-white bg-teal-600 rounded-lg hover:bg-teal-500 transition-colors disabled:opacity-60 whitespace-nowrap"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  {signingIn ? t.nav.signingIn : t.nav.signInGoogle}
                </button>
              </div>
            )}
            {authError && (
              <p className="text-xs text-red-400 break-words">{authError}</p>
            )}
          </div>
        </aside>

        {/* Main Content Viewport */}
        <main className="flex-1 min-w-0 p-6 sm:p-8 lg:p-10 space-y-6">
          {syncError && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-xs text-red-800">
              {syncError}
            </div>
          )}

          {activeView === 'overview' && <ShopOverview onNavigate={handleNavigate} />}

          {activeView === 'book_service' && (
            <BookServiceForm
              initialService={preselectService}
              initialGovtGroup={preselectGovtGroup}
              initialGovtOptionId={preselectGovtOptionId}
              onNavigate={(view) => handleNavigate(view)}
              onOpenInvoiceById={(id) => void handleOpenInvoiceById(id)}
            />
          )}

          {activeView === 'dashboard' && (
            <CustomerDashboard
              orders={orders}
              invoices={invoices}
              loading={dataLoading}
              onNavigate={handleNavigate}
              onSelectOrderToTrack={handleSelectOrderToTrack}
              onOpenInvoiceById={(id) => void handleOpenInvoiceById(id)}
              onCreateBillFromOrder={handleCreateBillFromOrder}
            />
          )}

          {activeView === 'track_order' && (
            <OrderTracking
              orders={orders}
              selectedOrderId={selectedOrderId}
              onSelectOrder={setSelectedOrderId}
              onOpenInvoiceById={(id) => void handleOpenInvoiceById(id)}
              onCreateBillFromOrder={handleCreateBillFromOrder}
            />
          )}

          {activeView === 'billing' && (
            <BillingWorkspace
              orders={orders}
              invoices={invoices}
              prefillOrder={prefillOrderForBill}
              onClearPrefillOrder={() => setPrefillOrderForBill(null)}
              onOpenInvoice={(inv) => setActiveModalInvoice(inv)}
            />
          )}

          {activeView === 'operator' && isAdmin && (
            <OperatorConsole
              orders={orders}
              onOpenInvoiceById={(id) => void handleOpenInvoiceById(id)}
              onCreateBillFromOrder={handleCreateBillFromOrder}
            />
          )}
        </main>
      </div>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-stone-200 bg-white px-6 py-4">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500">
          <span>&copy; {new Date().getFullYear()} {t.brandName}. {t.nav.rightsReserved}</span>
          <span>{t.nav.footerTagline}</span>
        </div>
      </footer>

      {/* Printable Invoice Modal */}
      <InvoiceModal
        invoice={syncedModalInvoice}
        linkedTrackingCode={linkedTrackingCode}
        onClose={() => setActiveModalInvoice(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <WorkspaceShell />
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
