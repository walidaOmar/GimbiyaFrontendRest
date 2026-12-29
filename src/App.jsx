import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { QueryClient, QueryClientProvider }        from '@tanstack/react-query'
import { Toaster }                                 from 'react-hot-toast'
import { Suspense, lazy, useEffect }               from 'react'

import { AuthProvider, RequireAuth, RequireGuest, ROLE_ROUTES } from './context/AuthContext.jsx'
import { useAuthStore }                            from './store/authStore.js'
import { Navbar }                                  from './components/layout/Navbar.jsx'
import { DashboardLayout }                         from './components/layout/DashboardLayout.jsx'
import { Spinner }                                 from './components/ui/index.jsx'
import { CookieNotice }                            from './components/layout/CookieNotice.jsx'
import { SiteFooter }                              from './components/layout/SiteFooter.jsx'

// ── Lazy pages ────────────────────────────────────────────────────────────────
const Landing          = lazy(() => import('./pages/Landing.jsx'))
const Login            = lazy(() => import('./pages/auth/Login.jsx'))
const Register         = lazy(() => import('./pages/auth/Register.jsx'))
const VerifyEmail      = lazy(() => import('./pages/auth/VerifyEmail.jsx'))
const ForgotPassword   = lazy(() => import('./pages/auth/ForgotReset.jsx').then(m => ({ default: m.ForgotPassword })))
const ResetPassword    = lazy(() => import('./pages/auth/ForgotReset.jsx').then(m => ({ default: m.ResetPassword })))
const CEODashboard     = lazy(() => import('./pages/dashboards/CEOBrassDashboard.jsx'))
const BuyerDashboard   = lazy(() => import('./pages/dashboards/Buyer.jsx'))
const MerchantDashboard= lazy(() => import('./pages/dashboards/Merchant.jsx'))
const CheckoutPaymentPanel = lazy(() => import('./pages/dashboards/CheckoutPaymentPanel.jsx').then(m => ({ default: m.CheckoutPaymentPanel })))
const StockDashboard   = lazy(() => import('./pages/dashboards/operations/StockDashboard.jsx').then(m => ({ default: m.StockDashboard })))
const RiderDashboard   = lazy(() => import('./pages/dashboards/operations/RiderDashboard.jsx').then(m => ({ default: m.RiderDashboard })))
const AcceptInvite     = lazy(() => import('./pages/auth/AcceptInvite.jsx'))
const HQRevenue        = lazy(() => import('./pages/portals/hq/HQRevenue.jsx'))
const InvitesPage      = lazy(() => import('./pages/portals/hq/Invites.jsx'))
const AffiliatePerformance = lazy(() => import('./pages/portals/coordinator/AffiliatePerformance.jsx'))
const AffiliateDashboard = lazy(() => import('./pages/dashboards/AffiliateTrackingDashboard.jsx'))
const CoordinatorDashboard = lazy(() => import('./pages/dashboards/CoordinatorTrackingDashboard.jsx'))
const PROPERTY_MODULE_ENABLED = import.meta.env.VITE_ENABLE_PROPERTY_MODULE === 'true'
const PropertyAdminDashboard = PROPERTY_MODULE_ENABLED
  ? lazy(() => import('./pages/dashboards/PropertyAdminDashboard.jsx'))
  : null
const DealInitiatorDashboard = lazy(() => import('./pages/dashboards/DealInitiatorDashboard.jsx'))
const ProductManager = lazy(() => import('./pages/dashboards/ProductManager.jsx'))
const StaffManagement = lazy(() => import('./pages/dashboards/StaffManagement.jsx'))
const StaffOnboarding = lazy(() => import('./pages/dashboards/StaffOnboarding.jsx'))
const StoreOnboarding = lazy(() => import('./pages/dashboards/StoreOnboarding.jsx'))
const MallCart = lazy(() => import('./pages/portals/mall/MallCart.jsx'))
const MyOrdersPage = lazy(() => import('./pages/portals/mall/Orders.jsx').then((m) => ({ default: m.MyOrdersPage })))
const OrderStatusPage = lazy(() => import('./pages/portals/mall/Orders.jsx').then((m) => ({ default: m.OrderStatusPage })))
const WalletPage = lazy(() => import('./pages/portals/shared/Wallet.jsx'))
const SubscriptionPage = lazy(() => import('./pages/portals/merchant/Subscription.jsx'))
const ServicesManager = lazy(() => import('./pages/portals/merchant/ServicesManager.jsx'))
const WithdrawalsPage = lazy(() => import('./pages/portals/hq/Withdrawals.jsx'))
const PendingMerchants = lazy(() => import('./pages/portals/hq/PendingMerchants.jsx'))
const PublicIdKyc = lazy(() => import('./pages/portals/mall/PublicIdKyc.jsx'))
const RelationshipsPage = lazy(() => import('./pages/portals/affiliate/Relationships.jsx').then((module) => ({ default: module.RelationshipsPage })))
const MarketVisitsPage = lazy(() => import('./pages/portals/affiliate/Relationships.jsx').then((module) => ({ default: module.MarketVisitsPage })))
const RetentionPage = lazy(() => import('./pages/portals/affiliate/Relationships.jsx').then((module) => ({ default: module.RetentionPage })))
const RiderV2 = lazy(() => import('./pages/portals/rider/RiderV2.jsx'))
const DeskOverviewPage = lazy(() => import('./pages/portals/desk/DeskPortal.jsx').then((module) => ({ default: module.DeskOverviewPage })))
const DeskLookupPage = lazy(() => import('./pages/portals/desk/DeskPortal.jsx').then((module) => ({ default: module.DeskLookupPage })))
const portal = (name) => lazy(() => import('./pages/portals/coordinator/RegionalPortal.jsx').then((module) => ({ default: module[name] })))
const RegionalOverview = portal('RegionalOverview')
const MarketOperations = portal('MarketOperations')
const Storefronts = portal('Storefronts')
const AffiliateNetwork = portal('AffiliateNetwork')
const Allocations = portal('Allocations')
const RegionalRelationships = portal('RegionalRelationships')
const RegionalPerformance = portal('RegionalPerformance')
const RegionalReports = portal('RegionalReports')
const wrap = (name) => lazy(() => import('./pages/portals/Wrappers.jsx').then((module) => ({ default: module[name] })))
const AffiliateWaiverPage = wrap('AffiliateWaiverPage')
const CoordinatorWaiverPage = wrap('CoordinatorWaiverPage')
const HqWaiverQuotaPage = wrap('HqWaiverQuotaPage')
const MerchantFulfillmentPage = wrap('MerchantFulfillmentPage')
const HqStoresPage = wrap('HqStoresPage')
const HqUsersPage = wrap('HqUsersPage')
const UnifiedMarketplace = lazy(() => import('./pages/UnifiedMarketplace.jsx'))
const PropertyDetail = PROPERTY_MODULE_ENABLED ? lazy(() => import('./pages/PropertyDetail.jsx')) : null
const Legal = lazy(() => import('./pages/Legal.jsx'))

const HQ_ROLES = ['ceo', 'super_admin']
const CEO_ROLES = ['ceo', 'super_admin']
const DESK_ROLES = ['support', 'auditor', 'super_admin', 'ceo']
const COORDINATOR_ROLES = ['developer_coordinator']
const STAFF_ROLES = ['super_admin', 'developer_coordinator']
const STORE_ONBOARDING_ROLES = ['developer_coordinator']
const MERCHANT_ROLES = ['business_owner', 'manager']
const PROPERTY_ADMIN_ROLES = ['property_admin']
const DEAL_INITIATOR_ROLES = ['deal_initiator']
const PRODUCT_MANAGER_ROLES = ['business_owner']
const STOCK_ROLES = ['stock_manager']
const RIDER_ROLES = ['delivery']
const AFFILIATE_ROLES = ['affiliate']
const BUYER_ROLES = ['buyer']
const OWNER_ROLES = ['business_owner']
const EARNER_ROLES = ['business_owner', 'delivery', 'affiliate']

// ── Query client ──────────────────────────────────────────────────────────────
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false, staleTime: 30000 },
  },
})

function PageLoader() {
  return (
    <div className="min-h-screen bg-midnight flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Spinner size={8} />
        <span className="font-mono text-xs text-text-m tracking-widest uppercase animate-pulse">
          Loading...
        </span>
      </div>
    </div>
  )
}

function DashboardRedirect() {
  const user = useAuthStore(s => s.user)
  return <Navigate to={user ? (ROLE_ROUTES[user.role] || '/dashboard/mall') : '/login'} replace />
}

function PublicLayout({ children }) {
  return (
    <div id="top" className="min-h-screen bg-midnight">
      <Navbar />
      {children}
      <SiteFooter />
    </div>
  )
}

function CheckoutPaymentRoute() {
  const { orderId } = useParams()
  return <PublicLayout><CheckoutPaymentPanel orderId={orderId} /></PublicLayout>
}

function DeepLinkHandler() {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const ref = params.get('ref')
    const productId = params.get('product')

    if (ref) {
      localStorage.setItem('affiliateRef', ref)
    }

    if (productId) {
      navigate('/marketplace')
    }
  }, [location, navigate])

  return null
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <a
            href="#main-content"
            className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-btn bg-brass px-4 py-2 font-semibold text-midnight focus:translate-y-0"
          >
            Skip to main content
          </a>
          <Suspense fallback={<PageLoader />}>
            <DeepLinkHandler />
            <div id="main-content" tabIndex="-1">
            <Routes>
              {/* Public */}
              <Route path="/" element={<PublicLayout><Landing /></PublicLayout>} />
              <Route path="/login" element={<RequireGuest><PublicLayout><Login /></PublicLayout></RequireGuest>} />
              <Route path="/register" element={<RequireGuest><PublicLayout><Register /></PublicLayout></RequireGuest>} />
              <Route path="/verify-email" element={<PublicLayout><VerifyEmail /></PublicLayout>} />
              <Route path="/invite/:token" element={<PublicLayout><AcceptInvite /></PublicLayout>} />
              <Route path="/forgot-password" element={<PublicLayout><ForgotPassword /></PublicLayout>} />
              <Route path="/reset-password/:token" element={<PublicLayout><ResetPassword /></PublicLayout>} />
              <Route path="/privacy" element={<PublicLayout><Legal type="privacy" /></PublicLayout>} />
              <Route path="/terms" element={<PublicLayout><Legal type="terms" /></PublicLayout>} />
              <Route path="/refund" element={<PublicLayout><Legal type="refund" /></PublicLayout>} />
              <Route path="/cookies" element={<PublicLayout><Legal type="cookies" /></PublicLayout>} />
              <Route path="/unauthorized" element={<PublicLayout><div className="min-h-[70vh] flex items-center justify-center"><div className="card text-center"><p className="section-label mb-2">Access denied</p><h1 className="font-display text-2xl font-bold">Unauthorized</h1><p className="text-text-m mt-2">Your role cannot access this dashboard.</p></div></div></PublicLayout>} />

              {/* Protected dashboards */}
              <Route path="/dashboard" element={<RequireAuth><DashboardLayout /></RequireAuth>}>
                <Route index element={<DashboardRedirect />} />
                <Route path="hq" element={<RequireAuth roles={HQ_ROLES}><CEODashboard /></RequireAuth>} />
                <Route path="hq/kyc" element={<RequireAuth roles={CEO_ROLES}><CEODashboard /></RequireAuth>} />
                <Route path="hq/escrow" element={<RequireAuth roles={CEO_ROLES}><CEODashboard /></RequireAuth>} />
                <Route path="hq/metrics" element={<RequireAuth roles={CEO_ROLES}><CEODashboard /></RequireAuth>} />
                <Route path="hq/stores" element={<RequireAuth roles={CEO_ROLES}><HqStoresPage /></RequireAuth>} />
                <Route path="hq/pending" element={<RequireAuth roles={CEO_ROLES}><HqStoresPage /></RequireAuth>} />
                <Route path="hq/users" element={<RequireAuth roles={CEO_ROLES}><HqUsersPage /></RequireAuth>} />
                <Route path="hq/waivers" element={<RequireAuth roles={CEO_ROLES}><HqWaiverQuotaPage /></RequireAuth>} />
                <Route path="hq/revenue" element={<RequireAuth roles={CEO_ROLES}><HQRevenue /></RequireAuth>} />
                <Route path="hq/withdrawals" element={<RequireAuth roles={CEO_ROLES}><WithdrawalsPage /></RequireAuth>} />
                <Route path="hq/merchants" element={<RequireAuth roles={CEO_ROLES}><PendingMerchants /></RequireAuth>} />
                <Route path="coordinator/merchants" element={<RequireAuth roles={COORDINATOR_ROLES}><PendingMerchants /></RequireAuth>} />
                <Route path="merchant/invites" element={<RequireAuth roles={OWNER_ROLES}><InvitesPage /></RequireAuth>} />
                <Route path="merchant/subscription" element={<RequireAuth roles={OWNER_ROLES}><SubscriptionPage /></RequireAuth>} />
                <Route path="merchant/services" element={<RequireAuth roles={OWNER_ROLES}><ServicesManager /></RequireAuth>} />
                <Route path="affiliate/invites" element={<RequireAuth roles={AFFILIATE_ROLES}><InvitesPage /></RequireAuth>} />
                <Route path="wallet" element={<RequireAuth roles={EARNER_ROLES}><WalletPage /></RequireAuth>} />
                <Route path="hq/invites" element={<RequireAuth roles={CEO_ROLES}><InvitesPage /></RequireAuth>} />
                <Route path="hq/affiliate-performance" element={<RequireAuth roles={CEO_ROLES}><AffiliatePerformance /></RequireAuth>} />
                <Route path="coordinator" element={<RequireAuth roles={COORDINATOR_ROLES}><CoordinatorDashboard /></RequireAuth>} />
                <Route path="coordinator/stores" element={<RequireAuth roles={COORDINATOR_ROLES}><Storefronts /></RequireAuth>} />
                <Route path="coordinator/staff" element={<RequireAuth roles={COORDINATOR_ROLES}><CoordinatorDashboard /></RequireAuth>} />
                <Route path="staff" element={<RequireAuth roles={STAFF_ROLES}><StaffManagement /></RequireAuth>} />
                <Route path="staff/onboard" element={<RequireAuth roles={COORDINATOR_ROLES}><StaffOnboarding /></RequireAuth>} />
                <Route path="stores/onboard" element={<RequireAuth roles={STORE_ONBOARDING_ROLES}><StoreOnboarding /></RequireAuth>} />
                <Route path="merchant" element={<RequireAuth roles={MERCHANT_ROLES}><MerchantDashboard /></RequireAuth>} />
                <Route path="merchant/listings" element={<RequireAuth roles={MERCHANT_ROLES}><MerchantDashboard /></RequireAuth>} />
                <Route path="merchant/settlement" element={<RequireAuth roles={MERCHANT_ROLES}><MerchantDashboard /></RequireAuth>} />
                <Route path="merchant/analytics" element={<RequireAuth roles={MERCHANT_ROLES}><MerchantDashboard /></RequireAuth>} />
                <Route path="merchant/fulfillment" element={<RequireAuth roles={MERCHANT_ROLES}><MerchantFulfillmentPage /></RequireAuth>} />
                {PROPERTY_MODULE_ENABLED && <Route path="property-admin" element={<RequireAuth roles={PROPERTY_ADMIN_ROLES}><PropertyAdminDashboard /></RequireAuth>} />}
                <Route path="deal-initiator" element={<RequireAuth roles={DEAL_INITIATOR_ROLES}><DealInitiatorDashboard /></RequireAuth>} />
                <Route path="product-manager" element={<RequireAuth roles={PRODUCT_MANAGER_ROLES}><ProductManager /></RequireAuth>} />
                <Route path="stock" element={<RequireAuth roles={STOCK_ROLES}><StockDashboard /></RequireAuth>} />
                <Route path="stock/manifest" element={<RequireAuth roles={STOCK_ROLES}><StockDashboard /></RequireAuth>} />
                <Route path="stock/audit" element={<RequireAuth roles={STOCK_ROLES}><StockDashboard /></RequireAuth>} />
                <Route path="rider" element={<RequireAuth roles={RIDER_ROLES}><RiderV2 /></RequireAuth>} />
                <Route path="rider/active" element={<RequireAuth roles={RIDER_ROLES}><RiderV2 initialTab="mine" /></RequireAuth>} />
                <Route path="rider/legacy" element={<RequireAuth roles={RIDER_ROLES}><RiderDashboard /></RequireAuth>} />
                <Route path="affiliate" element={<RequireAuth roles={AFFILIATE_ROLES}><AffiliateDashboard /></RequireAuth>} />
                <Route path="affiliate/campaigns" element={<RequireAuth roles={AFFILIATE_ROLES}><AffiliateDashboard /></RequireAuth>} />
                <Route path="affiliate/payouts" element={<RequireAuth roles={AFFILIATE_ROLES}><AffiliateDashboard /></RequireAuth>} />
                <Route path="mall/cart" element={<RequireAuth roles={BUYER_ROLES}><MallCart /></RequireAuth>} />
                <Route path="mall/public-id" element={<RequireAuth roles={BUYER_ROLES}><PublicIdKyc /></RequireAuth>} />
                <Route path="affiliate/relationships" element={<RequireAuth roles={AFFILIATE_ROLES}><RelationshipsPage /></RequireAuth>} />
                <Route path="affiliate/market-visits" element={<RequireAuth roles={AFFILIATE_ROLES}><MarketVisitsPage /></RequireAuth>} />
                <Route path="affiliate/retention" element={<RequireAuth roles={AFFILIATE_ROLES}><RetentionPage /></RequireAuth>} />
                <Route path="affiliate/waiver-requests" element={<RequireAuth roles={AFFILIATE_ROLES}><AffiliateWaiverPage /></RequireAuth>} />
                <Route path="desk" element={<RequireAuth roles={DESK_ROLES}><DeskOverviewPage /></RequireAuth>} />
                <Route path="desk/public-id-lookup" element={<RequireAuth roles={DESK_ROLES}><DeskLookupPage /></RequireAuth>} />
                <Route path="coordinator/overview" element={<RequireAuth roles={COORDINATOR_ROLES}><RegionalOverview /></RequireAuth>} />
                <Route path="coordinator/market-operations" element={<RequireAuth roles={COORDINATOR_ROLES}><MarketOperations /></RequireAuth>} />
                <Route path="coordinator/affiliate-network" element={<RequireAuth roles={COORDINATOR_ROLES}><AffiliateNetwork /></RequireAuth>} />
                <Route path="coordinator/waiver-requests" element={<RequireAuth roles={COORDINATOR_ROLES}><CoordinatorWaiverPage /></RequireAuth>} />
                <Route path="coordinator/allocations" element={<RequireAuth roles={COORDINATOR_ROLES}><Allocations /></RequireAuth>} />
                <Route path="coordinator/relationships" element={<RequireAuth roles={COORDINATOR_ROLES}><RegionalRelationships /></RequireAuth>} />
                <Route path="coordinator/performance" element={<RequireAuth roles={COORDINATOR_ROLES}><RegionalPerformance /></RequireAuth>} />
                <Route path="coordinator/invites" element={<RequireAuth roles={COORDINATOR_ROLES}><InvitesPage /></RequireAuth>} />
                <Route path="coordinator/affiliate-performance" element={<RequireAuth roles={COORDINATOR_ROLES}><AffiliatePerformance /></RequireAuth>} />
                <Route path="coordinator/reports" element={<RequireAuth roles={COORDINATOR_ROLES}><RegionalReports /></RequireAuth>} />
                <Route path="mall" element={<RequireAuth roles={BUYER_ROLES}><BuyerDashboard /></RequireAuth>} />
              </Route>

              {/* Marketplace routes */}
              <Route path="/marketplace" element={<PublicLayout><UnifiedMarketplace /></PublicLayout>} />
              {PROPERTY_MODULE_ENABLED && <Route path="/properties/:id" element={<PublicLayout><PropertyDetail /></PublicLayout>} />}

              {/* Shop routes */}
              <Route path="/shop" element={<PublicLayout><BuyerDashboard /></PublicLayout>} />
              <Route path="/cart" element={<RequireAuth><PublicLayout><div className="max-w-5xl mx-auto px-4 md:px-6 py-8"><MallCart /></div></PublicLayout></RequireAuth>} />
              <Route path="/orders" element={<RequireAuth><PublicLayout><MyOrdersPage /></PublicLayout></RequireAuth>} />
              <Route path="/orders/:orderRef/status" element={<RequireAuth><PublicLayout><OrderStatusPage /></PublicLayout></RequireAuth>} />
              <Route path="/checkout/payment/:orderId" element={<RequireAuth roles={BUYER_ROLES}><CheckoutPaymentRoute /></RequireAuth>} />

              {/* 404 */}
              <Route path="*" element={
                <PublicLayout>
                  <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
                    <p className="font-mono text-8xl font-black text-border mb-4">404</p>
                    <h1 className="font-display text-3xl font-bold text-text-p mb-2">Page Not Found</h1>
                    <p className="font-body text-text-m mb-8">The page you're looking for doesn't exist.</p>
                    <a href="/" className="btn btn-primary px-8">Back to Gimbiya Mall</a>
                  </div>
                </PublicLayout>
              } />
            </Routes>
            </div>
          </Suspense>
          <CookieNotice />

          <Toaster position="top-right" toastOptions={{
            style: {
              background: '#0D0D1F', color: '#E8E8F0',
              border: '1px solid #1E1E3F',
              fontFamily: 'Inter, sans-serif', fontSize: '13px',
            },
            success: { iconTheme: { primary: '#00D98B', secondary: '#050510' }, duration: 3000 },
            error:   { iconTheme: { primary: '#EF4444', secondary: '#050510' }, duration: 4000 },
          }} />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
