import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowLeft,
    Bell,
    CheckCircle2,
    Copy,
    CreditCard,
    DollarSign,
    Download,
    Edit3,
    Eye,
    EyeOff,
    FileText,
    Globe,
    LayoutGrid,
    ListTree,
    LogOut,
    Menu,
    MessageSquare,
    Package,
    Plus,
    Save,
    Search,
    Send,
    Settings,
    ShieldAlert,
    ShoppingBag,
    Star,
    Tag,
    Trash2,
    Truck,
    Upload,
    UserCheck,
    Users,
    X,
} from 'lucide-react';

const MENU_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'orders', label: 'Orders & Invoice', icon: ShoppingBag },
    { id: 'incomplete', label: 'Incomplete Orders', icon: UserCheck },
    { id: 'products', label: 'Products & Stock', icon: Package },
    { id: 'stock_alerts', label: 'Stock Alerts', icon: AlertTriangle },
    { id: 'header_menus', label: 'Header Menus', icon: ListTree },
    { id: 'categories', label: 'Categories', icon: Tag },
    { id: 'pages', label: 'Pages', icon: FileText },
    { id: 'coupons', label: 'Coupons & Offers', icon: Tag },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare },
    { id: 'customers', label: 'Customers & Roles', icon: Users },
    { id: 'cms', label: 'Website CMS', icon: LayoutGrid },
    { id: 'footer_settings', label: 'Footer Settings', icon: FileText },
    { id: 'shipping', label: 'Shipping & Payment', icon: CreditCard },
    { id: 'pixel', label: 'Pixel & Tracking', icon: Globe },
    { id: 'seo', label: 'SEO & Product Feed', icon: Globe },
    { id: 'courier', label: 'Courier, SMS & WhatsApp', icon: Send },
    { id: 'gateways', label: 'Payment Gateways', icon: CreditCard },
    { id: 'fraud', label: 'Fraud Block & Export', icon: ShieldAlert },
    { id: 'notifications', label: 'Order Notification', icon: Bell },
    { id: 'settings', label: 'Admin Settings', icon: Settings },
];

export default function AdminDashboard({
    stats = {},
    paymentBreakdown = {},
    orders = [],
    incompleteOrders = [],
    products = [],
    categories = [],
    pages = [],
    coupons = [],
    customers = [],
    settings = {},
}) {
    const { auth } = usePage().props;
    const [activeSection, setActiveSection] = useState(() => {
        if (typeof window !== 'undefined') {
            const tab = new URLSearchParams(window.location.search).get('tab');
            if (tab && MENU_ITEMS.some((m) => m.id === tab)) {
                return tab;
            }
        }
        return 'dashboard';
    });

    const selectSection = (id) => {
        setActiveSection(id);
        if (typeof window !== 'undefined') {
            const url = new URL(window.location.href);
            if (id === 'dashboard') {
                url.searchParams.delete('tab');
            } else {
                url.searchParams.set('tab', id);
            }
            window.history.replaceState({}, '', url.toString());
        }
    };
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [toast, setToast] = useState('');

    // Orders filters & bulk actions
    const [incompleteSearch, setIncompleteSearch] = useState('');
    const [orderTab, setOrderTab] = useState('all');
    const [orderSearch, setOrderSearch] = useState('');
    const [orderPaymentFilter, setOrderPaymentFilter] = useState('');
    const [orderDateFilter, setOrderDateFilter] = useState('');
    const [selectedOrders, setSelectedOrders] = useState([]);
    const [bulkAction, setBulkAction] = useState('');
    const [orderPage, setOrderPage] = useState(1);

    // Products filters & new/edit product state
    const [productSearch, setProductSearch] = useState('');
    const [productCatFilter, setProductCatFilter] = useState('');
    const [productStockFilter, setProductStockFilter] = useState('');
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [productBulkAction, setProductBulkAction] = useState('');
    const [productPage, setProductPage] = useState(1);
    const [editingProduct, setEditingProduct] = useState(null);
    const [showAddProduct, setShowAddProduct] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: '',
        description: '',
        short_description: '',
        category: 'honey',
        variants: [{ weight: '500g', price: '', old_price: '', stock: '50' }],
        is_featured: true,
        is_published: true,
        organic_certified: false,
        badge: '',
        main_image: null,
        gallery_images: [],
    });
    const [mainImgPreview, setMainImgPreview] = useState(null);
    const [galleryPreviews, setGalleryPreviews] = useState([]);
    const [addCatSearch, setAddCatSearch] = useState('');

    // Stock alerts
    const [stockTab, setStockTab] = useState('low_or_out');
    const [stockSearch, setStockSearch] = useState('');
    const [stockEdits, setStockEdits] = useState({});

    // Categories form & filters
    const [catSearch, setCatSearch] = useState('');
    const [catPage, setCatPage] = useState(1);
    const [catForm, setCatForm] = useState({
        name: '',
        slug: '',
        parent: '',
        sort_order: '1',
        description: '',
        thumbnail: null,
        is_active: true,
        dropdown_arrow: false,
    });
    const [catThumbPreview, setCatThumbPreview] = useState(null);

    // Pages form
    const [pageForm, setPageForm] = useState({
        title: '',
        slug: '',
        content: '',
        is_published: true,
    });

    // Coupons form
    const [showAddCoupon, setShowAddCoupon] = useState(false);
    const [couponForm, setCouponForm] = useState({
        code: '',
        discount_percent: '10',
        min_order: '500',
    });

    // Header Menus state
    const [headerMenus, setHeaderMenus] = useState(settings.header_menus || []);
    const [newMenu, setNewMenu] = useState({ label: '', url: '/shop?category=' });

    // Settings states
    const [seoForm, setSeoForm] = useState(settings.seo || {});
    const [courierForm, setCourierForm] = useState(settings.courier || {});
    const [gatewaysForm, setGatewaysForm] = useState(settings.gateways || {});
    const [fraudForm, setFraudForm] = useState(settings.fraud || {});
    const [notifForm, setNotifForm] = useState(settings.notifications || {});
    const [brandingForm, setBrandingForm] = useState(settings.branding || {});
    const [cmsForm, setCmsForm] = useState(settings.cms || {});
    const [footerForm, setFooterForm] = useState(settings.footer || {});
    const [shippingForm, setShippingForm] = useState(settings.shipping || {});
    const [zoneModalOpen, setZoneModalOpen] = useState(false);
    const [editingZoneIndex, setEditingZoneIndex] = useState(null);
    const [zoneForm, setZoneForm] = useState({
        id: '',
        name: '',
        code: '',
        rate: 70,
        free_above: 2000,
        estimated_days: '1-2 Days',
        active: true,
    });
    const [pixelForm, setPixelForm] = useState(settings.pixel || {});
    const [showAddUser, setShowAddUser] = useState(false);
    const [userForm, setUserForm] = useState({
        name: '',
        email: '',
        phone: '',
        role: 'customer',
        password: '',
    });
    const [adminForm, setAdminForm] = useState({
        name: auth?.user?.name || 'admin',
        email: auth?.user?.email || 'admin@falaqfood.com',
        phone: auth?.user?.phone || '',
        new_password: '',
        avatar: settings?.admin_profile?.avatar || '',
    });
    const [showAdminPass, setShowAdminPass] = useState(false);
    const [showNotifPass, setShowNotifPass] = useState(false);
    const [revRange, setRevRange] = useState(7);
    const [ordRange, setOrdRange] = useState(7);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const [notifMenuOpen, setNotifMenuOpen] = useState(false);
    const [notifRead, setNotifRead] = useState(false);

    const notify = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(''), 2500);
    };

    const saveSettingGroup = (key, value, label) => {
        router.post(
            '/admin/settings',
            { key, value },
            {
                preserveScroll: true,
                onSuccess: () => notify(`${label} saved successfully!`),
            }
        );
    };

    const activeLabel =
        MENU_ITEMS.find((m) => m.id === activeSection)?.label || 'Dashboard';

    // Filtered Orders
    const filteredOrders = orders.filter((o) => {
        const matchStatus =
            orderTab === 'all'
                ? o.status !== 'trash'
                : orderTab === 'completed'
                  ? o.status === 'delivered'
                  : o.status === orderTab;
        const matchPay = orderPaymentFilter
            ? o.payment_method === orderPaymentFilter
            : true;
        const matchSearch = orderSearch.trim()
            ? o.order_number.toLowerCase().includes(orderSearch.toLowerCase()) ||
              o.phone.toLowerCase().includes(orderSearch.toLowerCase()) ||
              o.customer_name.toLowerCase().includes(orderSearch.toLowerCase())
            : true;
        let matchDate = true;
        if (orderDateFilter && o.created_at) {
            const diffDays =
                (Date.now() - new Date(o.created_at).getTime()) / (1000 * 60 * 60 * 24);
            if (orderDateFilter === 'today') matchDate = diffDays <= 1;
            if (orderDateFilter === '7d') matchDate = diffDays <= 7;
            if (orderDateFilter === '30d') matchDate = diffDays <= 30;
        }
        return matchStatus && matchPay && matchSearch && matchDate;
    });

    const ordersPerPage = 10;
    const totalOrderPages = Math.max(1, Math.ceil(filteredOrders.length / ordersPerPage));
    const safeOrderPage = Math.min(orderPage, totalOrderPages);
    const paginatedOrders = filteredOrders.slice(
        (safeOrderPage - 1) * ordersPerPage,
        safeOrderPage * ordersPerPage
    );

    const handleBulkApply = () => {
        if (!bulkAction || selectedOrders.length === 0) return;
        selectedOrders.forEach((id) => {
            if (bulkAction === 'delete_permanently') {
                router.delete(`/admin/orders/${id}`, { preserveScroll: true });
            } else {
                router.post(
                    `/admin/orders/${id}/status`,
                    { status: bulkAction === 'restore' ? 'processing' : bulkAction },
                    { preserveScroll: true }
                );
            }
        });
        setSelectedOrders([]);
        setBulkAction('');
        notify(
            bulkAction === 'delete_permanently'
                ? 'Orders permanently deleted!'
                : bulkAction === 'restore'
                  ? 'Orders restored!'
                  : 'Bulk action applied!'
        );
    };

    // Filtered Products
    const filteredProducts = products.filter((p) => {
        const matchCat = productCatFilter ? p.category === productCatFilter : true;
        const matchSearch = productSearch.trim()
            ? p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
              p.slug.toLowerCase().includes(productSearch.toLowerCase())
            : true;
        const matchStock =
            productStockFilter === 'in_stock'
                ? p.stock > 0
                : productStockFilter === 'out_of_stock'
                  ? p.stock <= 0
                  : productStockFilter === 'low_stock'
                    ? p.stock > 0 && p.stock <= 5
                    : true;
        return matchCat && matchSearch && matchStock;
    });

    const productsPerPage = 10;
    const totalProductPages = Math.max(1, Math.ceil(filteredProducts.length / productsPerPage));
    const safeProductPage = Math.min(productPage, totalProductPages);
    const paginatedProducts = filteredProducts.slice(
        (safeProductPage - 1) * productsPerPage,
        safeProductPage * productsPerPage
    );

    const handleProductBulkApply = () => {
        if (!productBulkAction || selectedProducts.length === 0) return;
        selectedProducts.forEach((id) => {
            if (productBulkAction === 'delete') {
                router.delete(`/admin/products/${id}`, { preserveScroll: true });
            } else if (productBulkAction === 'toggle_featured') {
                router.post(`/admin/products/${id}/featured`, {}, { preserveScroll: true });
            }
        });
        setSelectedProducts([]);
        setProductBulkAction('');
        notify('Bulk product action applied!');
    };

    // Stock Alert Products
    const stockAlertProducts = products.filter((p) => {
        const matchSearch = stockSearch.trim()
            ? p.name.toLowerCase().includes(stockSearch.toLowerCase())
            : true;
        if (!matchSearch) return false;
        if (stockTab === 'out') return p.stock <= 0;
        if (stockTab === 'low') return p.stock > 0 && p.stock <= 5;
        if (stockTab === 'low_or_out') return p.stock <= 5;
        return true;
    });

    const lowStockCount = products.filter((p) => p.stock <= 5).length;
    const outStockCount = products.filter((p) => p.stock <= 0).length;

    return (
        <div className="flex min-h-screen bg-[#f5f7f6]">
            <Head title={`${activeLabel} - Falaq Food Admin`} />

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}

            {/* Left Dark Green Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#0a2e1a] text-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                {/* Brand Pill */}
                <div className="flex shrink-0 items-center justify-between px-4 py-4">
                    <Link
                        href="/"
                        className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-[#0a2e1a] shadow-xs"
                    >
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#139a4b] text-xs font-extrabold text-white">
                            F
                        </span>
                        <span className="text-sm font-extrabold tracking-tight">
                            FALAQ FOOD
                        </span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className="text-emerald-200 lg:hidden"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Sidebar Navigation */}
                <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    {MENU_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const active = activeSection === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => {
                                    selectSection(item.id);
                                    setSidebarOpen(false);
                                }}
                                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13px] transition ${
                                    active
                                        ? 'bg-[#f2b749] font-bold text-[#0a2e1a] shadow-xs'
                                        : 'font-medium text-emerald-100/85 hover:bg-white/10 hover:text-white'
                                }`}
                            >
                                <Icon className="h-4 w-4 shrink-0" />
                                <span className="flex-1 truncate">{item.label}</span>
                                {item.id === 'orders' && (stats.pending_orders ?? 0) > 0 && (
                                    <span
                                        className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-extrabold ${
                                            active
                                                ? 'bg-[#0a2e1a] text-[#f2b749]'
                                                : 'bg-[#f2b749] text-[#0a2e1a]'
                                        }`}
                                    >
                                        {stats.pending_orders}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </nav>

                {/* Bottom Logout + Live Site */}
                <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-white/10 p-3">
                    <button
                        type="button"
                        onClick={() => router.post('/logout')}
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-red-500/20 px-3 py-2 text-xs font-bold text-red-300 transition hover:bg-red-500 hover:text-white"
                    >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>Logout</span>
                    </button>
                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-emerald-100 transition hover:bg-white/20"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Live Site</span>
                    </a>
                </div>
            </aside>

            {/* Right Main Content */}
            <div className="flex min-w-0 flex-1 flex-col">
                {/* Top Header Bar */}
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200/80 bg-white px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            className="rounded-lg border border-gray-200 p-2 text-gray-600 lg:hidden"
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                        <h1 className="text-lg font-extrabold text-[#0a2e1a] sm:text-xl">
                            {activeLabel}
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        {(() => {
                            const alertLowStock = products.filter((p) => (p.stock ?? 0) <= 5);
                            const alertPendingOrders = orders.filter(
                                (o) => o.status === 'processing'
                            );
                            const totalAlerts =
                                alertLowStock.length + alertPendingOrders.length;
                            return (
                                <div className="relative">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setProfileMenuOpen(false);
                                            setNotifMenuOpen((v) => !v);
                                        }}
                                        className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition hover:border-[#139a4b]"
                                    >
                                        <Bell className="h-4 w-4" />
                                        {!notifRead && totalAlerts > 0 && (
                                            <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                                                {totalAlerts}
                                            </span>
                                        )}
                                    </button>

                                    {notifMenuOpen && (
                                        <>
                                            <div
                                                onClick={() => setNotifMenuOpen(false)}
                                                className="fixed inset-0 z-40"
                                            />
                                            <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">
                                                <div className="flex items-center justify-between bg-[#0a2e1a] px-4 py-3 text-white">
                                                    <span className="flex items-center gap-2 text-xs font-extrabold">
                                                        <Bell className="h-3.5 w-3.5 text-emerald-300" />
                                                        <span>Notifications &amp; Alerts</span>
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => setNotifRead(true)}
                                                        className="text-[11px] font-bold text-emerald-300 transition hover:text-white"
                                                    >
                                                        ✓✓ Mark read
                                                    </button>
                                                </div>

                                                <div className="max-h-72 divide-y divide-gray-100 overflow-y-auto">
                                                    {totalAlerts === 0 ? (
                                                        <p className="px-4 py-6 text-center text-xs text-gray-400">
                                                            All caught up! No new alerts.
                                                        </p>
                                                    ) : (
                                                        <>
                                                            {alertPendingOrders
                                                                .slice(0, 5)
                                                                .map((o) => (
                                                                    <button
                                                                        key={`ord-${o.id}`}
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setNotifMenuOpen(false);
                                                                            selectSection('orders');
                                                                        }}
                                                                        className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-gray-50"
                                                                    >
                                                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-amber-600">
                                                                            <ShoppingBag className="h-4 w-4" />
                                                                        </span>
                                                                        <div className="min-w-0 flex-1">
                                                                            <p className="truncate text-xs font-bold text-gray-800">
                                                                                New Order {o.order_number} — {o.customer_name}
                                                                            </p>
                                                                            <p className="text-[11px] font-bold text-[#139a4b]">
                                                                                ৳{Number(o.total).toLocaleString('en-US')} • Pending confirmation
                                                                            </p>
                                                                        </div>
                                                                    </button>
                                                                ))}
                                                            {alertLowStock
                                                                .slice(0, 6)
                                                                .map((p) => (
                                                                    <button
                                                                        key={`stk-${p.id}`}
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setNotifMenuOpen(false);
                                                                            selectSection('stock_alerts');
                                                                        }}
                                                                        className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-gray-50"
                                                                    >
                                                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-500">
                                                                            <AlertTriangle className="h-4 w-4" />
                                                                        </span>
                                                                        <div className="min-w-0 flex-1">
                                                                            <p className="truncate text-xs font-bold text-gray-800">
                                                                                {p.name}
                                                                            </p>
                                                                            <p className="text-[11px] font-bold text-red-500">
                                                                                {(p.stock ?? 0) <= 0
                                                                                    ? 'Out of stock'
                                                                                    : `Low stock (${p.stock} left)`}
                                                                            </p>
                                                                        </div>
                                                                    </button>
                                                                ))}
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        })()}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setProfileMenuOpen((v) => !v)}
                                className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#0a2e1a] text-xs font-extrabold text-white ring-1 ring-gray-200 transition hover:ring-2 hover:ring-[#139a4b]"
                            >
                                {adminForm.avatar ? (
                                    <img
                                        src={adminForm.avatar}
                                        alt={adminForm.name || 'Admin'}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    (adminForm.name || 'AD').slice(0, 2).toUpperCase()
                                )}
                            </button>

                            {profileMenuOpen && (
                                <>
                                    <div
                                        onClick={() => setProfileMenuOpen(false)}
                                        className="fixed inset-0 z-40"
                                    />
                                    <div className="absolute right-0 z-50 mt-2 w-44 rounded-2xl border border-gray-100 bg-white py-2 shadow-xl">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setProfileMenuOpen(false);
                                                selectSection('settings');
                                            }}
                                            className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-xs font-bold text-gray-800 transition hover:bg-gray-50"
                                        >
                                            <Settings className="h-4 w-4 text-gray-500" />
                                            <span>Admin Settings</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setProfileMenuOpen(false);
                                                router.post('/logout');
                                            }}
                                            className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-xs font-bold text-red-600 transition hover:bg-red-50"
                                        >
                                            <LogOut className="h-4 w-4" />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Toast Notification */}
                {toast && (
                    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#0a2e1a] px-5 py-2.5 text-sm font-bold text-white shadow-xl">
                        <CheckCircle2 className="h-4 w-4 text-[#4ade80]" />
                        <span>{toast}</span>
                    </div>
                )}

                <main className="flex-1 p-4 sm:p-6">
                    {/* 1. DASHBOARD */}
                    {activeSection === 'dashboard' && (
                        <div className="space-y-6">
                            {/* Welcome Banner */}
                            <div className="rounded-2xl bg-gradient-to-r from-[#0a2e1a] to-[#14532d] p-6 text-white shadow-sm">
                                <h2 className="text-2xl font-extrabold">
                                    Welcome back, Falaq Food
                                </h2>
                                <p className="mt-1 text-sm text-emerald-100/90">
                                    Track real-time revenue, orders, stock health, and customize every corner of your store.
                                </p>
                            </div>

                            {/* 8 KPI Cards */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                {[
                                    {
                                        tag: 'Live Revenue',
                                        label: 'Total Revenue',
                                        value: `৳${Number(stats.revenue ?? 0).toLocaleString('en-US')}`,
                                        sub: 'Active & completed sales',
                                        border: 'border-t-[#f2b749]',
                                        iconBg: 'bg-[#f2b749] text-[#0a2e1a]',
                                        icon: DollarSign,
                                    },
                                    {
                                        tag: 'Orders',
                                        label: 'Total Orders',
                                        value: stats.orders ?? 0,
                                        sub: `${stats.pending_orders ?? 0} pending fulfillment`,
                                        border: 'border-t-[#139a4b]',
                                        iconBg: 'bg-[#139a4b] text-white',
                                        icon: ShoppingBag,
                                    },
                                    {
                                        tag: 'Per Order',
                                        label: 'Avg. Order Value',
                                        value: `৳${Number(stats.avg_order ?? 0).toLocaleString('en-US')}`,
                                        sub: 'Average checkout basket',
                                        border: 'border-t-[#0a2e1a]',
                                        iconBg: 'bg-[#0a2e1a] text-white',
                                        icon: CreditCard,
                                    },
                                    {
                                        tag: 'Active Base',
                                        label: 'Total Customers',
                                        value: stats.customers ?? 0,
                                        sub: 'Verified store accounts',
                                        border: 'border-t-purple-500',
                                        iconBg: 'bg-purple-600 text-white',
                                        icon: Users,
                                    },
                                    {
                                        tag: 'Catalog',
                                        label: 'Total Products',
                                        value: stats.products ?? 0,
                                        sub: 'Active catalog items',
                                        border: 'border-t-[#0a2e1a]',
                                        iconBg: 'bg-[#0a2e1a] text-white',
                                        icon: Package,
                                    },
                                    {
                                        tag: 'Taxonomy',
                                        label: 'Categories',
                                        value: stats.categories ?? 0,
                                        sub: 'Organized store groups',
                                        border: 'border-t-emerald-500',
                                        iconBg: 'bg-emerald-600 text-white',
                                        icon: Tag,
                                    },
                                    {
                                        tag: 'Content',
                                        label: 'Blog Posts',
                                        value: stats.blogs ?? 0,
                                        sub: 'Published articles',
                                        border: 'border-t-blue-500',
                                        iconBg: 'bg-blue-600 text-white',
                                        icon: FileText,
                                    },
                                    {
                                        tag: 'Action Needed',
                                        label: 'Pending Orders',
                                        value: stats.pending_orders ?? 0,
                                        sub: 'Need confirmation',
                                        border: 'border-t-rose-500',
                                        iconBg: 'bg-rose-500 text-white',
                                        icon: Bell,
                                    },
                                ].map((kpi) => {
                                    const Icon = kpi.icon;
                                    return (
                                        <div
                                            key={kpi.label}
                                            className={`group cursor-pointer rounded-2xl border border-gray-100 border-t-4 ${kpi.border} bg-white p-5 shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.03] hover:shadow-lg`}
                                        >
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <span className="text-[11px] font-bold text-gray-400">
                                                        {kpi.tag}
                                                    </span>
                                                    <p className="mt-1 text-xs font-semibold text-gray-500">
                                                        {kpi.label}
                                                    </p>
                                                    <p className="mt-1 text-2xl font-extrabold text-gray-900">
                                                        {kpi.value}
                                                    </p>
                                                    <p className="mt-1 text-[11px] text-[#139a4b]">
                                                        ↗ {kpi.sub}
                                                    </p>
                                                </div>
                                                <span
                                                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${kpi.iconBg}`}
                                                >
                                                    <Icon className="h-4 w-4" />
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Breakdown Row */}
                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs">
                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                        Order Status Breakdown (Donut)
                                    </h3>
                                    <p className="text-xs text-gray-400">
                                        Live distribution across fulfillment stages
                                    </p>
                                    {(() => {
                                        const pendingCount = Number(stats.pending_orders ?? 0);
                                        const deliveredCount = Number(stats.delivered_orders ?? 0);
                                        const totalStatus = pendingCount + deliveredCount;
                                        const pendingDeg =
                                            totalStatus > 0
                                                ? Math.round((pendingCount / totalStatus) * 360)
                                                : 360;
                                        return (
                                            <div className="mt-6 flex items-center justify-center gap-8">
                                                <div
                                                    className="relative flex h-32 w-32 items-center justify-center rounded-full"
                                                    style={{
                                                        background: `conic-gradient(#7c3aed 0deg ${pendingDeg}deg, #10b981 ${pendingDeg}deg 360deg)`,
                                                    }}
                                                >
                                                    <div className="h-16 w-16 rounded-full bg-white" />
                                                </div>
                                                <div className="space-y-2.5 text-xs">
                                                    <div className="flex items-center justify-between gap-6">
                                                        <span className="flex items-center gap-2 text-gray-700">
                                                            <span className="h-2.5 w-2.5 rounded-full bg-[#7c3aed]" />
                                                            <span>Pending / Processing</span>
                                                        </span>
                                                        <strong className="text-gray-900">
                                                            {pendingCount}
                                                        </strong>
                                                    </div>
                                                    <div className="flex items-center justify-between gap-6">
                                                        <span className="flex items-center gap-2 text-gray-700">
                                                            <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
                                                            <span>Delivered</span>
                                                        </span>
                                                        <strong className="text-gray-900">
                                                            {deliveredCount}
                                                        </strong>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })()}
                                </div>

                                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs">
                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                        Payment Methods Volume (Bar Chart)
                                    </h3>
                                    <p className="text-xs text-gray-400">
                                        Total BDT collected per payment gateway
                                    </p>
                                    <div className="mt-5 space-y-3.5">
                                        {(() => {
                                            const pmRows = [
                                                { label: 'COD', key: 'cod' },
                                                { label: 'bKash', key: 'bkash' },
                                                { label: 'Nagad', key: 'nagad' },
                                                { label: 'Rocket', key: 'rocket' },
                                            ];
                                            const maxVal = Math.max(
                                                1,
                                                ...pmRows.map((r) => Number(paymentBreakdown[r.key] || 0))
                                            );
                                            return pmRows.map((pm) => {
                                                const val = Number(paymentBreakdown[pm.key] || 0);
                                                const pct =
                                                    val > 0
                                                        ? Math.max(4, Math.round((val / maxVal) * 100))
                                                        : 0;
                                                return (
                                                    <div key={pm.key}>
                                                        <div className="flex justify-between text-xs font-bold text-gray-800">
                                                            <span>{pm.label}</span>
                                                            <span>
                                                                ৳{val.toLocaleString('en-US')}
                                                            </span>
                                                        </div>
                                                        <div className="mt-1.5 h-3.5 w-full overflow-hidden rounded-full bg-gray-100">
                                                            {pct > 0 && (
                                                                <div
                                                                    className="h-full rounded-full bg-[#134e2a] transition-all duration-500"
                                                                    style={{ width: `${pct}%` }}
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            });
                                        })()}
                                    </div>
                                </div>
                            </div>

                            {/* Charts Row: Revenue Overview & Daily Orders */}
                            {(() => {
                                const buildDailySeries = (days) => {
                                    const map = {};
                                    const list = [];
                                    for (let i = days - 1; i >= 0; i--) {
                                        const d = new Date();
                                        d.setDate(d.getDate() - i);
                                        const key = d.toISOString().slice(0, 10);
                                        const label = d.toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                        });
                                        const entry = { key, label, revenue: 0, count: 0 };
                                        map[key] = entry;
                                        list.push(entry);
                                    }
                                    orders.forEach((o) => {
                                        if (o.status === 'trash') return;
                                        const k = (o.created_at || '').slice(0, 10);
                                        if (map[k]) {
                                            map[k].revenue += Number(o.total || 0);
                                            map[k].count += 1;
                                        }
                                    });
                                    return list;
                                };

                                const revSeries = buildDailySeries(revRange);
                                const ordSeries = buildDailySeries(ordRange);
                                const maxRev = Math.max(1, ...revSeries.map((d) => d.revenue));
                                const maxOrd = Math.max(1, ...ordSeries.map((d) => d.count));

                                const W = 420;
                                const H = 140;
                                const padX = 16;
                                const padTop = 18;
                                const padBottom = 14;
                                const plotW = W - padX * 2;
                                const plotH = H - padTop - padBottom;

                                const pts = revSeries.map((d, i) => {
                                    const x =
                                        revSeries.length > 1
                                            ? padX + (i / (revSeries.length - 1)) * plotW
                                            : W / 2;
                                    const y =
                                        padTop + plotH - (d.revenue / maxRev) * plotH;
                                    return { x, y, ...d };
                                });

                                let linePath = '';
                                let areaPath = '';
                                if (pts.length > 0) {
                                    linePath = `M ${pts[0].x} ${pts[0].y}`;
                                    for (let i = 1; i < pts.length; i++) {
                                        const prev = pts[i - 1];
                                        const curr = pts[i];
                                        const cx = (prev.x + curr.x) / 2;
                                        linePath += ` C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`;
                                    }
                                    areaPath = `${linePath} L ${pts[pts.length - 1].x} ${padTop + plotH} L ${pts[0].x} ${padTop + plotH} Z`;
                                }

                                return (
                                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                                        {/* Revenue Overview */}
                                        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs">
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                                        Revenue Overview (Last {revRange} Days)
                                                    </h3>
                                                    <p className="text-xs text-gray-400">
                                                        Daily net revenue performance in BDT
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1 text-[11px] font-bold">
                                                    {[7, 14, 30].map((r) => (
                                                        <button
                                                            key={r}
                                                            type="button"
                                                            onClick={() => setRevRange(r)}
                                                            className={`rounded-md px-2 py-0.5 transition ${
                                                                revRange === r
                                                                    ? 'bg-[#0a2e1a] text-white'
                                                                    : 'text-gray-600 hover:text-[#0a2e1a]'
                                                            }`}
                                                        >
                                                            {r}D
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="mt-4">
                                                <svg
                                                    viewBox={`0 0 ${W} ${H}`}
                                                    className="h-40 w-full overflow-visible"
                                                >
                                                    <defs>
                                                        <linearGradient
                                                            id="revAreaGrad"
                                                            x1="0"
                                                            y1="0"
                                                            x2="0"
                                                            y2="1"
                                                        >
                                                            <stop
                                                                offset="0%"
                                                                stopColor="#144d2a"
                                                                stopOpacity="0.22"
                                                            />
                                                            <stop
                                                                offset="100%"
                                                                stopColor="#144d2a"
                                                                stopOpacity="0"
                                                            />
                                                        </linearGradient>
                                                    </defs>
                                                    {areaPath && (
                                                        <path
                                                            d={areaPath}
                                                            fill="url(#revAreaGrad)"
                                                        />
                                                    )}
                                                    {linePath && (
                                                        <path
                                                            d={linePath}
                                                            fill="none"
                                                            stroke="#144d2a"
                                                            strokeWidth="2.5"
                                                            strokeLinecap="round"
                                                        />
                                                    )}
                                                    {pts.map((p) => (
                                                        <g key={p.key}>
                                                            <circle
                                                                cx={p.x}
                                                                cy={p.y}
                                                                r={p.revenue > 0 ? 4.5 : 3}
                                                                fill="#eab308"
                                                                stroke="#fff"
                                                                strokeWidth="1.5"
                                                            >
                                                                <title>
                                                                    {p.label}: ৳
                                                                    {p.revenue.toLocaleString(
                                                                        'en-US'
                                                                    )}
                                                                </title>
                                                            </circle>
                                                        </g>
                                                    ))}
                                                </svg>
                                            </div>
                                        </div>

                                        {/* Daily Orders */}
                                        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs">
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                                        Daily Orders (Last {ordRange} Days)
                                                    </h3>
                                                    <p className="text-xs text-gray-400">
                                                        Order volume per day
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1 text-[11px] font-bold">
                                                    {[7, 14, 30].map((r) => (
                                                        <button
                                                            key={r}
                                                            type="button"
                                                            onClick={() => setOrdRange(r)}
                                                            className={`rounded-md px-2 py-0.5 transition ${
                                                                ordRange === r
                                                                    ? 'bg-[#0a2e1a] text-white'
                                                                    : 'text-gray-600 hover:text-[#0a2e1a]'
                                                            }`}
                                                        >
                                                            {r}D
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="mt-4 flex h-40 items-end justify-between gap-2 border-b border-gray-100 px-2 pt-4">
                                                {ordSeries.map((d) => {
                                                    const barPct =
                                                        d.count > 0
                                                            ? Math.max(
                                                                  18,
                                                                  Math.round(
                                                                      (d.count / maxOrd) * 100
                                                                  )
                                                              )
                                                            : 0;
                                                    return (
                                                        <div
                                                            key={d.key}
                                                            title={`${d.label}: ${d.count} order(s)`}
                                                            className="flex h-full flex-1 flex-col items-center justify-end"
                                                        >
                                                            {barPct > 0 ? (
                                                                <div
                                                                    className="w-full max-w-[18px] rounded-t-md bg-[#144d2a] transition-all duration-300 hover:bg-[#139a4b]"
                                                                    style={{
                                                                        height: `${barPct}%`,
                                                                    }}
                                                                />
                                                            ) : (
                                                                <div className="h-[2px] w-full max-w-[18px] rounded bg-gray-200" />
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}

                            {/* Bottom Alerts & Recent Orders */}
                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs">
                                    <div className="mb-3 flex items-center justify-between">
                                        <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#0a2e1a]">
                                            <AlertTriangle className="h-4 w-4 text-amber-500" />
                                            <span>Low Stock Alerts (&le; 5)</span>
                                        </h3>
                                        <button
                                            type="button"
                                            onClick={() => selectSection('stock_alerts')}
                                            className="text-xs font-bold text-[#0a2e1a] hover:text-[#139a4b]"
                                        >
                                            See All →
                                        </button>
                                    </div>
                                    {lowStockCount === 0 ? (
                                        <p className="py-6 text-center text-xs text-gray-400">
                                            All products have healthy stock levels!
                                        </p>
                                    ) : (
                                        <div className="space-y-2">
                                            {products
                                                .filter((p) => p.stock <= 5)
                                                .slice(0, 4)
                                                .map((p) => (
                                                    <div
                                                        key={p.id}
                                                        className="flex items-center justify-between rounded-xl bg-red-50/70 px-3.5 py-2.5 text-xs"
                                                    >
                                                        <span className="truncate font-semibold text-gray-800">
                                                            {p.name}
                                                        </span>
                                                        <span className="shrink-0 font-bold text-red-600">
                                                            {p.stock <= 0 ? 'Out of Stock' : `${p.stock} left`}
                                                        </span>
                                                    </div>
                                                ))}
                                        </div>
                                    )}
                                </div>

                                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs">
                                    <div className="mb-3 flex items-center justify-between">
                                        <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#0a2e1a]">
                                            <ShoppingBag className="h-4 w-4 text-[#139a4b]" />
                                            <span>Recent Orders</span>
                                        </h3>
                                        <button
                                            type="button"
                                            onClick={() => selectSection('orders')}
                                            className="text-xs font-bold text-[#0a2e1a] hover:text-[#139a4b]"
                                        >
                                            View All →
                                        </button>
                                    </div>
                                    {orders.length === 0 ? (
                                        <p className="py-6 text-center text-xs text-gray-400">
                                            No orders placed yet.
                                        </p>
                                    ) : (
                                        <div className="space-y-2.5">
                                            {orders.slice(0, 4).map((o) => (
                                                <div
                                                    key={o.id}
                                                    className="flex items-center justify-between rounded-xl bg-[#f9fafb] px-3.5 py-2.5 text-xs"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#134e2a] text-xs font-extrabold text-white">
                                                            {(o.customer_name || 'G')
                                                                .charAt(0)
                                                                .toUpperCase()}
                                                        </span>
                                                        <div>
                                                            <p className="font-bold text-[#0a2e1a]">
                                                                {o.order_number}
                                                            </p>
                                                            <p className="text-[11px] text-gray-500">
                                                                {o.customer_name}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <span className="rounded-md bg-purple-50 px-2 py-0.5 text-[10px] font-bold capitalize text-purple-600">
                                                            {o.status}
                                                        </span>
                                                        <span className="font-extrabold text-[#0a2e1a]">
                                                            ৳{Number(o.total).toLocaleString('en-US')}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 2. ORDERS & INVOICE */}
                    {activeSection === 'orders' && (
                        <div className="space-y-4">
                            {/* Title + Export CSV */}
                            <div className="flex flex-wrap items-center gap-3">
                                <h2 className="text-2xl font-extrabold text-[#0a2e1a]">
                                    Orders
                                </h2>
                                <a
                                    href="/admin/export/orders"
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 shadow-2xs hover:border-[#139a4b]"
                                >
                                    <Download className="h-3.5 w-3.5" />
                                    <span>Export CSV</span>
                                </a>
                            </div>

                            {/* Status Tabs + Search Orders */}
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                    {[
                                        { id: 'all', label: `All (${orders.filter((o) => o.status !== 'trash').length})` },
                                        {
                                            id: 'processing',
                                            label: `Processing (${orders.filter((o) => o.status === 'processing').length})`,
                                        },
                                        {
                                            id: 'confirmed',
                                            label: `Confirmed (${orders.filter((o) => o.status === 'confirmed').length})`,
                                        },
                                        {
                                            id: 'completed',
                                            label: `Completed (${orders.filter((o) => o.status === 'delivered').length})`,
                                        },
                                        {
                                            id: 'cancelled',
                                            label: `Cancelled (${orders.filter((o) => o.status === 'cancelled').length})`,
                                        },
                                        {
                                            id: 'trash',
                                            label: `Trash (${orders.filter((o) => o.status === 'trash').length})`,
                                        },
                                    ].map((t, idx, arr) => (
                                        <React.Fragment key={t.id}>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setOrderTab(t.id);
                                                    setOrderPage(1);
                                                }}
                                                className={
                                                    orderTab === t.id
                                                        ? 'font-extrabold text-[#0a2e1a] underline underline-offset-4'
                                                        : 'font-medium text-gray-500 hover:text-[#139a4b]'
                                                }
                                            >
                                                {t.label}
                                            </button>
                                            {idx < arr.length - 1 && (
                                                <span className="text-gray-300">|</span>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        value={orderSearch}
                                        onChange={(e) => {
                                            setOrderSearch(e.target.value);
                                            setOrderPage(1);
                                        }}
                                        placeholder="Search order # or phone..."
                                        className="h-9 w-48 rounded-lg border border-gray-300 bg-white px-3 text-xs outline-none focus:border-[#139a4b] sm:w-56"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setOrderPage(1)}
                                        className="h-9 rounded-lg border border-[#0a2e1a] bg-white px-4 text-xs font-bold text-[#0a2e1a] transition hover:bg-[#0a2e1a] hover:text-white"
                                    >
                                        Search orders
                                    </button>
                                </div>
                            </div>

                            {/* Bulk Actions + Date + Payment Filter + Item Count */}
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap items-center gap-2">
                                    <select
                                        value={bulkAction}
                                        onChange={(e) => setBulkAction(e.target.value)}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs font-medium text-gray-700 outline-none"
                                    >
                                        <option value="">Bulk actions</option>
                                        {orderTab === 'trash' ? (
                                            <>
                                                <option value="restore">Restore</option>
                                                <option value="delete_permanently">
                                                    Delete Permanently
                                                </option>
                                            </>
                                        ) : (
                                            <>
                                                <option value="processing">Mark Processing</option>
                                                <option value="confirmed">Mark Confirmed</option>
                                                <option value="shipped">Mark Shipped</option>
                                                <option value="delivered">Mark Completed</option>
                                                <option value="cancelled">Mark Cancelled</option>
                                                <option value="trash">Move to Trash</option>
                                            </>
                                        )}
                                    </select>
                                    <button
                                        type="button"
                                        onClick={handleBulkApply}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3.5 text-xs font-bold text-gray-700 hover:border-[#139a4b]"
                                    >
                                        Apply
                                    </button>

                                    <select
                                        value={orderDateFilter}
                                        onChange={(e) => {
                                            setOrderDateFilter(e.target.value);
                                            setOrderPage(1);
                                        }}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs font-medium text-gray-700 outline-none"
                                    >
                                        <option value="">All dates</option>
                                        <option value="today">Today</option>
                                        <option value="7d">Last 7 days</option>
                                        <option value="30d">Last 30 days</option>
                                    </select>

                                    <select
                                        value={orderPaymentFilter}
                                        onChange={(e) => {
                                            setOrderPaymentFilter(e.target.value);
                                            setOrderPage(1);
                                        }}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs font-medium text-gray-700 outline-none"
                                    >
                                        <option value="">All payment methods</option>
                                        <option value="cod">Cash on Delivery</option>
                                        <option value="bkash">bKash</option>
                                        <option value="nagad">Nagad</option>
                                        <option value="rocket">Rocket</option>
                                        <option value="card">Card</option>
                                    </select>

                                    <button
                                        type="button"
                                        onClick={() => setOrderPage(1)}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3.5 text-xs font-bold text-gray-700 hover:border-[#139a4b]"
                                    >
                                        Filter
                                    </button>
                                </div>

                                <span className="text-xs font-medium text-gray-500">
                                    {filteredOrders.length} items
                                </span>
                            </div>

                            {/* Orders Table with Header & Footer Rows */}
                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xs">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="border-b border-gray-200 bg-[#f9fafb] text-xs font-bold text-gray-600">
                                            <tr>
                                                <th className="w-10 px-4 py-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={
                                                            paginatedOrders.length > 0 &&
                                                            selectedOrders.length === paginatedOrders.length
                                                        }
                                                        onChange={(e) =>
                                                            setSelectedOrders(
                                                                e.target.checked
                                                                    ? paginatedOrders.map((o) => o.id)
                                                                    : []
                                                            )
                                                        }
                                                        className="h-4 w-4 rounded border-gray-300 accent-[#139a4b]"
                                                    />
                                                </th>
                                                <th className="px-4 py-3">Order</th>
                                                <th className="px-4 py-3">Date</th>
                                                <th className="px-4 py-3">Status</th>
                                                <th className="px-4 py-3">Total</th>
                                                <th className="px-4 py-3">Payment</th>
                                                <th className="px-4 py-3 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {paginatedOrders.length === 0 ? (
                                                <tr>
                                                    <td
                                                        colSpan={7}
                                                        className="py-14 text-center text-xs text-gray-400"
                                                    >
                                                        No orders found.
                                                    </td>
                                                </tr>
                                            ) : (
                                                paginatedOrders.map((o) => {
                                                    const paymentLabels = {
                                                        cod: 'ক্যাশ অন ডেলিভারি',
                                                        bkash: 'বিকাশ',
                                                        nagad: 'নগদ',
                                                        rocket: 'রকেট',
                                                        card: 'কার্ড',
                                                    };
                                                    const statusBadge = {
                                                        processing: {
                                                            label: 'Processing',
                                                            cls: 'bg-emerald-50 text-[#0e7c3b] border-emerald-200',
                                                        },
                                                        confirmed: {
                                                            label: 'Confirmed',
                                                            cls: 'bg-blue-50 text-blue-700 border-blue-200',
                                                        },
                                                        shipped: {
                                                            label: 'Shipped',
                                                            cls: 'bg-purple-50 text-purple-700 border-purple-200',
                                                        },
                                                        delivered: {
                                                            label: 'Completed',
                                                            cls: 'bg-emerald-100 text-[#0a2e1a] border-emerald-300',
                                                        },
                                                        cancelled: {
                                                            label: 'Cancelled',
                                                            cls: 'bg-red-50 text-red-600 border-red-200',
                                                        },
                                                    }[o.status] || {
                                                        label: o.status,
                                                        cls: 'bg-gray-100 text-gray-700 border-gray-200',
                                                    };

                                                    return (
                                                        <tr key={o.id} className="hover:bg-gray-50">
                                                            <td className="px-4 py-3.5">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={selectedOrders.includes(o.id)}
                                                                    onChange={(e) =>
                                                                        setSelectedOrders((prev) =>
                                                                            e.target.checked
                                                                                ? [...prev, o.id]
                                                                                : prev.filter((id) => id !== o.id)
                                                                        )
                                                                    }
                                                                    className="h-4 w-4 rounded border-gray-300 accent-[#139a4b]"
                                                                />
                                                            </td>
                                                            <td className="px-4 py-3.5">
                                                                <div className="flex items-center justify-between gap-4">
                                                                    <span className="font-bold text-[#0a2e1a]">
                                                                        {o.order_number} {o.customer_name}
                                                                    </span>
                                                                    <Link
                                                                        href={`/order-success/${o.id}`}
                                                                        title="View Order Details"
                                                                        className="text-gray-400 transition hover:text-[#139a4b]"
                                                                    >
                                                                        <Eye className="h-4 w-4" />
                                                                    </Link>
                                                                </div>
                                                            </td>
                                                            <td className="px-4 py-3.5 text-xs text-gray-500">
                                                                {o.created_at
                                                                    ? new Date(o.created_at).toLocaleDateString(
                                                                          'bn-BD',
                                                                          {
                                                                              day: 'numeric',
                                                                              month: 'long',
                                                                              year: 'numeric',
                                                                          }
                                                                      )
                                                                    : ''}
                                                            </td>
                                                            <td className="px-4 py-3.5">
                                                                <select
                                                                    value={o.status}
                                                                    onChange={(e) =>
                                                                        router.post(
                                                                            `/admin/orders/${o.id}/status`,
                                                                            { status: e.target.value },
                                                                            {
                                                                                preserveScroll: true,
                                                                                onSuccess: () =>
                                                                                    notify('Order status updated!'),
                                                                            }
                                                                        )
                                                                    }
                                                                    className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold outline-none ${statusBadge.cls}`}
                                                                >
                                                                    <option value="processing">Processing</option>
                                                                    <option value="confirmed">Confirmed</option>
                                                                    <option value="shipped">Shipped</option>
                                                                    <option value="delivered">Completed</option>
                                                                    <option value="cancelled">Cancelled</option>
                                                                </select>
                                                            </td>
                                                            <td className="px-4 py-3.5 font-extrabold text-[#0a2e1a]">
                                                                ৳{Number(o.total).toLocaleString('en-US')}
                                                            </td>
                                                            <td className="px-4 py-3.5 text-xs text-gray-700">
                                                                <span className="font-medium">
                                                                    {paymentLabels[o.payment_method] || o.payment_method}
                                                                </span>
                                                                {o.transaction_id && (
                                                                    <p className="text-[11px] text-gray-400">
                                                                        Trx: {o.transaction_id}
                                                                    </p>
                                                                )}
                                                                {o.payment_screenshot && (
                                                                    <a
                                                                        href={`/storage/${o.payment_screenshot}`}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="ml-1 font-semibold text-[#139a4b] underline"
                                                                    >
                                                                        (SS)
                                                                    </a>
                                                                )}
                                                            </td>
                                                            <td className="px-4 py-3.5 text-right">
                                                                <div className="inline-flex items-center gap-2.5">
                                                                    <Link
                                                                        href={`/order-success/${o.id}`}
                                                                        className="text-xs font-bold text-[#0a2e1a] hover:text-[#139a4b]"
                                                                    >
                                                                        View
                                                                    </Link>
                                                                    <button
                                                                        type="button"
                                                                        title="Confirm / Ship Order"
                                                                        onClick={() =>
                                                                            router.post(
                                                                                `/admin/orders/${o.id}/status`,
                                                                                {
                                                                                    status:
                                                                                        o.status === 'processing'
                                                                                            ? 'confirmed'
                                                                                            : 'shipped',
                                                                                },
                                                                                {
                                                                                    preserveScroll: true,
                                                                                    onSuccess: () =>
                                                                                        notify('Order updated!'),
                                                                                }
                                                                            )
                                                                        }
                                                                        className="text-[#139a4b] transition hover:scale-110"
                                                                    >
                                                                        <Truck className="h-4 w-4" />
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        title={o.status === 'trash' ? 'Delete Permanently' : 'Move to Trash'}
                                                                        onClick={() => {
                                                                            if (o.status === 'trash') {
                                                                                router.delete(`/admin/orders/${o.id}`, {
                                                                                    preserveScroll: true,
                                                                                    onSuccess: () =>
                                                                                        notify('Order permanently deleted!'),
                                                                                });
                                                                            } else {
                                                                                router.post(
                                                                                    `/admin/orders/${o.id}/status`,
                                                                                    { status: 'trash' },
                                                                                    {
                                                                                        preserveScroll: true,
                                                                                        onSuccess: () =>
                                                                                            notify('Moved to Trash!'),
                                                                                    }
                                                                                );
                                                                            }
                                                                        }}
                                                                        className="text-red-500 transition hover:scale-110"
                                                                    >
                                                                        <Trash2 className="h-4 w-4" />
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            )}
                                        </tbody>
                                        <tfoot className="border-t border-gray-200 bg-[#f9fafb] text-xs font-bold text-gray-600">
                                            <tr>
                                                <th className="w-10 px-4 py-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={
                                                            paginatedOrders.length > 0 &&
                                                            selectedOrders.length === paginatedOrders.length
                                                        }
                                                        onChange={(e) =>
                                                            setSelectedOrders(
                                                                e.target.checked
                                                                    ? paginatedOrders.map((o) => o.id)
                                                                    : []
                                                            )
                                                        }
                                                        className="h-4 w-4 rounded border-gray-300 accent-[#139a4b]"
                                                    />
                                                </th>
                                                <th className="px-4 py-3">Order</th>
                                                <th className="px-4 py-3">Date</th>
                                                <th className="px-4 py-3">Status</th>
                                                <th className="px-4 py-3">Total</th>
                                                <th className="px-4 py-3">Payment</th>
                                                <th className="px-4 py-3 text-right">Actions</th>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>

                            {/* Bottom Bulk Actions + Pagination */}
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <select
                                        value={bulkAction}
                                        onChange={(e) => setBulkAction(e.target.value)}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs font-medium text-gray-700 outline-none"
                                    >
                                        <option value="">Bulk actions</option>
                                        {orderTab === 'trash' ? (
                                            <>
                                                <option value="restore">Restore</option>
                                                <option value="delete_permanently">
                                                    Delete Permanently
                                                </option>
                                            </>
                                        ) : (
                                            <>
                                                <option value="processing">Mark Processing</option>
                                                <option value="confirmed">Mark Confirmed</option>
                                                <option value="shipped">Mark Shipped</option>
                                                <option value="delivered">Mark Completed</option>
                                                <option value="cancelled">Mark Cancelled</option>
                                                <option value="trash">Move to Trash</option>
                                            </>
                                        )}
                                    </select>
                                    <button
                                        type="button"
                                        onClick={handleBulkApply}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3.5 text-xs font-bold text-gray-700 hover:border-[#139a4b]"
                                    >
                                        Apply
                                    </button>
                                </div>

                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <span>{filteredOrders.length} items (10 per page)</span>
                                    <button
                                        type="button"
                                        disabled={safeOrderPage <= 1}
                                        onClick={() => setOrderPage((p) => Math.max(1, p - 1))}
                                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white disabled:opacity-40"
                                    >
                                        ‹
                                    </button>
                                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0a2e1a] font-bold text-white">
                                        {safeOrderPage}
                                    </span>
                                    <button
                                        type="button"
                                        disabled={safeOrderPage >= totalOrderPages}
                                        onClick={() =>
                                            setOrderPage((p) => Math.min(totalOrderPages, p + 1))
                                        }
                                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white disabled:opacity-40"
                                    >
                                        ›
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 3. INCOMPLETE ORDERS */}
                    {activeSection === 'incomplete' && (
                        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-lg font-extrabold text-[#0a2e1a]">
                                        Incomplete Orders (Abandoned Checkouts)
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        Customers who entered their phone/name on checkout but left before placing the order.
                                    </p>
                                </div>

                                <input
                                    type="text"
                                    value={incompleteSearch}
                                    onChange={(e) => setIncompleteSearch(e.target.value)}
                                    placeholder="Search phone, name, address..."
                                    className="h-9 w-full rounded-xl border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b] sm:w-64"
                                />
                            </div>

                            <div className="mt-5 overflow-x-auto rounded-xl border border-gray-100">
                                <table className="w-full text-left text-sm">
                                    <thead className="border-b border-gray-100 bg-[#f9fafb] text-xs font-bold uppercase text-gray-500">
                                        <tr>
                                            <th className="px-4 py-3">#</th>
                                            <th className="px-4 py-3">Customer &amp; Phone</th>
                                            <th className="px-4 py-3">Address</th>
                                            <th className="px-4 py-3">Cart Items</th>
                                            <th className="px-4 py-3">Subtotal</th>
                                            <th className="px-4 py-3">Time</th>
                                            <th className="px-4 py-3">Status</th>
                                            <th className="px-4 py-3 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {incompleteOrders.filter((inc) =>
                                            incompleteSearch.trim()
                                                ? (inc.customer_name || '')
                                                      .toLowerCase()
                                                      .includes(incompleteSearch.toLowerCase()) ||
                                                  (inc.phone || '')
                                                      .toLowerCase()
                                                      .includes(incompleteSearch.toLowerCase()) ||
                                                  (inc.address || '')
                                                      .toLowerCase()
                                                      .includes(incompleteSearch.toLowerCase())
                                                : true
                                        ).length === 0 ? (
                                            <tr>
                                                <td
                                                    colSpan={8}
                                                    className="py-14 text-center text-xs text-gray-400"
                                                >
                                                    No incomplete checkouts found.
                                                </td>
                                            </tr>
                                        ) : (
                                            incompleteOrders
                                                .filter((inc) =>
                                                    incompleteSearch.trim()
                                                        ? (inc.customer_name || '')
                                                              .toLowerCase()
                                                              .includes(incompleteSearch.toLowerCase()) ||
                                                          (inc.phone || '')
                                                              .toLowerCase()
                                                              .includes(incompleteSearch.toLowerCase()) ||
                                                          (inc.address || '')
                                                              .toLowerCase()
                                                              .includes(incompleteSearch.toLowerCase())
                                                        : true
                                                )
                                                .map((inc, idx) => (
                                                    <tr key={inc.id} className="hover:bg-gray-50">
                                                        <td className="px-4 py-3 text-xs text-gray-400">
                                                            {idx + 1}
                                                        </td>
                                                        <td className="px-4 py-3">
                                                            <p className="font-bold text-[#0a2e1a]">
                                                                {inc.customer_name || 'Guest'}
                                                            </p>
                                                            <p className="text-xs font-semibold text-[#139a4b]">
                                                                {inc.phone || 'No phone'}
                                                            </p>
                                                        </td>
                                                        <td className="px-4 py-3 text-xs text-gray-600">
                                                            {inc.address || '—'}
                                                        </td>
                                                        <td className="px-4 py-3 text-xs text-gray-600">
                                                            {(inc.items || []).map((i, k) => (
                                                                <div key={k}>
                                                                    {i.name} × {i.qty}
                                                                </div>
                                                            ))}
                                                        </td>
                                                        <td className="px-4 py-3 font-extrabold text-[#0a2e1a]">
                                                            ৳{Number(inc.subtotal || 0).toLocaleString('en-US')}
                                                        </td>
                                                        <td className="px-4 py-3 text-xs text-gray-400">
                                                            {inc.updated_at
                                                                ? new Date(inc.updated_at).toLocaleTimeString([], {
                                                                      hour: '2-digit',
                                                                      minute: '2-digit',
                                                                  })
                                                                : ''}
                                                        </td>
                                                        <td className="px-4 py-3">
                                                            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700">
                                                                Abandoned
                                                            </span>
                                                        </td>
                                                        <td className="px-4 py-3 text-right">
                                                            <div className="inline-flex items-center gap-2">
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        router.post(
                                                                            `/admin/incomplete-orders/${inc.id}/convert`,
                                                                            {},
                                                                            {
                                                                                preserveScroll: true,
                                                                                onSuccess: () =>
                                                                                    notify('Converted to Order!'),
                                                                            }
                                                                        )
                                                                    }
                                                                    className="rounded-lg bg-[#139a4b] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#0e7c3b]"
                                                                >
                                                                    Convert
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        router.delete(
                                                                            `/admin/incomplete-orders/${inc.id}`,
                                                                            {
                                                                                preserveScroll: true,
                                                                                onSuccess: () =>
                                                                                    notify('Deleted!'),
                                                                            }
                                                                        )
                                                                    }
                                                                    className="text-red-500 hover:text-red-700"
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* 4. PRODUCTS & STOCK */}
                    {activeSection === 'products' && showAddProduct && (
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const firstVar = newProduct.variants[0] || {};
                                const totalStock = newProduct.variants.reduce(
                                    (s, v) => s + Number(v.stock || 0),
                                    0
                                );
                                router.post(
                                    '/admin/products',
                                    {
                                        name: newProduct.name,
                                        short_description: newProduct.short_description,
                                        description: newProduct.description,
                                        category: newProduct.category,
                                        price: firstVar.price || 1,
                                        old_price: firstVar.old_price || '',
                                        stock: totalStock,
                                        is_featured: newProduct.is_featured ? 1 : 0,
                                        main_image: newProduct.main_image,
                                        gallery_images: newProduct.gallery_images,
                                    },
                                    {
                                        forceFormData: true,
                                        preserveScroll: true,
                                        onSuccess: () => {
                                            setShowAddProduct(false);
                                            setMainImgPreview(null);
                                            setGalleryPreviews([]);
                                            setNewProduct({
                                                name: '',
                                                description: '',
                                                short_description: '',
                                                category: 'honey',
                                                variants: [
                                                    {
                                                        weight: '500g',
                                                        price: '',
                                                        old_price: '',
                                                        stock: '50',
                                                    },
                                                ],
                                                is_featured: true,
                                                is_published: true,
                                                organic_certified: false,
                                                badge: '',
                                                main_image: null,
                                                gallery_images: [],
                                            });
                                            notify('Product published!');
                                        },
                                    }
                                );
                            }}
                            className="space-y-5"
                        >
                            {/* Top Bar */}
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowAddProduct(false)}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-1.5 text-xs font-bold text-gray-700 hover:border-[#139a4b]"
                                >
                                    <span>← Back to Products</span>
                                </button>
                                <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                    Add new product
                                </h2>
                            </div>

                            {/* 2-Column Add Product Layout */}
                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                                {/* Left 8 Cols */}
                                <div className="space-y-5 lg:col-span-8">
                                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                        <label className="mb-2 block text-xs font-bold text-gray-800">
                                            Product name *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={newProduct.name}
                                            onChange={(e) =>
                                                setNewProduct({ ...newProduct, name: e.target.value })
                                            }
                                            placeholder="Product name (English / বাংলা)"
                                            className="h-10 w-full rounded-xl border border-gray-200 px-3.5 text-sm outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                        <label className="mb-2 block text-xs font-bold text-gray-800">
                                            Product description
                                        </label>
                                        <textarea
                                            rows={5}
                                            value={newProduct.description}
                                            onChange={(e) =>
                                                setNewProduct({
                                                    ...newProduct,
                                                    description: e.target.value,
                                                })
                                            }
                                            placeholder="Write full product description..."
                                            className="w-full rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                        <label className="mb-2 block text-xs font-bold text-gray-800">
                                            Product short description
                                        </label>
                                        <textarea
                                            rows={3}
                                            value={newProduct.short_description}
                                            onChange={(e) =>
                                                setNewProduct({
                                                    ...newProduct,
                                                    short_description: e.target.value,
                                                })
                                            }
                                            placeholder="Short summary shown below title..."
                                            className="w-full rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                        <div className="mb-4 flex items-center justify-between">
                                            <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                                Product data — Pricing, SKU &amp; Stock Variants
                                            </h3>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setNewProduct({
                                                        ...newProduct,
                                                        variants: [
                                                            ...newProduct.variants,
                                                            {
                                                                weight: '',
                                                                price: '',
                                                                old_price: '',
                                                                stock: '50',
                                                            },
                                                        ],
                                                    })
                                                }
                                                className="rounded-lg bg-[#e8f5ee] px-3 py-1 text-xs font-bold text-[#139a4b] transition hover:bg-[#139a4b] hover:text-white"
                                            >
                                                + Add variant
                                            </button>
                                        </div>

                                        <div className="space-y-3">
                                            {newProduct.variants.map((variant, vIdx) => (
                                                <div
                                                    key={vIdx}
                                                    className="grid grid-cols-2 items-end gap-3 rounded-xl border border-gray-100 bg-[#f9fafb] p-3 sm:grid-cols-12"
                                                >
                                                    <div className="sm:col-span-3">
                                                        <label className="mb-1 block text-[11px] font-bold text-gray-600">
                                                            Weight / Size *
                                                        </label>
                                                        <input
                                                            type="text"
                                                            required
                                                            value={variant.weight}
                                                            onChange={(e) => {
                                                                const updated = [...newProduct.variants];
                                                                updated[vIdx] = {
                                                                    ...updated[vIdx],
                                                                    weight: e.target.value,
                                                                };
                                                                setNewProduct({
                                                                    ...newProduct,
                                                                    variants: updated,
                                                                });
                                                            }}
                                                            placeholder="500g / 1kg"
                                                            className="h-9 w-full rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                                        />
                                                    </div>
                                                    <div className="sm:col-span-3">
                                                        <label className="mb-1 block text-[11px] font-bold text-gray-600">
                                                            Sale Price (৳) *
                                                        </label>
                                                        <input
                                                            type="number"
                                                            required
                                                            value={variant.price}
                                                            onChange={(e) => {
                                                                const updated = [...newProduct.variants];
                                                                updated[vIdx] = {
                                                                    ...updated[vIdx],
                                                                    price: e.target.value,
                                                                };
                                                                setNewProduct({
                                                                    ...newProduct,
                                                                    variants: updated,
                                                                });
                                                            }}
                                                            placeholder="450"
                                                            className="h-9 w-full rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                                        />
                                                    </div>
                                                    <div className="sm:col-span-3">
                                                        <label className="mb-1 block text-[11px] font-bold text-gray-600">
                                                            Regular Price (৳)
                                                        </label>
                                                        <input
                                                            type="number"
                                                            value={variant.old_price}
                                                            onChange={(e) => {
                                                                const updated = [...newProduct.variants];
                                                                updated[vIdx] = {
                                                                    ...updated[vIdx],
                                                                    old_price: e.target.value,
                                                                };
                                                                setNewProduct({
                                                                    ...newProduct,
                                                                    variants: updated,
                                                                });
                                                            }}
                                                            placeholder="Old ৳"
                                                            className="h-9 w-full rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                                        />
                                                    </div>
                                                    <div className="flex items-end gap-2 sm:col-span-3">
                                                        <div className="flex-1">
                                                            <label className="mb-1 block text-[11px] font-bold text-gray-600">
                                                                Stock Qty *
                                                            </label>
                                                            <input
                                                                type="number"
                                                                required
                                                                value={variant.stock}
                                                                onChange={(e) => {
                                                                    const updated = [
                                                                        ...newProduct.variants,
                                                                    ];
                                                                    updated[vIdx] = {
                                                                        ...updated[vIdx],
                                                                        stock: e.target.value,
                                                                    };
                                                                    setNewProduct({
                                                                        ...newProduct,
                                                                        variants: updated,
                                                                    });
                                                                }}
                                                                placeholder="50"
                                                                className="h-9 w-full rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                                            />
                                                        </div>
                                                        {newProduct.variants.length > 1 && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setNewProduct({
                                                                        ...newProduct,
                                                                        variants: newProduct.variants.filter(
                                                                            (_, idx) => idx !== vIdx
                                                                        ),
                                                                    })
                                                                }
                                                                title="Remove variant"
                                                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-white text-red-500 hover:bg-red-50"
                                                            >
                                                                <Trash2 className="h-3.5 w-3.5" />
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Right 4 Cols */}
                                <div className="space-y-5 lg:col-span-4">
                                    {/* Publish Card */}
                                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                        <h3 className="border-b border-gray-100 pb-2.5 text-sm font-extrabold text-[#0a2e1a]">
                                            Publish
                                        </h3>
                                        <div className="mt-3 space-y-2.5 text-xs font-medium text-gray-700">
                                            <label className="flex cursor-pointer items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    checked={newProduct.is_published}
                                                    onChange={(e) =>
                                                        setNewProduct({
                                                            ...newProduct,
                                                            is_published: e.target.checked,
                                                        })
                                                    }
                                                    className="h-4 w-4 accent-[#0a2e1a]"
                                                />
                                                <span>Published (Visible on Store)</span>
                                            </label>
                                            <label className="flex cursor-pointer items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    checked={newProduct.is_featured}
                                                    onChange={(e) =>
                                                        setNewProduct({
                                                            ...newProduct,
                                                            is_featured: e.target.checked,
                                                        })
                                                    }
                                                    className="h-4 w-4 accent-[#0a2e1a]"
                                                />
                                                <span>Featured (Top Selling ★)</span>
                                            </label>
                                            <label className="flex cursor-pointer items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    checked={newProduct.organic_certified}
                                                    onChange={(e) =>
                                                        setNewProduct({
                                                            ...newProduct,
                                                            organic_certified: e.target.checked,
                                                        })
                                                    }
                                                    className="h-4 w-4 accent-[#0a2e1a]"
                                                />
                                                <span>Organic Certified</span>
                                            </label>
                                        </div>

                                        <div className="mt-4">
                                            <label className="mb-1 block text-[11px] font-bold text-gray-600">
                                                Badge (e.g. Best Selling, Offer)
                                            </label>
                                            <input
                                                type="text"
                                                value={newProduct.badge}
                                                onChange={(e) =>
                                                    setNewProduct({
                                                        ...newProduct,
                                                        badge: e.target.value,
                                                    })
                                                }
                                                className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                            />
                                        </div>

                                        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                                            <button
                                                type="button"
                                                onClick={() => setShowAddProduct(false)}
                                                className="text-xs font-bold text-red-500 hover:underline"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="rounded-lg bg-[#0a2e1a] px-5 py-2 text-xs font-bold text-white hover:bg-[#139a4b]"
                                            >
                                                Publish
                                            </button>
                                        </div>
                                    </div>

                                    {/* Categories Card */}
                                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                        <div className="mb-3 flex items-center justify-between">
                                            <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                                Categories &amp; Menu Pages *
                                            </h3>
                                            <span className="text-[11px] text-gray-400">
                                                1 selected
                                            </span>
                                        </div>
                                        <input
                                            type="text"
                                            value={addCatSearch}
                                            onChange={(e) => setAddCatSearch(e.target.value)}
                                            placeholder="Search category..."
                                            className="mb-3 h-8 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                        />
                                        <div className="max-h-48 space-y-2 overflow-y-auto pr-1 text-xs">
                                            {categories
                                                .filter((c) =>
                                                    c.name
                                                        .toLowerCase()
                                                        .includes(addCatSearch.toLowerCase())
                                                )
                                                .map((c) => (
                                                    <label
                                                        key={c.slug}
                                                        className="flex cursor-pointer items-center justify-between"
                                                    >
                                                        <span className="flex items-center gap-2 font-medium text-gray-700">
                                                            <input
                                                                type="radio"
                                                                name="add_prod_cat"
                                                                checked={newProduct.category === c.slug}
                                                                onChange={() =>
                                                                    setNewProduct({
                                                                        ...newProduct,
                                                                        category: c.slug,
                                                                    })
                                                                }
                                                                className="h-4 w-4 accent-[#0a2e1a]"
                                                            />
                                                            <span>{c.name}</span>
                                                        </span>
                                                        <span className="text-[10px] text-gray-400">
                                                            Category
                                                        </span>
                                                    </label>
                                                ))}
                                        </div>
                                    </div>

                                    {/* Product Image (Main) */}
                                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                        <h3 className="mb-3 text-sm font-extrabold text-[#0a2e1a]">
                                            Product image (Main)
                                        </h3>
                                        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50/70 p-4 text-center">
                                            {mainImgPreview ? (
                                                <img
                                                    src={mainImgPreview}
                                                    alt="Preview"
                                                    className="h-28 w-28 rounded-lg object-contain"
                                                />
                                            ) : (
                                                <>
                                                    <Upload className="mb-2 h-6 w-6 text-gray-400" />
                                                    <p className="text-[11px] text-gray-400">
                                                        Click Upload Image below
                                                    </p>
                                                </>
                                            )}
                                        </div>
                                        <label className="mt-3 flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-white text-xs font-bold text-gray-700 hover:border-[#139a4b]">
                                            <Upload className="h-3.5 w-3.5" />
                                            <span>Upload Image</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0] || null;
                                                    setNewProduct({
                                                        ...newProduct,
                                                        main_image: file,
                                                    });
                                                    setMainImgPreview(
                                                        file ? URL.createObjectURL(file) : null
                                                    );
                                                }}
                                                className="hidden"
                                            />
                                        </label>
                                    </div>

                                    {/* Product Gallery */}
                                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                        <h3 className="mb-2 text-sm font-extrabold text-[#0a2e1a]">
                                            Product gallery ({galleryPreviews.length} images)
                                        </h3>
                                        {galleryPreviews.length > 0 && (
                                            <div className="mb-3 grid grid-cols-4 gap-2">
                                                {galleryPreviews.map((src, i) => (
                                                    <img
                                                        key={i}
                                                        src={src}
                                                        alt=""
                                                        className="h-14 w-full rounded-lg border object-cover"
                                                    />
                                                ))}
                                            </div>
                                        )}
                                        <label className="inline-block cursor-pointer text-xs font-bold text-[#139a4b] hover:underline">
                                            + Add product gallery images (select multiple)
                                            <input
                                                type="file"
                                                multiple
                                                accept="image/*"
                                                onChange={(e) => {
                                                    const files = Array.from(e.target.files || []);
                                                    setNewProduct({
                                                        ...newProduct,
                                                        gallery_images: files,
                                                    });
                                                    setGalleryPreviews(
                                                        files.map((f) => URL.createObjectURL(f))
                                                    );
                                                }}
                                                className="hidden"
                                            />
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </form>
                    )}

                    {activeSection === 'products' && !showAddProduct && (
                        <div className="space-y-4">
                            {/* Title + Add new product + Export */}
                            <div className="flex flex-wrap items-center gap-3">
                                <h2 className="text-2xl font-extrabold text-[#0a2e1a]">
                                    Products
                                </h2>
                                <button
                                    type="button"
                                    onClick={() => setShowAddProduct((p) => !p)}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0a2e1a] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                >
                                    <span>Add new product</span>
                                </button>
                                <a
                                    href="/admin/export/products"
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 shadow-2xs hover:border-[#139a4b]"
                                >
                                    <Download className="h-3.5 w-3.5" />
                                    <span>Export</span>
                                </a>
                            </div>

                            {/* Status Links + Search Products */}
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2 text-xs">
                                    <span className="font-extrabold text-[#0a2e1a]">
                                        All ({products.length})
                                    </span>
                                    <span className="text-gray-300">|</span>
                                    <span className="font-medium text-gray-500">
                                        Published ({products.length})
                                    </span>
                                    <span className="text-gray-300">|</span>
                                    <span className="font-medium text-gray-500">Draft (0)</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        value={productSearch}
                                        onChange={(e) => {
                                            setProductSearch(e.target.value);
                                            setProductPage(1);
                                        }}
                                        placeholder="Search products..."
                                        className="h-9 w-48 rounded-lg border border-gray-300 bg-white px-3 text-xs outline-none focus:border-[#139a4b] sm:w-56"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setProductPage(1)}
                                        className="h-9 rounded-lg border border-[#0a2e1a] bg-white px-4 text-xs font-bold text-[#0a2e1a] transition hover:bg-[#0a2e1a] hover:text-white"
                                    >
                                        Search products
                                    </button>
                                </div>
                            </div>

                            {/* Bulk Actions + Category + Stock Filter + Pagination */}
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap items-center gap-2">
                                    <select
                                        value={productBulkAction}
                                        onChange={(e) => setProductBulkAction(e.target.value)}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs font-medium text-gray-700 outline-none"
                                    >
                                        <option value="">Bulk actions</option>
                                        <option value="toggle_featured">Toggle Featured</option>
                                        <option value="delete">Delete Selected</option>
                                    </select>
                                    <button
                                        type="button"
                                        onClick={handleProductBulkApply}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3.5 text-xs font-bold text-gray-700 hover:border-[#139a4b]"
                                    >
                                        Apply
                                    </button>

                                    <select
                                        value={productCatFilter}
                                        onChange={(e) => {
                                            setProductCatFilter(e.target.value);
                                            setProductPage(1);
                                        }}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs font-medium text-gray-700 outline-none"
                                    >
                                        <option value="">Select a category</option>
                                        {categories.map((c) => (
                                            <option key={c.slug} value={c.slug}>
                                                {c.name}
                                            </option>
                                        ))}
                                    </select>

                                    <select
                                        value={productStockFilter}
                                        onChange={(e) => {
                                            setProductStockFilter(e.target.value);
                                            setProductPage(1);
                                        }}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs font-medium text-gray-700 outline-none"
                                    >
                                        <option value="">Filter by stock status</option>
                                        <option value="in_stock">In stock</option>
                                        <option value="low_stock">Low stock (≤ 5)</option>
                                        <option value="out_of_stock">Out of stock</option>
                                    </select>

                                    <button
                                        type="button"
                                        onClick={() => setProductPage(1)}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3.5 text-xs font-bold text-gray-700 hover:border-[#139a4b]"
                                    >
                                        Filter
                                    </button>
                                </div>

                                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                    <span>{filteredProducts.length} items (10 per page)</span>
                                    <button
                                        type="button"
                                        disabled={safeProductPage <= 1}
                                        onClick={() => setProductPage(1)}
                                        className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white disabled:opacity-40"
                                    >
                                        «
                                    </button>
                                    <button
                                        type="button"
                                        disabled={safeProductPage <= 1}
                                        onClick={() => setProductPage((p) => Math.max(1, p - 1))}
                                        className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white disabled:opacity-40"
                                    >
                                        ‹
                                    </button>
                                    <span>Page</span>
                                    <span className="flex h-7 w-7 items-center justify-center rounded bg-[#0a2e1a] font-bold text-white">
                                        {safeProductPage}
                                    </span>
                                    <span>of {totalProductPages}</span>
                                    <button
                                        type="button"
                                        disabled={safeProductPage >= totalProductPages}
                                        onClick={() =>
                                            setProductPage((p) => Math.min(totalProductPages, p + 1))
                                        }
                                        className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white disabled:opacity-40"
                                    >
                                        ›
                                    </button>
                                    <button
                                        type="button"
                                        disabled={safeProductPage >= totalProductPages}
                                        onClick={() => setProductPage(totalProductPages)}
                                        className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white disabled:opacity-40"
                                    >
                                        »
                                    </button>
                                </div>
                            </div>

                            {/* Add New Product Inline Form */}
                            {showAddProduct && (
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        router.post('/admin/products', newProduct, {
                                            preserveScroll: true,
                                            onSuccess: () => {
                                                setShowAddProduct(false);
                                                setNewProduct({
                                                    name: '',
                                                    category: 'honey',
                                                    price: '',
                                                    old_price: '',
                                                    stock: '50',
                                                    image: '/images/products/honey-jar.svg',
                                                });
                                                notify('New product added!');
                                            },
                                        });
                                    }}
                                    className="grid grid-cols-1 gap-3 rounded-xl border border-emerald-200 bg-white p-4 shadow-xs sm:grid-cols-6"
                                >
                                    <input
                                        type="text"
                                        required
                                        placeholder="Product Name"
                                        value={newProduct.name}
                                        onChange={(e) =>
                                            setNewProduct({ ...newProduct, name: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 px-3 text-xs sm:col-span-2"
                                    />
                                    <select
                                        value={newProduct.category}
                                        onChange={(e) =>
                                            setNewProduct({ ...newProduct, category: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 px-2 text-xs"
                                    >
                                        {categories.map((c) => (
                                            <option key={c.slug} value={c.slug}>
                                                {c.name}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="number"
                                        required
                                        placeholder="Price (৳)"
                                        value={newProduct.price}
                                        onChange={(e) =>
                                            setNewProduct({ ...newProduct, price: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 px-3 text-xs"
                                    />
                                    <input
                                        type="number"
                                        placeholder="Old Price"
                                        value={newProduct.old_price}
                                        onChange={(e) =>
                                            setNewProduct({ ...newProduct, old_price: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 px-3 text-xs"
                                    />
                                    <button
                                        type="submit"
                                        className="h-9 rounded-lg bg-[#139a4b] text-xs font-bold text-white hover:bg-[#0e7c3b]"
                                    >
                                        Save Product
                                    </button>
                                </form>
                            )}

                            {/* Edit Product Inline Form */}
                            {editingProduct && (
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        router.post(`/admin/products/${editingProduct.id}`, editingProduct, {
                                            preserveScroll: true,
                                            onSuccess: () => {
                                                setEditingProduct(null);
                                                notify('Product updated!');
                                            },
                                        });
                                    }}
                                    className="grid grid-cols-1 gap-3 rounded-xl border border-amber-300 bg-amber-50/40 p-4 shadow-xs sm:grid-cols-7"
                                >
                                    <input
                                        type="text"
                                        required
                                        value={editingProduct.name}
                                        onChange={(e) =>
                                            setEditingProduct({ ...editingProduct, name: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-xs sm:col-span-2"
                                    />
                                    <select
                                        value={editingProduct.category}
                                        onChange={(e) =>
                                            setEditingProduct({
                                                ...editingProduct,
                                                category: e.target.value,
                                            })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 bg-white px-2 text-xs"
                                    >
                                        {categories.map((c) => (
                                            <option key={c.slug} value={c.slug}>
                                                {c.name}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="number"
                                        required
                                        placeholder="Price"
                                        value={editingProduct.price}
                                        onChange={(e) =>
                                            setEditingProduct({ ...editingProduct, price: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                    />
                                    <input
                                        type="number"
                                        placeholder="Old Price"
                                        value={editingProduct.old_price || ''}
                                        onChange={(e) =>
                                            setEditingProduct({
                                                ...editingProduct,
                                                old_price: e.target.value,
                                            })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                    />
                                    <input
                                        type="number"
                                        required
                                        placeholder="Stock"
                                        value={editingProduct.stock}
                                        onChange={(e) =>
                                            setEditingProduct({ ...editingProduct, stock: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                    />
                                    <div className="flex gap-1.5">
                                        <button
                                            type="submit"
                                            className="h-9 flex-1 rounded-lg bg-[#0a2e1a] text-xs font-bold text-white"
                                        >
                                            Update
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setEditingProduct(null)}
                                            className="h-9 rounded-lg border border-gray-300 bg-white px-2.5 text-xs font-bold"
                                        >
                                            ×
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* Products Table */}
                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xs">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="border-b border-gray-200 bg-[#f9fafb] text-xs font-bold text-gray-600">
                                            <tr>
                                                <th className="w-10 px-4 py-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={
                                                            paginatedProducts.length > 0 &&
                                                            selectedProducts.length === paginatedProducts.length
                                                        }
                                                        onChange={(e) =>
                                                            setSelectedProducts(
                                                                e.target.checked
                                                                    ? paginatedProducts.map((p) => p.id)
                                                                    : []
                                                            )
                                                        }
                                                        className="h-4 w-4 rounded border-gray-300 accent-[#139a4b]"
                                                    />
                                                </th>
                                                <th className="px-4 py-3">Image</th>
                                                <th className="px-4 py-3">Name</th>
                                                <th className="px-4 py-3">SKU</th>
                                                <th className="px-4 py-3">Stock</th>
                                                <th className="px-4 py-3">Price</th>
                                                <th className="px-4 py-3">Categories</th>
                                                <th className="px-4 py-3 text-center">Featured</th>
                                                <th className="px-4 py-3">Date</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {paginatedProducts.map((p) => {
                                                const sku = `FF-${p.slug
                                                    .replace(/[^a-zA-Z0-9]/g, '')
                                                    .slice(0, 8)
                                                    .toUpperCase()}`;
                                                return (
                                                    <tr key={p.id} className="hover:bg-gray-50">
                                                        <td className="px-4 py-3">
                                                            <input
                                                                type="checkbox"
                                                                checked={selectedProducts.includes(p.id)}
                                                                onChange={(e) =>
                                                                    setSelectedProducts((prev) =>
                                                                        e.target.checked
                                                                            ? [...prev, p.id]
                                                                            : prev.filter((id) => id !== p.id)
                                                                    )
                                                                }
                                                                className="h-4 w-4 rounded border-gray-300 accent-[#139a4b]"
                                                            />
                                                        </td>
                                                        <td className="px-4 py-3">
                                                            <img
                                                                src={p.image}
                                                                alt={p.name}
                                                                className="h-11 w-11 rounded-lg border border-gray-100 bg-white object-contain p-0.5"
                                                            />
                                                        </td>
                                                        <td className="px-4 py-3">
                                                            <p className="font-bold text-[#0a2e1a]">
                                                                {p.name}
                                                            </p>
                                                            <div className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold">
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        setEditingProduct({
                                                                            id: p.id,
                                                                            name: p.name,
                                                                            category: p.category,
                                                                            price: p.price,
                                                                            old_price: p.old_price || '',
                                                                            stock: p.stock,
                                                                        })
                                                                    }
                                                                    className="text-gray-600 hover:text-[#139a4b]"
                                                                >
                                                                    Edit
                                                                </button>
                                                                <span className="text-gray-300">|</span>
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        router.delete(`/admin/products/${p.id}`, {
                                                                            preserveScroll: true,
                                                                            onSuccess: () =>
                                                                                notify('Product deleted!'),
                                                                        })
                                                                    }
                                                                    className="text-red-500 hover:underline"
                                                                >
                                                                    Delete
                                                                </button>
                                                                <span className="text-gray-300">|</span>
                                                                <Link
                                                                    href={`/product/${p.slug}`}
                                                                    target="_blank"
                                                                    className="text-gray-600 hover:text-[#139a4b]"
                                                                >
                                                                    View
                                                                </Link>
                                                            </div>
                                                        </td>
                                                        <td className="px-4 py-3 text-xs font-medium text-gray-500">
                                                            {sku}
                                                        </td>
                                                        <td className="px-4 py-3">
                                                            <p
                                                                className={`text-xs font-bold ${
                                                                    p.stock <= 0
                                                                        ? 'text-red-500'
                                                                        : 'text-[#139a4b]'
                                                                }`}
                                                            >
                                                                {p.stock <= 0
                                                                    ? 'Out of stock (0)'
                                                                    : `In stock (${p.stock})`}
                                                            </p>
                                                            <div className="mt-1 flex items-center gap-1">
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        router.post(
                                                                            `/admin/products/${p.id}/stock`,
                                                                            {
                                                                                stock: Math.max(0, p.stock - 5),
                                                                            },
                                                                            { preserveScroll: true }
                                                                        )
                                                                    }
                                                                    className="rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[10px] font-bold text-gray-600 hover:border-[#139a4b]"
                                                                >
                                                                    -5
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        router.post(
                                                                            `/admin/products/${p.id}/stock`,
                                                                            { stock: p.stock + 5 },
                                                                            { preserveScroll: true }
                                                                        )
                                                                    }
                                                                    className="rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[10px] font-bold text-gray-600 hover:border-[#139a4b]"
                                                                >
                                                                    +5
                                                                </button>
                                                            </div>
                                                        </td>
                                                        <td className="px-4 py-3 text-xs">
                                                            {p.old_price && (
                                                                <p className="text-gray-400 line-through">
                                                                    ৳{p.old_price}
                                                                </p>
                                                            )}
                                                            <p className="text-sm font-extrabold text-[#0a2e1a]">
                                                                ৳{p.price}
                                                            </p>
                                                        </td>
                                                        <td className="px-4 py-3 text-xs font-medium capitalize text-gray-700">
                                                            {p.category.replace('-', ' ')}
                                                        </td>
                                                        <td className="px-4 py-3 text-center">
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    router.post(
                                                                        `/admin/products/${p.id}/featured`,
                                                                        {},
                                                                        { preserveScroll: true }
                                                                    )
                                                                }
                                                                title="Toggle Featured"
                                                                className="inline-flex items-center justify-center"
                                                            >
                                                                <Star
                                                                    className={`h-4 w-4 transition ${
                                                                        p.is_featured
                                                                            ? 'fill-[#f2b749] text-[#f2b749]'
                                                                            : 'text-gray-300 hover:text-[#f2b749]'
                                                                    }`}
                                                                />
                                                            </button>
                                                        </td>
                                                        <td className="px-4 py-3 text-xs text-gray-500">
                                                            Published
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                        <tfoot className="border-t border-gray-200 bg-[#f9fafb] text-xs font-bold text-gray-600">
                                            <tr>
                                                <th className="w-10 px-4 py-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={
                                                            paginatedProducts.length > 0 &&
                                                            selectedProducts.length === paginatedProducts.length
                                                        }
                                                        onChange={(e) =>
                                                            setSelectedProducts(
                                                                e.target.checked
                                                                    ? paginatedProducts.map((p) => p.id)
                                                                    : []
                                                            )
                                                        }
                                                        className="h-4 w-4 rounded border-gray-300 accent-[#139a4b]"
                                                    />
                                                </th>
                                                <th className="px-4 py-3">Image</th>
                                                <th className="px-4 py-3">Name</th>
                                                <th className="px-4 py-3">SKU</th>
                                                <th className="px-4 py-3">Stock</th>
                                                <th className="px-4 py-3">Price</th>
                                                <th className="px-4 py-3">Categories</th>
                                                <th className="px-4 py-3 text-center">Featured</th>
                                                <th className="px-4 py-3">Date</th>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>

                            {/* Bottom Bulk Actions + Pagination */}
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <select
                                        value={productBulkAction}
                                        onChange={(e) => setProductBulkAction(e.target.value)}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs font-medium text-gray-700 outline-none"
                                    >
                                        <option value="">Bulk actions</option>
                                        <option value="toggle_featured">Toggle Featured</option>
                                        <option value="delete">Delete Selected</option>
                                    </select>
                                    <button
                                        type="button"
                                        onClick={handleProductBulkApply}
                                        className="h-9 rounded-lg border border-gray-300 bg-white px-3.5 text-xs font-bold text-gray-700 hover:border-[#139a4b]"
                                    >
                                        Apply
                                    </button>
                                </div>

                                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                    <span>{filteredProducts.length} items (10 per page)</span>
                                    <button
                                        type="button"
                                        disabled={safeProductPage <= 1}
                                        onClick={() => setProductPage(1)}
                                        className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white disabled:opacity-40"
                                    >
                                        «
                                    </button>
                                    <button
                                        type="button"
                                        disabled={safeProductPage <= 1}
                                        onClick={() => setProductPage((p) => Math.max(1, p - 1))}
                                        className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white disabled:opacity-40"
                                    >
                                        ‹
                                    </button>
                                    <span>Page</span>
                                    <span className="flex h-7 w-7 items-center justify-center rounded bg-[#0a2e1a] font-bold text-white">
                                        {safeProductPage}
                                    </span>
                                    <span>of {totalProductPages}</span>
                                    <button
                                        type="button"
                                        disabled={safeProductPage >= totalProductPages}
                                        onClick={() =>
                                            setProductPage((p) => Math.min(totalProductPages, p + 1))
                                        }
                                        className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white disabled:opacity-40"
                                    >
                                        ›
                                    </button>
                                    <button
                                        type="button"
                                        disabled={safeProductPage >= totalProductPages}
                                        onClick={() => setProductPage(totalProductPages)}
                                        className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 bg-white disabled:opacity-40"
                                    >
                                        »
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 5. STOCK ALERTS */}
                    {activeSection === 'stock_alerts' && (
                        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs">
                            <h2 className="text-lg font-extrabold text-[#0a2e1a]">
                                ⚠ Stock Alerts &amp; Inventory
                            </h2>
                            <p className="text-xs text-gray-500">
                                View stockout &amp; low-stock products (≤ 5) and update stock quantities directly.
                            </p>

                            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap gap-2">
                                    {[
                                        { id: 'low_or_out', label: `Low & Stockout (${lowStockCount})` },
                                        { id: 'out', label: `Stockout Only (${outStockCount})` },
                                        { id: 'low', label: `Low Stock 1-5 (${lowStockCount - outStockCount})` },
                                        { id: 'all', label: 'All Products' },
                                    ].map((t) => (
                                        <button
                                            key={t.id}
                                            type="button"
                                            onClick={() => setStockTab(t.id)}
                                            className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                                                stockTab === t.id
                                                    ? 'bg-[#0a2e1a] text-white'
                                                    : 'border border-gray-200 text-gray-600'
                                            }`}
                                        >
                                            {t.label}
                                        </button>
                                    ))}
                                </div>

                                <input
                                    type="text"
                                    value={stockSearch}
                                    onChange={(e) => setStockSearch(e.target.value)}
                                    placeholder="Search product..."
                                    className="h-9 rounded-xl border border-gray-200 px-3 text-xs"
                                />
                            </div>

                            <div className="mt-5 overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="border-b border-gray-100 bg-[#f7fbf9] text-xs font-bold text-gray-500">
                                        <tr>
                                            <th className="px-4 py-3">#</th>
                                            <th className="px-4 py-3">Product</th>
                                            <th className="px-4 py-3">Stock Status</th>
                                            <th className="px-4 py-3">Update Stock</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {stockAlertProducts.map((p, idx) => (
                                            <tr key={p.id}>
                                                <td className="px-4 py-3 text-xs text-gray-400">
                                                    {idx + 1}
                                                </td>
                                                <td className="px-4 py-3 font-semibold text-gray-800">
                                                    {p.name}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span
                                                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                                            p.stock <= 0
                                                                ? 'bg-red-50 text-red-600'
                                                                : p.stock <= 5
                                                                  ? 'bg-amber-50 text-amber-600'
                                                                  : 'bg-emerald-50 text-[#139a4b]'
                                                        }`}
                                                    >
                                                        {p.stock <= 0
                                                            ? 'Stockout (0)'
                                                            : `In Stock (${p.stock})`}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            type="number"
                                                            min="0"
                                                            value={
                                                                stockEdits[p.id] !== undefined
                                                                    ? stockEdits[p.id]
                                                                    : p.stock
                                                            }
                                                            onChange={(e) =>
                                                                setStockEdits({
                                                                    ...stockEdits,
                                                                    [p.id]: e.target.value,
                                                                })
                                                            }
                                                            className="h-8 w-20 rounded-lg border border-gray-200 px-2 text-xs font-bold"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                router.post(
                                                                    `/admin/products/${p.id}/stock`,
                                                                    {
                                                                        stock: Number(
                                                                            stockEdits[p.id] ?? p.stock
                                                                        ),
                                                                    },
                                                                    {
                                                                        preserveScroll: true,
                                                                        onSuccess: () =>
                                                                            notify('Stock updated!'),
                                                                    }
                                                                )
                                                            }
                                                            className="h-8 rounded-lg bg-[#0a2e1a] px-3 text-xs font-bold text-white hover:bg-[#139a4b]"
                                                        >
                                                            Save
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* 6. HEADER MENUS */}
                    {activeSection === 'header_menus' && (
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs lg:col-span-4">
                                <h3 className="text-base font-extrabold text-[#0a2e1a]">
                                    Add menu item
                                </h3>
                                <div className="mt-4 space-y-3">
                                    <input
                                        type="text"
                                        placeholder="Menu Label (e.g. Organic Honey)"
                                        value={newMenu.label}
                                        onChange={(e) =>
                                            setNewMenu({ ...newMenu, label: e.target.value })
                                        }
                                        className="h-10 w-full rounded-xl border border-gray-200 px-3 text-sm"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Link URL"
                                        value={newMenu.url}
                                        onChange={(e) =>
                                            setNewMenu({ ...newMenu, url: e.target.value })
                                        }
                                        className="h-10 w-full rounded-xl border border-gray-200 px-3 text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (!newMenu.label.trim()) return;
                                            const next = [
                                                ...headerMenus,
                                                { ...newMenu, active: true },
                                            ];
                                            setHeaderMenus(next);
                                            setNewMenu({ label: '', url: '/shop?category=' });
                                            saveSettingGroup('header_menus', next, 'Header menus');
                                        }}
                                        className="w-full rounded-xl bg-[#0a2e1a] py-2.5 text-sm font-bold text-white hover:bg-[#139a4b]"
                                    >
                                        + Add to Menu
                                    </button>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs lg:col-span-8">
                                <table className="w-full text-left text-sm">
                                    <thead className="border-b border-gray-100 text-xs font-bold text-gray-500">
                                        <tr>
                                            <th className="py-2">Order</th>
                                            <th className="py-2">Menu Label</th>
                                            <th className="py-2">Link URL</th>
                                            <th className="py-2">Status</th>
                                            <th className="py-2">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {headerMenus.map((m, idx) => (
                                            <tr key={idx}>
                                                <td className="py-3 text-xs text-gray-400">
                                                    #{idx + 1}
                                                </td>
                                                <td className="py-3 font-bold text-gray-800">
                                                    {m.label}
                                                </td>
                                                <td className="py-3 text-xs text-gray-500">
                                                    {m.url}
                                                </td>
                                                <td className="py-3">
                                                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#139a4b]">
                                                        Active
                                                    </span>
                                                </td>
                                                <td className="py-3">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const next = headerMenus.filter(
                                                                (_, i) => i !== idx
                                                            );
                                                            setHeaderMenus(next);
                                                            saveSettingGroup(
                                                                'header_menus',
                                                                next,
                                                                'Header menus'
                                                            );
                                                        }}
                                                        className="text-red-500 hover:text-red-700"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* 7. CATEGORIES */}
                    {activeSection === 'categories' && (
                        <div className="space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                        Product categories
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        Product categories for your store can be managed here. You can add, edit, or organize hierarchy.
                                    </p>
                                </div>

                                <input
                                    type="text"
                                    value={catSearch}
                                    onChange={(e) => {
                                        setCatSearch(e.target.value);
                                        setCatPage(1);
                                    }}
                                    placeholder="Search categories..."
                                    className="h-9 w-full rounded-xl border border-gray-200 bg-white px-3.5 text-xs outline-none focus:border-[#139a4b] sm:w-64"
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                                {/* Left: Add / Edit Category Form */}
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        router.post('/admin/categories', catForm, {
                                            preserveScroll: true,
                                            onSuccess: () => {
                                                setCatForm({
                                                    name: '',
                                                    slug: '',
                                                    parent: '',
                                                    sort_order: '1',
                                                    description: '',
                                                    is_active: true,
                                                    dropdown_arrow: false,
                                                });
                                                notify('Category saved!');
                                            },
                                        });
                                    }}
                                    className="space-y-3.5 rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs lg:col-span-4"
                                >
                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                        Add new category
                                    </h3>

                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Name *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={catForm.name}
                                            onChange={(e) =>
                                                setCatForm({ ...catForm, name: e.target.value })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Slug
                                        </label>
                                        <input
                                            type="text"
                                            value={catForm.slug}
                                            onChange={(e) =>
                                                setCatForm({ ...catForm, slug: e.target.value })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="mb-1 block text-xs font-bold text-gray-700">
                                                Parent category
                                            </label>
                                            <select
                                                value={catForm.parent || ''}
                                                onChange={(e) =>
                                                    setCatForm({ ...catForm, parent: e.target.value })
                                                }
                                                className="h-9 w-full rounded-lg border border-gray-200 bg-white px-2 text-xs outline-none"
                                            >
                                                <option value="">None (Top level)</option>
                                                {categories.map((c) => (
                                                    <option key={c.id} value={c.slug}>
                                                        {c.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="mb-1 block text-xs font-bold text-gray-700">
                                                Sort order
                                            </label>
                                            <input
                                                type="number"
                                                min="1"
                                                value={catForm.sort_order}
                                                onChange={(e) =>
                                                    setCatForm({
                                                        ...catForm,
                                                        sort_order: e.target.value,
                                                    })
                                                }
                                                className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Description
                                        </label>
                                        <textarea
                                            rows={3}
                                            value={catForm.description}
                                            onChange={(e) =>
                                                setCatForm({
                                                    ...catForm,
                                                    description: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-200 p-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-700">
                                            Thumbnail
                                        </label>
                                        <div className="flex items-center gap-3">
                                            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-bold text-gray-700 hover:border-[#139a4b]">
                                                <Upload className="h-3.5 w-3.5" />
                                                <span>Upload Thumbnail</span>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0] || null;
                                                        setCatForm({ ...catForm, thumbnail: file });
                                                        setCatThumbPreview(
                                                            file ? URL.createObjectURL(file) : null
                                                        );
                                                    }}
                                                    className="hidden"
                                                />
                                            </label>
                                            {catThumbPreview && (
                                                <img
                                                    src={catThumbPreview}
                                                    alt="Thumbnail preview"
                                                    className="h-9 w-9 rounded-lg border object-cover"
                                                />
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 text-xs font-medium text-gray-700">
                                        <label className="flex cursor-pointer items-center gap-1.5">
                                            <input
                                                type="checkbox"
                                                checked={catForm.is_active}
                                                onChange={(e) =>
                                                    setCatForm({
                                                        ...catForm,
                                                        is_active: e.target.checked,
                                                    })
                                                }
                                                className="h-4 w-4 accent-[#0a2e1a]"
                                            />
                                            <span>Active</span>
                                        </label>
                                        <label className="flex cursor-pointer items-center gap-1.5">
                                            <input
                                                type="checkbox"
                                                checked={catForm.dropdown_arrow}
                                                onChange={(e) =>
                                                    setCatForm({
                                                        ...catForm,
                                                        dropdown_arrow: e.target.checked,
                                                    })
                                                }
                                                className="h-4 w-4 accent-[#0a2e1a]"
                                            />
                                            <span>Dropdown arrow</span>
                                        </label>
                                    </div>

                                    <button
                                        type="submit"
                                        className="rounded-lg bg-[#0a2e1a] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                    >
                                        Add new category
                                    </button>
                                </form>

                                {/* Right: Categories Table */}
                                {(() => {
                                    const filteredCats = categories.filter((c) =>
                                        catSearch.trim()
                                            ? c.name.toLowerCase().includes(catSearch.toLowerCase()) ||
                                              c.slug.toLowerCase().includes(catSearch.toLowerCase())
                                            : true
                                    );
                                    const perPage = 10;
                                    const totalPages = Math.max(
                                        1,
                                        Math.ceil(filteredCats.length / perPage)
                                    );
                                    const safePage = Math.min(catPage, totalPages);
                                    const pagedCats = filteredCats.slice(
                                        (safePage - 1) * perPage,
                                        safePage * perPage
                                    );

                                    return (
                                        <div className="space-y-3 lg:col-span-8">
                                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs">
                                                <div className="overflow-x-auto">
                                                    <table className="w-full text-left text-sm">
                                                        <thead className="border-b border-gray-100 bg-[#f9fafb] text-xs font-bold text-gray-600">
                                                            <tr>
                                                                <th className="w-10 px-4 py-3">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="h-4 w-4 rounded border-gray-300"
                                                                    />
                                                                </th>
                                                                <th className="px-3 py-3">Image</th>
                                                                <th className="px-3 py-3">Name</th>
                                                                <th className="px-3 py-3">Description</th>
                                                                <th className="px-3 py-3">Slug</th>
                                                                <th className="px-4 py-3 text-right">
                                                                    Count
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-gray-100">
                                                            {pagedCats.map((cat) => {
                                                                const count = products.filter(
                                                                    (p) => p.category === cat.slug
                                                                ).length;
                                                                const initials = cat.name
                                                                    .slice(0, 2)
                                                                    .toUpperCase();
                                                                return (
                                                                    <tr
                                                                        key={cat.id}
                                                                        className="hover:bg-gray-50"
                                                                    >
                                                                        <td className="px-4 py-3">
                                                                            <input
                                                                                type="checkbox"
                                                                                className="h-4 w-4 rounded border-gray-300"
                                                                            />
                                                                        </td>
                                                                        <td className="px-3 py-3">
                                                                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e8f5ee] text-[11px] font-extrabold text-[#139a4b]">
                                                                                {initials}
                                                                            </span>
                                                                        </td>
                                                                        <td className="px-3 py-3">
                                                                            <p className="font-bold text-[#0a2e1a]">
                                                                                {cat.name}
                                                                            </p>
                                                                            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-semibold">
                                                                                <Link
                                                                                    href={`/shop?category=${cat.slug}`}
                                                                                    target="_blank"
                                                                                    className="text-gray-600 hover:text-[#139a4b]"
                                                                                >
                                                                                    View
                                                                                </Link>
                                                                                <span className="text-gray-300">
                                                                                    |
                                                                                </span>
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() =>
                                                                                        setCatForm({
                                                                                            name: cat.name,
                                                                                            slug: cat.slug,
                                                                                            parent: '',
                                                                                            sort_order: String(
                                                                                                cat.sort_order || 1
                                                                                            ),
                                                                                            description:
                                                                                                cat.description || '',
                                                                                            is_active: cat.is_active,
                                                                                            dropdown_arrow: false,
                                                                                        })
                                                                                    }
                                                                                    className="text-blue-600 hover:underline"
                                                                                >
                                                                                    Edit
                                                                                </button>
                                                                                <span className="text-gray-300">
                                                                                    |
                                                                                </span>
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() =>
                                                                                        router.delete(
                                                                                            `/admin/categories/${cat.id}`,
                                                                                            {
                                                                                                preserveScroll: true,
                                                                                                onSuccess: () =>
                                                                                                    notify(
                                                                                                        'Category deleted!'
                                                                                                    ),
                                                                                            }
                                                                                        )
                                                                                    }
                                                                                    className="text-red-500 hover:underline"
                                                                                >
                                                                                    Delete
                                                                                </button>
                                                                            </div>
                                                                        </td>
                                                                        <td className="max-w-[220px] truncate px-3 py-3 text-xs text-gray-500">
                                                                            {cat.description || '—'}
                                                                        </td>
                                                                        <td className="px-3 py-3 text-xs text-gray-500">
                                                                            {cat.slug}
                                                                        </td>
                                                                        <td className="px-4 py-3 text-right font-extrabold text-[#0a2e1a]">
                                                                            {count}
                                                                        </td>
                                                                    </tr>
                                                                );
                                                            })}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between text-xs text-gray-500">
                                                <span>
                                                    Page {safePage} of {totalPages} ({filteredCats.length}{' '}
                                                    categories)
                                                </span>
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        disabled={safePage <= 1}
                                                        onClick={() =>
                                                            setCatPage((p) => Math.max(1, p - 1))
                                                        }
                                                        className="rounded-lg border border-gray-200 bg-white px-3 py-1 font-semibold disabled:opacity-40"
                                                    >
                                                        Prev
                                                    </button>
                                                    <button
                                                        type="button"
                                                        disabled={safePage >= totalPages}
                                                        onClick={() =>
                                                            setCatPage((p) =>
                                                                Math.min(totalPages, p + 1)
                                                            )
                                                        }
                                                        className="rounded-lg border border-gray-200 bg-white px-3 py-1 font-semibold disabled:opacity-40"
                                                    >
                                                        Next
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })()}
                            </div>
                        </div>
                    )}

                    {/* 8. PAGES */}
                    {activeSection === 'pages' && (
                        <div className="space-y-5">
                            <div>
                                <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                    Pages
                                </h2>
                                <p className="text-xs text-gray-500">
                                    Create &amp; manage custom storefront pages (About Us, Privacy Policy, Return Policy, etc.)
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        router.post('/admin/pages', pageForm, {
                                            preserveScroll: true,
                                            onSuccess: () => {
                                                setPageForm({
                                                    title: '',
                                                    slug: '',
                                                    content: '',
                                                    is_published: true,
                                                });
                                                notify('Page published!');
                                            },
                                        });
                                    }}
                                    className="space-y-3.5 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs lg:col-span-5"
                                >
                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                        Add new page
                                    </h3>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Page Title *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. Privacy Policy"
                                            value={pageForm.title}
                                            onChange={(e) =>
                                                setPageForm({ ...pageForm, title: e.target.value })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            URL Slug *
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="privacy-policy"
                                            value={pageForm.slug}
                                            onChange={(e) =>
                                                setPageForm({ ...pageForm, slug: e.target.value })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                        <p className="mt-1 text-[11px] text-gray-400">
                                            URL: /page/{pageForm.slug || 'your-slug'}
                                        </p>
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Page Content *
                                        </label>
                                        <textarea
                                            required
                                            rows={4}
                                            placeholder="Write your page content here..."
                                            value={pageForm.content}
                                            onChange={(e) =>
                                                setPageForm({ ...pageForm, content: e.target.value })
                                            }
                                            className="w-full rounded-lg border border-gray-200 p-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-700">
                                        <input
                                            type="checkbox"
                                            checked={pageForm.is_published}
                                            onChange={(e) =>
                                                setPageForm({
                                                    ...pageForm,
                                                    is_published: e.target.checked,
                                                })
                                            }
                                            className="h-4 w-4 accent-[#0a2e1a]"
                                        />
                                        <span>Published (visible on website)</span>
                                    </label>
                                    <button
                                        type="submit"
                                        className="rounded-lg bg-[#0a2e1a] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                    >
                                        + Publish page
                                    </button>
                                </form>

                                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs lg:col-span-7">
                                    <table className="w-full text-left text-sm">
                                        <thead className="border-b border-gray-100 bg-[#f9fafb] text-xs font-bold text-gray-500">
                                            <tr>
                                                <th className="px-5 py-3">Title</th>
                                                <th className="px-4 py-3">URL</th>
                                                <th className="px-4 py-3">Status</th>
                                                <th className="px-5 py-3 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {pages.map((pg) => (
                                                <tr key={pg.id} className="hover:bg-gray-50">
                                                    <td className="px-5 py-3.5 font-bold text-[#0a2e1a]">
                                                        {pg.title}
                                                    </td>
                                                    <td className="px-4 py-3.5 text-xs text-gray-500">
                                                        /page/{pg.slug}
                                                    </td>
                                                    <td className="px-4 py-3.5">
                                                        <span
                                                            className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                                                pg.is_published
                                                                    ? 'bg-emerald-50 text-[#139a4b]'
                                                                    : 'bg-gray-100 text-gray-500'
                                                            }`}
                                                        >
                                                            {pg.is_published ? 'Published' : 'Draft'}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-3.5 text-right">
                                                        <div className="inline-flex items-center gap-2.5 text-xs">
                                                            <Link
                                                                href={`/page/${pg.slug}`}
                                                                target="_blank"
                                                                className="font-bold text-[#0a2e1a] hover:text-[#139a4b]"
                                                            >
                                                                View
                                                            </Link>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setPageForm({
                                                                        title: pg.title,
                                                                        slug: pg.slug,
                                                                        content: pg.content,
                                                                        is_published: pg.is_published,
                                                                    })
                                                                }
                                                                className="font-bold text-blue-600 hover:underline"
                                                            >
                                                                Edit
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    router.delete(`/admin/pages/${pg.id}`, {
                                                                        preserveScroll: true,
                                                                        onSuccess: () =>
                                                                            notify('Page deleted!'),
                                                                    })
                                                                }
                                                                className="text-red-500 hover:text-red-700"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 9. COUPONS & OFFERS */}
                    {activeSection === 'coupons' && (
                        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-lg font-extrabold text-[#0a2e1a]">
                                        Coupons &amp; Discounts
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        Create, enable/disable, or delete promo codes
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setShowAddCoupon((p) => !p)}
                                    className="rounded-xl bg-[#0a2e1a] px-4 py-2 text-xs font-bold text-white hover:bg-[#139a4b]"
                                >
                                    + Add Coupon
                                </button>
                            </div>

                            {showAddCoupon && (
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        router.post('/admin/coupons', couponForm, {
                                            preserveScroll: true,
                                            onSuccess: () => {
                                                setShowAddCoupon(false);
                                                setCouponForm({
                                                    code: '',
                                                    discount_percent: '10',
                                                    min_order: '500',
                                                });
                                                notify('Coupon created!');
                                            },
                                        });
                                    }}
                                    className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-emerald-200 bg-[#f7fbf9] p-4 sm:grid-cols-4"
                                >
                                    <input
                                        type="text"
                                        required
                                        placeholder="Code (e.g. FALAQ20)"
                                        value={couponForm.code}
                                        onChange={(e) =>
                                            setCouponForm({ ...couponForm, code: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-xs uppercase"
                                    />
                                    <input
                                        type="number"
                                        required
                                        placeholder="Discount %"
                                        value={couponForm.discount_percent}
                                        onChange={(e) =>
                                            setCouponForm({
                                                ...couponForm,
                                                discount_percent: e.target.value,
                                            })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                    />
                                    <input
                                        type="number"
                                        required
                                        placeholder="Min Order (৳)"
                                        value={couponForm.min_order}
                                        onChange={(e) =>
                                            setCouponForm({
                                                ...couponForm,
                                                min_order: e.target.value,
                                            })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                    />
                                    <button
                                        type="submit"
                                        className="h-9 rounded-lg bg-[#139a4b] text-xs font-bold text-white"
                                    >
                                        Save Coupon
                                    </button>
                                </form>
                            )}

                            <div className="mt-5 overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="border-b border-gray-100 text-xs font-bold text-gray-500">
                                        <tr>
                                            <th className="py-2">Code</th>
                                            <th className="py-2">Discount</th>
                                            <th className="py-2">Min Order</th>
                                            <th className="py-2">Status</th>
                                            <th className="py-2">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {coupons.map((c) => (
                                            <tr key={c.id}>
                                                <td className="py-3 font-extrabold text-[#0a2e1a]">
                                                    {c.code}
                                                </td>
                                                <td className="py-3 font-bold text-amber-600">
                                                    {c.discount_percent}%
                                                </td>
                                                <td className="py-3">৳{c.min_order}</td>
                                                <td className="py-3">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            router.post(
                                                                `/admin/coupons/${c.id}/toggle`,
                                                                {},
                                                                { preserveScroll: true }
                                                            )
                                                        }
                                                        className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                                                            c.is_active
                                                                ? 'bg-emerald-50 text-[#139a4b]'
                                                                : 'bg-gray-100 text-gray-500'
                                                        }`}
                                                    >
                                                        {c.is_active ? 'Active' : 'Disabled'}
                                                    </button>
                                                </td>
                                                <td className="py-3">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            router.delete(`/admin/coupons/${c.id}`, {
                                                                preserveScroll: true,
                                                                onSuccess: () => notify('Coupon deleted!'),
                                                            })
                                                        }
                                                        className="text-red-500"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* 10. REVIEWS */}
                    {activeSection === 'reviews' && (
                        <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-xs">
                            <MessageSquare className="mx-auto mb-2 h-10 w-10 text-emerald-200" />
                            <h2 className="text-base font-extrabold text-[#0a2e1a]">
                                Product Reviews Moderation
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                No pending customer reviews to moderate right now.
                            </p>
                        </div>
                    )}

                    {/* 11. CUSTOMERS & ROLES */}
                    {activeSection === 'customers' && (
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                        Customers, Staff &amp; Roles
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        View, add, edit, or remove customer &amp; staff accounts
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setShowAddUser((p) => !p)}
                                    className="rounded-lg bg-[#0a2e1a] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                >
                                    + Add Staff / User
                                </button>
                            </div>

                            {showAddUser && (
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        router.post('/admin/users', userForm, {
                                            preserveScroll: true,
                                            onSuccess: () => {
                                                setShowAddUser(false);
                                                setUserForm({
                                                    name: '',
                                                    email: '',
                                                    phone: '',
                                                    role: 'customer',
                                                    password: '',
                                                });
                                                notify('Account created!');
                                            },
                                        });
                                    }}
                                    className="grid grid-cols-1 gap-3 rounded-2xl border border-emerald-200 bg-white p-4 shadow-2xs sm:grid-cols-6"
                                >
                                    <input
                                        type="text"
                                        required
                                        placeholder="Name"
                                        value={userForm.name}
                                        onChange={(e) =>
                                            setUserForm({ ...userForm, name: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 px-3 text-xs"
                                    />
                                    <input
                                        type="email"
                                        required
                                        placeholder="Email"
                                        value={userForm.email}
                                        onChange={(e) =>
                                            setUserForm({ ...userForm, email: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 px-3 text-xs"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Phone"
                                        value={userForm.phone}
                                        onChange={(e) =>
                                            setUserForm({ ...userForm, phone: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 px-3 text-xs"
                                    />
                                    <select
                                        value={userForm.role}
                                        onChange={(e) =>
                                            setUserForm({ ...userForm, role: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 px-2 text-xs"
                                    >
                                        <option value="customer">Customer</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                    <input
                                        type="password"
                                        required
                                        placeholder="Password (min 6)"
                                        value={userForm.password}
                                        onChange={(e) =>
                                            setUserForm({ ...userForm, password: e.target.value })
                                        }
                                        className="h-9 rounded-lg border border-gray-200 px-3 text-xs"
                                    />
                                    <button
                                        type="submit"
                                        className="h-9 rounded-lg bg-[#139a4b] text-xs font-bold text-white"
                                    >
                                        Create
                                    </button>
                                </form>
                            )}

                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="border-b border-gray-100 bg-[#f9fafb] text-[11px] font-bold uppercase tracking-wider text-gray-500">
                                            <tr>
                                                <th className="px-5 py-3">NAME</th>
                                                <th className="px-4 py-3">EMAIL / USERNAME</th>
                                                <th className="px-4 py-3">PHONE</th>
                                                <th className="px-4 py-3">ROLE</th>
                                                <th className="px-5 py-3 text-right">ACTIONS</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {customers.map((u) => (
                                                <tr key={u.id} className="hover:bg-gray-50">
                                                    <td className="px-5 py-3.5 font-bold text-[#0a2e1a]">
                                                        {u.name}
                                                    </td>
                                                    <td className="px-4 py-3.5 text-xs text-gray-500">
                                                        {u.email}
                                                    </td>
                                                    <td className="px-4 py-3.5 text-xs text-gray-600">
                                                        {u.phone || '—'}
                                                    </td>
                                                    <td className="px-4 py-3.5">
                                                        <span
                                                            className={`rounded-full px-3 py-0.5 text-[11px] font-bold lowercase ${
                                                                u.role === 'admin'
                                                                    ? 'bg-amber-100 text-amber-800'
                                                                    : 'bg-emerald-50 text-[#139a4b]'
                                                            }`}
                                                        >
                                                            {u.role === 'admin'
                                                                ? 'super-admin'
                                                                : 'customer'}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-3.5 text-right">
                                                        <div className="inline-flex items-center gap-2.5">
                                                            <button
                                                                type="button"
                                                                title="View Account"
                                                                onClick={() =>
                                                                    notify(
                                                                        `${u.name} (${u.orders_count ?? 0} orders)`
                                                                    )
                                                                }
                                                                className="text-gray-500 hover:text-[#139a4b]"
                                                            >
                                                                <Eye className="h-4 w-4" />
                                                            </button>
                                                            {u.id !== auth?.user?.id && (
                                                                <>
                                                                    <button
                                                                        type="button"
                                                                        title="Edit User"
                                                                        onClick={() => {
                                                                            setUserForm({
                                                                                name: u.name,
                                                                                email: u.email,
                                                                                phone: u.phone || '',
                                                                                role: u.role,
                                                                                password: '',
                                                                            });
                                                                            setShowAddUser(true);
                                                                        }}
                                                                        className="text-blue-600 hover:text-blue-800"
                                                                    >
                                                                        <Edit3 className="h-4 w-4" />
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        title="Delete User"
                                                                        onClick={() =>
                                                                            router.delete(
                                                                                `/admin/users/${u.id}`,
                                                                                {
                                                                                    preserveScroll: true,
                                                                                    onSuccess: () =>
                                                                                        notify(
                                                                                            'User deleted!'
                                                                                        ),
                                                                                }
                                                                            )
                                                                        }
                                                                        className="text-red-500 hover:text-red-700"
                                                                    >
                                                                        <Trash2 className="h-4 w-4" />
                                                                    </button>
                                                                </>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white px-5 py-3 text-xs text-gray-500 shadow-2xs">
                                <span>
                                    Showing 1–{customers.length} of {customers.length} accounts (10 per page)
                                </span>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        disabled
                                        className="rounded-lg border border-gray-200 px-3 py-1 font-semibold disabled:opacity-40"
                                    >
                                        Prev
                                    </button>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0a2e1a] font-bold text-white">
                                        1
                                    </span>
                                    <button
                                        type="button"
                                        disabled
                                        className="rounded-lg border border-gray-200 px-3 py-1 font-semibold disabled:opacity-40"
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* WEBSITE CMS */}
                    {activeSection === 'cms' && (
                        <div className="space-y-5">
                            {/* Top Bar */}
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                        Website CMS
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        Manage site identity, hero banners, homepage sections, and social links
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => saveSettingGroup('cms', cmsForm, 'Website CMS')}
                                    className="rounded-lg bg-[#0a2e1a] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                >
                                    Save All Changes
                                </button>
                            </div>

                            {/* Row 1: 1. Site Identity & Contact Info + 2. Homepage Sections Visibility */}
                            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                                <div className="space-y-3.5 rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                        1. Site Identity &amp; Contact Info
                                    </h3>
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-1 block text-xs font-bold text-gray-700">
                                                Site Name
                                            </label>
                                            <input
                                                type="text"
                                                value={cmsForm.site_name || ''}
                                                onChange={(e) =>
                                                    setCmsForm({ ...cmsForm, site_name: e.target.value })
                                                }
                                                placeholder="Falaq Food"
                                                className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-1 block text-xs font-bold text-gray-700">
                                                Hotline / WhatsApp
                                            </label>
                                            <input
                                                type="text"
                                                value={cmsForm.hotline || '09613-821489'}
                                                onChange={(e) =>
                                                    setCmsForm({ ...cmsForm, hotline: e.target.value })
                                                }
                                                className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Tagline
                                        </label>
                                        <input
                                            type="text"
                                            value={cmsForm.tagline || ''}
                                            onChange={(e) =>
                                                setCmsForm({ ...cmsForm, tagline: e.target.value })
                                            }
                                            placeholder="খাঁটি ও নিরাপদ খাবার"
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-1 block text-xs font-bold text-gray-700">
                                                Support Email
                                            </label>
                                            <input
                                                type="email"
                                                value={cmsForm.support_email || 'support@falaqfood.com'}
                                                onChange={(e) =>
                                                    setCmsForm({
                                                        ...cmsForm,
                                                        support_email: e.target.value,
                                                    })
                                                }
                                                className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-1 block text-xs font-bold text-gray-700">
                                                Office Address
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    cmsForm.office_address ||
                                                    'Bosila Future Town, Mohammadpur, Dhaka-1207'
                                                }
                                                onChange={(e) =>
                                                    setCmsForm({
                                                        ...cmsForm,
                                                        office_address: e.target.value,
                                                    })
                                                }
                                                className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                            />
                                        </div>
                                    </div>
                                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-bold text-gray-700 hover:border-[#139a4b]">
                                        <Upload className="h-3.5 w-3.5" />
                                        <span>Upload Brand Logo</span>
                                        <input type="file" accept="image/*" className="hidden" />
                                    </label>
                                </div>

                                <div className="space-y-2.5 rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                        2. Homepage Sections Visibility
                                    </h3>
                                    {[
                                        { key: 'show_categories', label: 'Shop by Category Section' },
                                        { key: 'show_featured', label: 'Featured Products Section' },
                                        { key: 'show_why_us', label: 'Why Choose Falaq Food Section' },
                                        { key: 'show_blogs', label: 'Latest Blogs Slider Section' },
                                    ].map((sec) => (
                                        <label
                                            key={sec.key}
                                            className="flex cursor-pointer items-center justify-between rounded-xl border border-gray-100 bg-[#f9fafb] px-4 py-2.5 text-xs font-bold text-gray-700"
                                        >
                                            <span>{sec.label}</span>
                                            <input
                                                type="checkbox"
                                                checked={cmsForm[sec.key] !== false}
                                                onChange={(e) =>
                                                    setCmsForm({
                                                        ...cmsForm,
                                                        [sec.key]: e.target.checked,
                                                    })
                                                }
                                                className="h-4 w-4 accent-[#0a2e1a]"
                                            />
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* 3. Hero Slider Banners */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                        3. Hero Slider Banners
                                    </h3>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const slides = cmsForm.hero_slides || [
                                                {
                                                    title: 'Pure Ghee Banner',
                                                    image: '/images/banner-ghee.webp',
                                                    active: true,
                                                },
                                                {
                                                    title: 'Masala Combo Banner',
                                                    image: '/images/banner-masala-combo.webp',
                                                    active: true,
                                                },
                                            ];
                                            setCmsForm({
                                                ...cmsForm,
                                                hero_slides: [
                                                    ...slides,
                                                    { title: '', image: '', active: true },
                                                ],
                                            });
                                        }}
                                        className="rounded-lg bg-[#e8f5ee] px-3 py-1.5 text-xs font-bold text-[#139a4b] hover:bg-[#139a4b] hover:text-white"
                                    >
                                        + Add Slide
                                    </button>
                                </div>

                                <div className="space-y-2.5">
                                    {(
                                        cmsForm.hero_slides || [
                                            {
                                                title: 'Pure Ghee Banner',
                                                image: '/images/banner-ghee.webp',
                                                active: true,
                                            },
                                            {
                                                title: 'Masala Combo Banner',
                                                image: '/images/banner-masala-combo.webp',
                                                active: true,
                                            },
                                        ]
                                    ).map((slide, sIdx, arr) => (
                                        <div
                                            key={sIdx}
                                            className="flex flex-wrap items-center gap-3 rounded-xl border border-gray-100 bg-[#f9fafb] p-2.5"
                                        >
                                            <input
                                                type="text"
                                                placeholder="Slide Title"
                                                value={slide.title}
                                                onChange={(e) => {
                                                    const next = [...arr];
                                                    next[sIdx] = { ...next[sIdx], title: e.target.value };
                                                    setCmsForm({ ...cmsForm, hero_slides: next });
                                                }}
                                                className="h-9 w-48 rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                            />
                                            <input
                                                type="text"
                                                placeholder="/images/banner.webp"
                                                value={slide.image}
                                                onChange={(e) => {
                                                    const next = [...arr];
                                                    next[sIdx] = { ...next[sIdx], image: e.target.value };
                                                    setCmsForm({ ...cmsForm, hero_slides: next });
                                                }}
                                                className="h-9 flex-1 rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                            />
                                            <label className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
                                                <input
                                                    type="checkbox"
                                                    checked={slide.active !== false}
                                                    onChange={(e) => {
                                                        const next = [...arr];
                                                        next[sIdx] = {
                                                            ...next[sIdx],
                                                            active: e.target.checked,
                                                        };
                                                        setCmsForm({ ...cmsForm, hero_slides: next });
                                                    }}
                                                    className="h-4 w-4 accent-[#0a2e1a]"
                                                />
                                                <span>Active</span>
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setCmsForm({
                                                        ...cmsForm,
                                                        hero_slides: arr.filter((_, i) => i !== sIdx),
                                                    })
                                                }
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 4. Custom Homepage Sections */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                <div className="mb-3 flex items-center justify-between">
                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                        4. Custom Homepage Sections
                                    </h3>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setCmsForm({
                                                ...cmsForm,
                                                custom_sections: [
                                                    ...(cmsForm.custom_sections || []),
                                                    { title: '', subtitle: '' },
                                                ],
                                            })
                                        }
                                        className="rounded-lg bg-[#e8f5ee] px-3 py-1.5 text-xs font-bold text-[#139a4b] hover:bg-[#139a4b] hover:text-white"
                                    >
                                        + Add Section
                                    </button>
                                </div>

                                {(cmsForm.custom_sections || []).length === 0 ? (
                                    <p className="text-xs text-gray-400">
                                        No custom sections added yet.
                                    </p>
                                ) : (
                                    <div className="space-y-2.5">
                                        {(cmsForm.custom_sections || []).map((cs, cIdx, arr) => (
                                            <div
                                                key={cIdx}
                                                className="flex flex-wrap items-center gap-3 rounded-xl border border-gray-100 bg-[#f9fafb] p-2.5"
                                            >
                                                <input
                                                    type="text"
                                                    placeholder="Section Title"
                                                    value={cs.title}
                                                    onChange={(e) => {
                                                        const next = [...arr];
                                                        next[cIdx] = {
                                                            ...next[cIdx],
                                                            title: e.target.value,
                                                        };
                                                        setCmsForm({
                                                            ...cmsForm,
                                                            custom_sections: next,
                                                        });
                                                    }}
                                                    className="h-9 w-56 rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Subtitle / Category slug"
                                                    value={cs.subtitle}
                                                    onChange={(e) => {
                                                        const next = [...arr];
                                                        next[cIdx] = {
                                                            ...next[cIdx],
                                                            subtitle: e.target.value,
                                                        };
                                                        setCmsForm({
                                                            ...cmsForm,
                                                            custom_sections: next,
                                                        });
                                                    }}
                                                    className="h-9 flex-1 rounded-lg border border-gray-200 bg-white px-3 text-xs"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setCmsForm({
                                                            ...cmsForm,
                                                            custom_sections: arr.filter(
                                                                (_, i) => i !== cIdx
                                                            ),
                                                        })
                                                    }
                                                    className="text-red-500"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* 5. Social Media Links */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
                                <h3 className="mb-3 text-sm font-extrabold text-[#0a2e1a]">
                                    5. Social Media Links
                                </h3>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Facebook URL
                                        </label>
                                        <input
                                            type="text"
                                            value={cmsForm.facebook_url || 'https://facebook.com/falaqfood1'}
                                            onChange={(e) =>
                                                setCmsForm({
                                                    ...cmsForm,
                                                    facebook_url: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Instagram URL
                                        </label>
                                        <input
                                            type="text"
                                            value={cmsForm.instagram_url || 'https://instagram.com/falaqfood'}
                                            onChange={(e) =>
                                                setCmsForm({
                                                    ...cmsForm,
                                                    instagram_url: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            YouTube URL
                                        </label>
                                        <input
                                            type="text"
                                            value={cmsForm.youtube_url || 'https://youtube.com/@falaqfood'}
                                            onChange={(e) =>
                                                setCmsForm({
                                                    ...cmsForm,
                                                    youtube_url: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            WhatsApp URL
                                        </label>
                                        <input
                                            type="text"
                                            value={cmsForm.whatsapp_url || 'https://wa.me/8809613821489'}
                                            onChange={(e) =>
                                                setCmsForm({
                                                    ...cmsForm,
                                                    whatsapp_url: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* FOOTER SETTINGS */}
                    {activeSection === 'footer_settings' && (
                        <div className="space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                        Footer Settings
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        Customize footer description, columns, payment badges, socials &amp; copyright
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() =>
                                        saveSettingGroup('footer', footerForm, 'Footer settings')
                                    }
                                    className="rounded-lg bg-[#0a2e1a] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                >
                                    Save Footer
                                </button>
                            </div>

                            <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <div>
                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                        1. Brand Description
                                    </label>
                                    <textarea
                                        rows={2}
                                        value={footerForm.brand_description || ''}
                                        onChange={(e) =>
                                            setFooterForm({
                                                ...footerForm,
                                                brand_description: e.target.value,
                                            })
                                        }
                                        className="w-full rounded-lg border border-gray-200 p-3 text-xs outline-none focus:border-[#139a4b]"
                                    />
                                </div>

                                {/* Column 2 Links & Column 3 Links */}
                                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                                    {/* Column 2 */}
                                    <div className="space-y-3 rounded-xl border border-gray-200 p-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-extrabold text-[#0a2e1a]">
                                                Column 2 Links
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const links = footerForm.col2_links || [
                                                        { label: 'Natural Honey', url: '/shop?category=honey' },
                                                        { label: 'Pure Ghee', url: '/shop?category=ghee' },
                                                        { label: 'Dates (খেজুর)', url: '/shop?category=dates' },
                                                    ];
                                                    setFooterForm({
                                                        ...footerForm,
                                                        col2_links: [...links, { label: '', url: '' }],
                                                    });
                                                }}
                                                className="rounded-lg bg-[#e8f5ee] px-2.5 py-1 text-[11px] font-bold text-[#139a4b]"
                                            >
                                                + Add Link
                                            </button>
                                        </div>
                                        <input
                                            type="text"
                                            value={footerForm.col2_heading || 'Popular Categories'}
                                            onChange={(e) =>
                                                setFooterForm({
                                                    ...footerForm,
                                                    col2_heading: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs font-bold"
                                        />
                                        {(
                                            footerForm.col2_links || [
                                                { label: 'Natural Honey', url: '/shop?category=honey' },
                                                { label: 'Pure Ghee', url: '/shop?category=ghee' },
                                                { label: 'Dates (খেজুর)', url: '/shop?category=dates' },
                                            ]
                                        ).map((lnk, i, arr) => (
                                            <div key={i} className="flex items-center gap-2">
                                                <input
                                                    type="text"
                                                    value={lnk.label}
                                                    onChange={(e) => {
                                                        const next = [...arr];
                                                        next[i] = { ...next[i], label: e.target.value };
                                                        setFooterForm({
                                                            ...footerForm,
                                                            col2_links: next,
                                                        });
                                                    }}
                                                    placeholder="Label"
                                                    className="h-8 flex-1 rounded-lg border border-gray-200 px-2.5 text-xs"
                                                />
                                                <input
                                                    type="text"
                                                    value={lnk.url}
                                                    onChange={(e) => {
                                                        const next = [...arr];
                                                        next[i] = { ...next[i], url: e.target.value };
                                                        setFooterForm({
                                                            ...footerForm,
                                                            col2_links: next,
                                                        });
                                                    }}
                                                    placeholder="/shop"
                                                    className="h-8 flex-1 rounded-lg border border-gray-200 px-2.5 text-xs"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setFooterForm({
                                                            ...footerForm,
                                                            col2_links: arr.filter((_, k) => k !== i),
                                                        })
                                                    }
                                                    className="text-red-500"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Column 3 */}
                                    <div className="space-y-3 rounded-xl border border-gray-200 p-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-extrabold text-[#0a2e1a]">
                                                Column 3 Links
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const links = footerForm.col3_links || [
                                                        { label: 'Track Order', url: '/track-order' },
                                                        { label: 'About Us', url: '/page/about-us' },
                                                        { label: 'Return Policy', url: '/page/return-policy' },
                                                    ];
                                                    setFooterForm({
                                                        ...footerForm,
                                                        col3_links: [...links, { label: '', url: '' }],
                                                    });
                                                }}
                                                className="rounded-lg bg-[#e8f5ee] px-2.5 py-1 text-[11px] font-bold text-[#139a4b]"
                                            >
                                                + Add Link
                                            </button>
                                        </div>
                                        <input
                                            type="text"
                                            value={footerForm.col3_heading || 'Customer Service'}
                                            onChange={(e) =>
                                                setFooterForm({
                                                    ...footerForm,
                                                    col3_heading: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs font-bold"
                                        />
                                        {(
                                            footerForm.col3_links || [
                                                { label: 'Track Order', url: '/track-order' },
                                                { label: 'About Us', url: '/page/about-us' },
                                                { label: 'Return Policy', url: '/page/return-policy' },
                                            ]
                                        ).map((lnk, i, arr) => (
                                            <div key={i} className="flex items-center gap-2">
                                                <input
                                                    type="text"
                                                    value={lnk.label}
                                                    onChange={(e) => {
                                                        const next = [...arr];
                                                        next[i] = { ...next[i], label: e.target.value };
                                                        setFooterForm({
                                                            ...footerForm,
                                                            col3_links: next,
                                                        });
                                                    }}
                                                    placeholder="Label"
                                                    className="h-8 flex-1 rounded-lg border border-gray-200 px-2.5 text-xs"
                                                />
                                                <input
                                                    type="text"
                                                    value={lnk.url}
                                                    onChange={(e) => {
                                                        const next = [...arr];
                                                        next[i] = { ...next[i], url: e.target.value };
                                                        setFooterForm({
                                                            ...footerForm,
                                                            col3_links: next,
                                                        });
                                                    }}
                                                    placeholder="/page/..."
                                                    className="h-8 flex-1 rounded-lg border border-gray-200 px-2.5 text-xs"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setFooterForm({
                                                            ...footerForm,
                                                            col3_links: arr.filter((_, k) => k !== i),
                                                        })
                                                    }
                                                    className="text-red-500"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* 2-Col Metadata Grid */}
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Column 4 Heading
                                        </label>
                                        <input
                                            type="text"
                                            value={footerForm.col4_heading || 'Accepted Payments'}
                                            onChange={(e) =>
                                                setFooterForm({
                                                    ...footerForm,
                                                    col4_heading: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Payment Badges (comma separated)
                                        </label>
                                        <input
                                            type="text"
                                            value={
                                                footerForm.payment_badges ||
                                                'bKash, Nagad, Rocket, Cash on Delivery'
                                            }
                                            onChange={(e) =>
                                                setFooterForm({
                                                    ...footerForm,
                                                    payment_badges: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Support Hotline
                                        </label>
                                        <input
                                            type="text"
                                            value={footerForm.hotline || ''}
                                            onChange={(e) =>
                                                setFooterForm({
                                                    ...footerForm,
                                                    hotline: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Bottom Copyright Text
                                        </label>
                                        <input
                                            type="text"
                                            value={footerForm.copyright || ''}
                                            onChange={(e) =>
                                                setFooterForm({
                                                    ...footerForm,
                                                    copyright: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Developer Credit Name
                                        </label>
                                        <input
                                            type="text"
                                            value={footerForm.dev_name || 'Tarek Rahaman'}
                                            onChange={(e) =>
                                                setFooterForm({
                                                    ...footerForm,
                                                    dev_name: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Developer Link URL
                                        </label>
                                        <input
                                            type="text"
                                            value={footerForm.dev_url || 'https://tarekrahaman.com'}
                                            onChange={(e) =>
                                                setFooterForm({
                                                    ...footerForm,
                                                    dev_url: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs"
                                        />
                                    </div>
                                </div>

                                {/* Social Media Icons */}
                                <div>
                                    <label className="mb-2 block text-xs font-bold text-gray-800">
                                        Social Media Icons (Enable &amp; URL)
                                    </label>
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        {[
                                            {
                                                key: 'facebook_url',
                                                label: 'Facebook',
                                                fallback: 'https://facebook.com/falaqfood1',
                                            },
                                            {
                                                key: 'instagram_url',
                                                label: 'Instagram',
                                                fallback: 'https://instagram.com/falaqfood',
                                            },
                                            {
                                                key: 'youtube_url',
                                                label: 'Youtube',
                                                fallback: 'https://youtube.com/@falaqfood',
                                            },
                                            {
                                                key: 'whatsapp_url',
                                                label: 'Whatsapp',
                                                fallback: 'https://wa.me/8809613821489',
                                            },
                                        ].map((soc) => (
                                            <div
                                                key={soc.key}
                                                className="flex items-center gap-3 rounded-xl border border-gray-100 bg-[#f9fafb] px-3 py-2"
                                            >
                                                <input
                                                    type="checkbox"
                                                    defaultChecked
                                                    className="h-4 w-4 accent-[#0a2e1a]"
                                                />
                                                <span className="w-20 text-xs font-bold text-gray-700">
                                                    {soc.label}
                                                </span>
                                                <input
                                                    type="text"
                                                    value={footerForm[soc.key] ?? soc.fallback}
                                                    onChange={(e) =>
                                                        setFooterForm({
                                                            ...footerForm,
                                                            [soc.key]: e.target.value,
                                                        })
                                                    }
                                                    className="h-8 flex-1 rounded-lg border border-gray-200 bg-white px-2.5 text-xs"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* SHIPPING & PAYMENT */}
                    {activeSection === 'shipping' && (
                        <div className="space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                        Shipping &amp; Payment
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        Configure mobile banking merchant numbers, toggles &amp; delivery zones
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() =>
                                        saveSettingGroup(
                                            'shipping',
                                            shippingForm,
                                            'Shipping & Payment settings'
                                        )
                                    }
                                    className="rounded-lg bg-[#0a2e1a] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                >
                                    Save Settings
                                </button>
                            </div>

                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
                                {/* Left Card: Payment Methods & Merchant Numbers */}
                                <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                        Payment Methods &amp; Merchant Numbers
                                    </h3>

                                    <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-800">
                                        {[
                                            { key: 'cod_enabled', label: 'COD' },
                                            { key: 'bkash_enabled', label: 'BKASH' },
                                            { key: 'nagad_enabled', label: 'NAGAD' },
                                            { key: 'rocket_enabled', label: 'ROCKET' },
                                        ].map((pm) => (
                                            <label
                                                key={pm.key}
                                                className="flex cursor-pointer items-center gap-1.5"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={shippingForm[pm.key] !== false}
                                                    onChange={(e) =>
                                                        setShippingForm({
                                                            ...shippingForm,
                                                            [pm.key]: e.target.checked,
                                                        })
                                                    }
                                                    className="h-4 w-4 accent-[#0a2e1a]"
                                                />
                                                <span>{pm.label}</span>
                                            </label>
                                        ))}
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            bKash Number
                                        </label>
                                        <input
                                            type="text"
                                            value={shippingForm.bkash_number || ''}
                                            onChange={(e) =>
                                                setShippingForm({
                                                    ...shippingForm,
                                                    bkash_number: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Nagad Number
                                        </label>
                                        <input
                                            type="text"
                                            value={shippingForm.nagad_number || ''}
                                            onChange={(e) =>
                                                setShippingForm({
                                                    ...shippingForm,
                                                    nagad_number: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-xs font-bold text-gray-700">
                                            Rocket Number
                                        </label>
                                        <input
                                            type="text"
                                            value={shippingForm.rocket_number || ''}
                                            onChange={(e) =>
                                                setShippingForm({
                                                    ...shippingForm,
                                                    rocket_number: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                </div>

                                {/* Right Card: Shipping Zones & Delivery Charges */}
                                <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                            Shipping Zones &amp; Delivery Charges
                                        </h3>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEditingZoneIndex(null);
                                                setZoneForm({
                                                    id: '',
                                                    name: '',
                                                    code: '',
                                                    rate: 70,
                                                    free_above: 2000,
                                                    estimated_days: '1-2 Days',
                                                    active: true,
                                                });
                                                setZoneModalOpen(true);
                                            }}
                                            className="rounded-lg border border-gray-200 bg-white px-3 py-1 text-xs font-bold text-gray-700 hover:border-[#139a4b]"
                                        >
                                            + Add Zone
                                        </button>
                                    </div>

                                    {(() => {
                                        const zonesList =
                                            Array.isArray(shippingForm.zones) &&
                                            shippingForm.zones.length > 0
                                                ? shippingForm.zones
                                                : [
                                                      {
                                                          id: 'dhaka',
                                                          name: 'Inside Dhaka',
                                                          code: 'DHK-IN',
                                                          rate: Number(
                                                              shippingForm.dhaka_charge ?? 60
                                                          ),
                                                          free_above: 2000,
                                                          estimated_days: '1-2 Days',
                                                          active: true,
                                                      },
                                                      {
                                                          id: 'outside',
                                                          name: 'Outside Dhaka',
                                                          code: 'BD-OUT',
                                                          rate: Number(
                                                              shippingForm.outside_charge ?? 120
                                                          ),
                                                          free_above: 3000,
                                                          estimated_days: '2-4 Days',
                                                          active: true,
                                                      },
                                                  ];

                                        const persistZones = (nextZones, msg) => {
                                            const dhakaZone = nextZones.find(
                                                (z) =>
                                                    z.id === 'dhaka' ||
                                                    (z.code || '').toUpperCase() === 'DHK-IN'
                                            );
                                            const outsideZone = nextZones.find(
                                                (z) =>
                                                    z.id === 'outside' ||
                                                    (z.code || '').toUpperCase() === 'BD-OUT'
                                            );
                                            const nextShipping = {
                                                ...shippingForm,
                                                zones: nextZones,
                                                dhaka_charge: dhakaZone
                                                    ? Number(dhakaZone.rate)
                                                    : Number(shippingForm.dhaka_charge ?? 60),
                                                outside_charge: outsideZone
                                                    ? Number(outsideZone.rate)
                                                    : Number(shippingForm.outside_charge ?? 120),
                                            };
                                            setShippingForm(nextShipping);
                                            saveSettingGroup('shipping', nextShipping, msg);
                                        };

                                        return (
                                            <div className="space-y-3">
                                                {zonesList.map((zone, idx) => (
                                                    <div
                                                        key={zone.id || `${zone.name}-${idx}`}
                                                        className={`rounded-xl border p-4 transition ${
                                                            zone.active === false
                                                                ? 'border-gray-200 bg-gray-50 opacity-65'
                                                                : 'border-gray-100 bg-[#f9fafb]'
                                                        }`}
                                                    >
                                                        <div className="flex items-center justify-between gap-3">
                                                            <div>
                                                                <div className="flex items-center gap-2">
                                                                    <p className="text-xs font-bold text-[#0a2e1a]">
                                                                        {zone.name}{' '}
                                                                        {zone.code && (
                                                                            <span className="font-normal text-gray-400">
                                                                                ({zone.code})
                                                                            </span>
                                                                        )}
                                                                    </p>
                                                                    {zone.active === false && (
                                                                        <span className="rounded bg-gray-200 px-1.5 py-0.5 text-[10px] font-bold text-gray-600">
                                                                            Inactive
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <p className="mt-0.5 text-[11px] text-gray-500">
                                                                    ৳{Number(zone.rate ?? 0)}
                                                                    {Number(zone.free_above) > 0
                                                                        ? ` • Free above ৳${zone.free_above}`
                                                                        : ''}
                                                                    {zone.estimated_days
                                                                        ? ` • ${zone.estimated_days}`
                                                                        : ''}
                                                                </p>
                                                            </div>
                                                            <div className="flex items-center gap-2.5">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => {
                                                                        setEditingZoneIndex(idx);
                                                                        setZoneForm({
                                                                            id: zone.id || '',
                                                                            name: zone.name || '',
                                                                            code: zone.code || '',
                                                                            rate: Number(
                                                                                zone.rate ?? 0
                                                                            ),
                                                                            free_above:
                                                                                zone.free_above ??
                                                                                '',
                                                                            estimated_days:
                                                                                zone.estimated_days ||
                                                                                '',
                                                                            active:
                                                                                zone.active !==
                                                                                false,
                                                                        });
                                                                        setZoneModalOpen(true);
                                                                    }}
                                                                    title="Edit Zone"
                                                                    className="text-blue-600 hover:text-blue-800"
                                                                >
                                                                    <Edit3 className="h-4 w-4" />
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => {
                                                                        if (zonesList.length <= 1) {
                                                                            notify(
                                                                                'At least one shipping zone is required.'
                                                                            );
                                                                            return;
                                                                        }
                                                                        const nextZones =
                                                                            zonesList.filter(
                                                                                (_, i) => i !== idx
                                                                            );
                                                                        persistZones(
                                                                            nextZones,
                                                                            'Shipping zone deleted'
                                                                        );
                                                                    }}
                                                                    title="Delete Zone"
                                                                    className="text-red-500 hover:text-red-700"
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        );
                                    })()}
                                </div>
                            </div>

                            {/* Add / Edit Shipping Zone Modal */}
                            {zoneModalOpen && (
                                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
                                    <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
                                        <div className="mb-5 flex items-center justify-between">
                                            <h3 className="text-base font-extrabold text-[#0a2e1a]">
                                                {editingZoneIndex !== null
                                                    ? 'Edit Shipping Zone'
                                                    : 'Add Shipping Zone'}
                                            </h3>
                                            <button
                                                type="button"
                                                onClick={() => setZoneModalOpen(false)}
                                                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                                            >
                                                <X className="h-4 w-4" />
                                            </button>
                                        </div>

                                        <form
                                            onSubmit={(e) => {
                                                e.preventDefault();
                                                if (!zoneForm.name.trim()) return;
                                                const baseZones =
                                                    Array.isArray(shippingForm.zones) &&
                                                    shippingForm.zones.length > 0
                                                        ? shippingForm.zones
                                                        : [
                                                              {
                                                                  id: 'dhaka',
                                                                  name: 'Inside Dhaka',
                                                                  code: 'DHK-IN',
                                                                  rate: Number(
                                                                      shippingForm.dhaka_charge ??
                                                                          60
                                                                  ),
                                                                  free_above: 2000,
                                                                  estimated_days: '1-2 Days',
                                                                  active: true,
                                                              },
                                                              {
                                                                  id: 'outside',
                                                                  name: 'Outside Dhaka',
                                                                  code: 'BD-OUT',
                                                                  rate: Number(
                                                                      shippingForm.outside_charge ??
                                                                          120
                                                                  ),
                                                                  free_above: 3000,
                                                                  estimated_days: '2-4 Days',
                                                                  active: true,
                                                              },
                                                          ];

                                                const slugId =
                                                    zoneForm.id ||
                                                    zoneForm.name
                                                        .toLowerCase()
                                                        .replace(/[^a-z0-9]+/g, '-')
                                                        .replace(/(^-|-$)/g, '') ||
                                                    `zone-${Date.now()}`;

                                                const newZoneObj = {
                                                    id: slugId,
                                                    name: zoneForm.name.trim(),
                                                    code: zoneForm.code.trim().toUpperCase(),
                                                    rate: Number(zoneForm.rate || 0),
                                                    free_above:
                                                        zoneForm.free_above === '' ||
                                                        zoneForm.free_above === null
                                                            ? 0
                                                            : Number(zoneForm.free_above),
                                                    estimated_days:
                                                        zoneForm.estimated_days.trim(),
                                                    active: zoneForm.active !== false,
                                                };

                                                const nextZones =
                                                    editingZoneIndex !== null
                                                        ? baseZones.map((z, i) =>
                                                              i === editingZoneIndex
                                                                  ? newZoneObj
                                                                  : z
                                                          )
                                                        : [...baseZones, newZoneObj];

                                                const dhakaZone = nextZones.find(
                                                    (z) =>
                                                        z.id === 'dhaka' ||
                                                        (z.code || '').toUpperCase() === 'DHK-IN'
                                                );
                                                const outsideZone = nextZones.find(
                                                    (z) =>
                                                        z.id === 'outside' ||
                                                        (z.code || '').toUpperCase() === 'BD-OUT'
                                                );
                                                const nextShipping = {
                                                    ...shippingForm,
                                                    zones: nextZones,
                                                    dhaka_charge: dhakaZone
                                                        ? Number(dhakaZone.rate)
                                                        : Number(shippingForm.dhaka_charge ?? 60),
                                                    outside_charge: outsideZone
                                                        ? Number(outsideZone.rate)
                                                        : Number(
                                                              shippingForm.outside_charge ?? 120
                                                          ),
                                                };

                                                setShippingForm(nextShipping);
                                                setZoneModalOpen(false);
                                                saveSettingGroup(
                                                    'shipping',
                                                    nextShipping,
                                                    'Shipping zone'
                                                );
                                            }}
                                            className="space-y-4"
                                        >
                                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                <div>
                                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                                        Zone Name *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        value={zoneForm.name}
                                                        onChange={(e) =>
                                                            setZoneForm({
                                                                ...zoneForm,
                                                                name: e.target.value,
                                                            })
                                                        }
                                                        className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                                        Region Code
                                                    </label>
                                                    <input
                                                        type="text"
                                                        placeholder="DHK-IN"
                                                        value={zoneForm.code}
                                                        onChange={(e) =>
                                                            setZoneForm({
                                                                ...zoneForm,
                                                                code: e.target.value,
                                                            })
                                                        }
                                                        className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs uppercase outline-none focus:border-[#139a4b]"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                                        Base Rate (৳) *
                                                    </label>
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        required
                                                        value={zoneForm.rate}
                                                        onChange={(e) =>
                                                            setZoneForm({
                                                                ...zoneForm,
                                                                rate: e.target.value,
                                                            })
                                                        }
                                                        className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                                        Free Above (৳)
                                                    </label>
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        value={zoneForm.free_above}
                                                        onChange={(e) =>
                                                            setZoneForm({
                                                                ...zoneForm,
                                                                free_above: e.target.value,
                                                            })
                                                        }
                                                        className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                                    Estimated Days
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="1-2 Days"
                                                    value={zoneForm.estimated_days}
                                                    onChange={(e) =>
                                                        setZoneForm({
                                                            ...zoneForm,
                                                            estimated_days: e.target.value,
                                                        })
                                                    }
                                                    className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                                />
                                            </div>

                                            <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-gray-800">
                                                <input
                                                    type="checkbox"
                                                    checked={zoneForm.active !== false}
                                                    onChange={(e) =>
                                                        setZoneForm({
                                                            ...zoneForm,
                                                            active: e.target.checked,
                                                        })
                                                    }
                                                    className="h-4 w-4 accent-[#0a2e1a]"
                                                />
                                                <span>Active</span>
                                            </label>

                                            <div className="flex items-center justify-end gap-2.5 pt-2">
                                                <button
                                                    type="button"
                                                    onClick={() => setZoneModalOpen(false)}
                                                    className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50"
                                                >
                                                    Cancel
                                                </button>
                                                <button
                                                    type="submit"
                                                    className="rounded-lg bg-[#0a2e1a] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                                >
                                                    Save Zone
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* PIXEL & TRACKING */}
                    {activeSection === 'pixel' && (
                        <div className="space-y-5">
                            <div>
                                <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                    Pixel &amp; Tracking
                                </h2>
                                <p className="text-xs text-gray-500">
                                    Configure Meta Pixel, Conversions API (CAPI), GTM, GA4, TikTok Pixel &amp; Clarity
                                </p>
                            </div>

                            <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                    Marketing Pixels &amp; Analytics
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Facebook (Meta) Pixel ID
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="e.g. 123456789012345"
                                            value={pixelForm.meta_pixel_id || ''}
                                            onChange={(e) =>
                                                setPixelForm({
                                                    ...pixelForm,
                                                    meta_pixel_id: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Meta Test Event Code (Optional)
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="e.g. TEST12345"
                                            value={pixelForm.meta_test_code || ''}
                                            onChange={(e) =>
                                                setPixelForm({
                                                    ...pixelForm,
                                                    meta_test_code: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                        Meta Conversions API (CAPI) Access Token
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="EAA..."
                                        value={pixelForm.meta_capi_token || ''}
                                        onChange={(e) =>
                                            setPixelForm({
                                                ...pixelForm,
                                                meta_capi_token: e.target.value,
                                            })
                                        }
                                        className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                    />
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Google Tag Manager (GTM) ID
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="GTM-XXXXXXX"
                                            value={pixelForm.gtm_id || ''}
                                            onChange={(e) =>
                                                setPixelForm({
                                                    ...pixelForm,
                                                    gtm_id: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Google Analytics 4 (GA4) Measurement ID
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="G-XXXXXXXXXX"
                                            value={pixelForm.ga4_id || ''}
                                            onChange={(e) =>
                                                setPixelForm({
                                                    ...pixelForm,
                                                    ga4_id: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            TikTok Pixel ID
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="CXXXXXXXXXXXXXXX"
                                            value={pixelForm.tiktok_id || ''}
                                            onChange={(e) =>
                                                setPixelForm({
                                                    ...pixelForm,
                                                    tiktok_id: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Microsoft Clarity Project ID
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="e.g. abcdef1234"
                                            value={pixelForm.clarity_id || ''}
                                            onChange={(e) =>
                                                setPixelForm({
                                                    ...pixelForm,
                                                    clarity_id: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                        Facebook Domain Verification Code
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Meta tag content value"
                                        value={pixelForm.fb_domain_verification || ''}
                                        onChange={(e) =>
                                            setPixelForm({
                                                ...pixelForm,
                                                fb_domain_verification: e.target.value,
                                            })
                                        }
                                        className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() =>
                                        saveSettingGroup('pixel', pixelForm, 'Pixel & Tracking')
                                    }
                                    className="inline-flex items-center gap-2 rounded-lg bg-[#0a2e1a] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                >
                                    <Save className="h-3.5 w-3.5" />
                                    Save Pixel &amp; Tracking
                                </button>
                            </div>
                        </div>
                    )}

                    {/* 12. SEO & PRODUCT FEED */}
                    {activeSection === 'seo' && (
                        <div className="space-y-5">
                            <div>
                                <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                    SEO &amp; Product Feed
                                </h2>
                                <p className="text-xs text-gray-500">
                                    Manage default Meta Title, Meta Description, OG Image &amp; Catalog CSV Feed
                                </p>
                            </div>

                            <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                    Global SEO &amp; Catalog Product Feed
                                </h3>

                                <div>
                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                        Default Meta Title
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Falaq Food — 100% Pure & Organic Food Store"
                                        value={seoForm.meta_title || ''}
                                        onChange={(e) =>
                                            setSeoForm({ ...seoForm, meta_title: e.target.value })
                                        }
                                        className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                        Default Meta Description
                                    </label>
                                    <textarea
                                        rows={3}
                                        placeholder="Pure honey, organic dates, ghee, herbs, nuts, and natural wellness products delivered across Bangladesh."
                                        value={seoForm.meta_description || ''}
                                        onChange={(e) =>
                                            setSeoForm({
                                                ...seoForm,
                                                meta_description: e.target.value,
                                            })
                                        }
                                        className="w-full rounded-lg border border-gray-200 p-3 text-xs outline-none focus:border-[#139a4b]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                        Social Share (OG) Image URL
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="/images/hero-1.webp"
                                        value={seoForm.og_image || ''}
                                        onChange={(e) =>
                                            setSeoForm({ ...seoForm, og_image: e.target.value })
                                        }
                                        className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                    />
                                </div>

                                <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-gray-800">
                                    <input
                                        type="checkbox"
                                        checked={seoForm.allow_index !== false}
                                        onChange={(e) =>
                                            setSeoForm({
                                                ...seoForm,
                                                allow_index: e.target.checked,
                                            })
                                        }
                                        className="h-4 w-4 accent-[#0a2e1a]"
                                    />
                                    <span>Allow Search Engines (Google/Bing) to index this site</span>
                                </label>

                                <div>
                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                        Facebook Catalog &amp; Google Merchant Product Feed (CSV)
                                    </label>
                                    <div className="flex flex-wrap items-center gap-3">
                                        <input
                                            type="text"
                                            readOnly
                                            value={`${window.location.origin}/api/feed/products.csv`}
                                            className="h-10 flex-1 rounded-lg border border-gray-200 bg-gray-50 px-3 text-xs text-gray-600 outline-none"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                navigator.clipboard?.writeText(
                                                    `${window.location.origin}/api/feed/products.csv`
                                                );
                                                notify('Feed URL copied!');
                                            }}
                                            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0a2e1a] px-4 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                        >
                                            <Copy className="h-3.5 w-3.5" />
                                            <span>Copy Feed URL</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() =>
                                        saveSettingGroup('seo', seoForm, 'SEO & Product Feed')
                                    }
                                    className="inline-flex items-center gap-2 rounded-lg bg-[#0a2e1a] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                >
                                    <Save className="h-3.5 w-3.5" />
                                    Save SEO &amp; Product Feed
                                </button>
                            </div>
                        </div>
                    )}

                    {/* 13. COURIER, SMS & WHATSAPP */}
                    {activeSection === 'courier' && (
                        <div className="space-y-5">
                            <div>
                                <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                    Courier, SMS &amp; WhatsApp
                                </h2>
                                <p className="text-xs text-gray-500">
                                    Set up Steadfast, Pathao, RedX APIs, Bulk SMS Gateway &amp; WhatsApp Widget
                                </p>
                            </div>

                            {/* Card 1: Courier API Integrations */}
                            <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                    Courier API Integrations (Steadfast, Pathao, RedX)
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                    {/* Steadfast Courier */}
                                    <div className="space-y-3 rounded-xl border border-gray-200 p-4">
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs font-extrabold text-[#0a2e1a]">
                                                Steadfast Courier
                                            </p>
                                            <input
                                                type="checkbox"
                                                checked={!!courierForm.steadfast_enabled}
                                                onChange={(e) =>
                                                    setCourierForm({
                                                        ...courierForm,
                                                        steadfast_enabled: e.target.checked,
                                                    })
                                                }
                                                className="h-4 w-4 accent-[#0a2e1a]"
                                            />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="API Key"
                                            value={courierForm.steadfast_key || ''}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    steadfast_key: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                        <input
                                            type="password"
                                            placeholder="Secret Key"
                                            value={courierForm.steadfast_secret || ''}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    steadfast_secret: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    {/* Pathao Courier */}
                                    <div className="space-y-3 rounded-xl border border-gray-200 p-4">
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs font-extrabold text-[#0a2e1a]">
                                                Pathao Courier
                                            </p>
                                            <input
                                                type="checkbox"
                                                checked={!!courierForm.pathao_enabled}
                                                onChange={(e) =>
                                                    setCourierForm({
                                                        ...courierForm,
                                                        pathao_enabled: e.target.checked,
                                                    })
                                                }
                                                className="h-4 w-4 accent-[#0a2e1a]"
                                            />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Client ID"
                                            value={courierForm.pathao_client_id || ''}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    pathao_client_id: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Client Secret"
                                            value={courierForm.pathao_client_secret || ''}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    pathao_client_secret: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Username"
                                            value={courierForm.pathao_username || ''}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    pathao_username: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    {/* RedX Courier */}
                                    <div className="space-y-3 rounded-xl border border-gray-200 p-4">
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs font-extrabold text-[#0a2e1a]">
                                                RedX Courier
                                            </p>
                                            <input
                                                type="checkbox"
                                                checked={!!courierForm.redx_enabled}
                                                onChange={(e) =>
                                                    setCourierForm({
                                                        ...courierForm,
                                                        redx_enabled: e.target.checked,
                                                    })
                                                }
                                                className="h-4 w-4 accent-[#0a2e1a]"
                                            />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="API Access Token"
                                            value={courierForm.redx_token || ''}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    redx_token: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Card 2: SMS Gateway & WhatsApp Floating Widget */}
                            <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                        SMS Gateway &amp; WhatsApp Floating Widget
                                    </h3>
                                    <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-gray-800">
                                        <input
                                            type="checkbox"
                                            checked={!!courierForm.sms_enabled}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    sms_enabled: e.target.checked,
                                                })
                                            }
                                            className="h-4 w-4 accent-[#0a2e1a]"
                                        />
                                        <span>Enable SMS Notifications</span>
                                    </label>
                                </div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            SMS Provider
                                        </label>
                                        <select
                                            value={courierForm.sms_provider || 'BulkSMSBD'}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    sms_provider: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-xs outline-none focus:border-[#139a4b]"
                                        >
                                            <option value="BulkSMSBD">BulkSMSBD</option>
                                            <option value="SSLWireless">SSLWireless</option>
                                            <option value="GreenWeb">GreenWeb</option>
                                            <option value="Twilio">Twilio</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            SMS API Key
                                        </label>
                                        <input
                                            type="text"
                                            value={courierForm.sms_api_key || ''}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    sms_api_key: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Sender ID
                                        </label>
                                        <input
                                            type="text"
                                            value={courierForm.sms_sender_id || ''}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    sms_sender_id: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-3">
                                    <label className="flex h-10 cursor-pointer items-center gap-2 text-xs font-bold text-gray-800">
                                        <input
                                            type="checkbox"
                                            checked={courierForm.whatsapp_enabled !== false}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    whatsapp_enabled: e.target.checked,
                                                })
                                            }
                                            className="h-4 w-4 accent-[#0a2e1a]"
                                        />
                                        <span>Show Floating WhatsApp Chat Button</span>
                                    </label>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            WhatsApp Number
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="+8801733119269"
                                            value={courierForm.whatsapp_number || ''}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    whatsapp_number: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Default Greeting
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Assalamu Alaikum! I want to know about a product..."
                                            value={courierForm.whatsapp_greeting || ''}
                                            onChange={(e) =>
                                                setCourierForm({
                                                    ...courierForm,
                                                    whatsapp_greeting: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() =>
                                        saveSettingGroup(
                                            'courier',
                                            courierForm,
                                            'Courier, SMS & WhatsApp'
                                        )
                                    }
                                    className="inline-flex items-center gap-2 rounded-lg bg-[#0a2e1a] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                >
                                    <Save className="h-3.5 w-3.5" />
                                    Save Courier, SMS &amp; WhatsApp
                                </button>
                            </div>
                        </div>
                    )}

                    {/* 14. PAYMENT GATEWAYS */}
                    {activeSection === 'gateways' && (
                        <div className="space-y-5">
                            <div>
                                <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                    Payment Gateways
                                </h2>
                                <p className="text-xs text-gray-500">
                                    Configure SSLCommerz, bKash Tokenized PG &amp; Stripe API credentials
                                </p>
                            </div>

                            <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                    Online Payment Gateway Credentials
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                    {/* SSLCommerz */}
                                    <div className="space-y-3 rounded-xl border border-gray-200 p-4">
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs font-extrabold text-[#0a2e1a]">
                                                SSLCommerz
                                            </p>
                                            <input
                                                type="checkbox"
                                                checked={!!gatewaysForm.sslcommerz_enabled}
                                                onChange={(e) =>
                                                    setGatewaysForm({
                                                        ...gatewaysForm,
                                                        sslcommerz_enabled: e.target.checked,
                                                    })
                                                }
                                                className="h-4 w-4 accent-[#0a2e1a]"
                                            />
                                        </div>
                                        <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-gray-700">
                                            <input
                                                type="checkbox"
                                                checked={gatewaysForm.sslcommerz_sandbox !== false}
                                                onChange={(e) =>
                                                    setGatewaysForm({
                                                        ...gatewaysForm,
                                                        sslcommerz_sandbox: e.target.checked,
                                                    })
                                                }
                                                className="h-4 w-4 accent-[#0a2e1a]"
                                            />
                                            <span>Sandbox Mode</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Store ID"
                                            value={gatewaysForm.sslcommerz_store_id || ''}
                                            onChange={(e) =>
                                                setGatewaysForm({
                                                    ...gatewaysForm,
                                                    sslcommerz_store_id: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                        <input
                                            type="password"
                                            placeholder="Store Password"
                                            value={gatewaysForm.sslcommerz_store_password || ''}
                                            onChange={(e) =>
                                                setGatewaysForm({
                                                    ...gatewaysForm,
                                                    sslcommerz_store_password: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    {/* bKash Tokenized PG */}
                                    <div className="space-y-3 rounded-xl border border-gray-200 p-4">
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs font-extrabold text-[#0a2e1a]">
                                                bKash Tokenized PG
                                            </p>
                                            <input
                                                type="checkbox"
                                                checked={!!gatewaysForm.bkash_pg_enabled}
                                                onChange={(e) =>
                                                    setGatewaysForm({
                                                        ...gatewaysForm,
                                                        bkash_pg_enabled: e.target.checked,
                                                    })
                                                }
                                                className="h-4 w-4 accent-[#0a2e1a]"
                                            />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="App Key"
                                            value={gatewaysForm.bkash_app_key || ''}
                                            onChange={(e) =>
                                                setGatewaysForm({
                                                    ...gatewaysForm,
                                                    bkash_app_key: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                        <input
                                            type="text"
                                            placeholder="App Secret"
                                            value={gatewaysForm.bkash_app_secret || ''}
                                            onChange={(e) =>
                                                setGatewaysForm({
                                                    ...gatewaysForm,
                                                    bkash_app_secret: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>

                                    {/* Stripe */}
                                    <div className="space-y-3 rounded-xl border border-gray-200 p-4">
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs font-extrabold text-[#0a2e1a]">
                                                Stripe
                                            </p>
                                            <input
                                                type="checkbox"
                                                checked={!!gatewaysForm.stripe_enabled}
                                                onChange={(e) =>
                                                    setGatewaysForm({
                                                        ...gatewaysForm,
                                                        stripe_enabled: e.target.checked,
                                                    })
                                                }
                                                className="h-4 w-4 accent-[#0a2e1a]"
                                            />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Publishable Key (pk_...)"
                                            value={gatewaysForm.stripe_publishable_key || ''}
                                            onChange={(e) =>
                                                setGatewaysForm({
                                                    ...gatewaysForm,
                                                    stripe_publishable_key: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Secret Key (sk_...)"
                                            value={gatewaysForm.stripe_secret_key || ''}
                                            onChange={(e) =>
                                                setGatewaysForm({
                                                    ...gatewaysForm,
                                                    stripe_secret_key: e.target.value,
                                                })
                                            }
                                            className="h-9 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() =>
                                        saveSettingGroup(
                                            'gateways',
                                            gatewaysForm,
                                            'Payment Gateways'
                                        )
                                    }
                                    className="inline-flex items-center gap-2 rounded-lg bg-[#0a2e1a] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                >
                                    <Save className="h-3.5 w-3.5" />
                                    Save Payment Gateways
                                </button>
                            </div>
                        </div>
                    )}

                    {/* 15. FRAUD BLOCK & EXPORT */}
                    {activeSection === 'fraud' && (
                        <div className="space-y-5">
                            <div>
                                <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                    Fraud Block &amp; Export
                                </h2>
                                <p className="text-xs text-gray-500">
                                    Block spam phone numbers or IPs and export Orders &amp; Products in CSV
                                </p>
                            </div>

                            {/* Card 1: Fake Order Prevention & Blocklist */}
                            <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                    Fake Order Prevention &amp; Blocklist
                                </h3>
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Blocked Phone Numbers (one per line)
                                        </label>
                                        <textarea
                                            rows={4}
                                            placeholder="01700000000"
                                            value={fraudForm.blocked_phones || ''}
                                            onChange={(e) =>
                                                setFraudForm({
                                                    ...fraudForm,
                                                    blocked_phones: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-200 p-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Blocked IP Addresses (one per line)
                                        </label>
                                        <textarea
                                            rows={4}
                                            placeholder="192.168.1.1"
                                            value={fraudForm.blocked_ips || ''}
                                            onChange={(e) =>
                                                setFraudForm({
                                                    ...fraudForm,
                                                    blocked_ips: e.target.value,
                                                })
                                            }
                                            className="w-full rounded-lg border border-gray-200 p-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Card 2: Bulk CSV Data Export */}
                            <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                    Bulk CSV Data Export
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    <a
                                        href="/admin/export/orders"
                                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-800 transition hover:border-[#139a4b] hover:bg-gray-50"
                                    >
                                        <Download className="h-3.5 w-3.5" />
                                        <span>Export All Orders (CSV)</span>
                                    </a>
                                    <a
                                        href="/admin/export/products"
                                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-800 transition hover:border-[#139a4b] hover:bg-gray-50"
                                    >
                                        <Download className="h-3.5 w-3.5" />
                                        <span>Export All Products (CSV)</span>
                                    </a>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() =>
                                        saveSettingGroup(
                                            'fraud',
                                            fraudForm,
                                            'Fraud Block & Export'
                                        )
                                    }
                                    className="inline-flex items-center gap-2 rounded-lg bg-[#0a2e1a] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                >
                                    <Save className="h-3.5 w-3.5" />
                                    Save Fraud Block &amp; Export
                                </button>
                            </div>
                        </div>
                    )}

                    {/* 16. ORDER NOTIFICATION */}
                    {activeSection === 'notifications' && (
                        <div className="space-y-5">
                            <div>
                                <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                    Order Notification
                                </h2>
                                <p className="text-xs text-gray-500">
                                    Receive instant email alerts when new orders arrive
                                </p>
                            </div>

                            <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                    Email Alert Settings (Free Gmail SMTP)
                                </h3>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Receive Order Alerts Email
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="orders@falaqfood.com"
                                            value={notifForm.alert_email || ''}
                                            onChange={(e) =>
                                                setNotifForm({
                                                    ...notifForm,
                                                    alert_email: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Sender Gmail
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="your-gmail@gmail.com"
                                            value={notifForm.sender_gmail || ''}
                                            onChange={(e) =>
                                                setNotifForm({
                                                    ...notifForm,
                                                    sender_gmail: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Gmail App Password
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={showNotifPass ? 'text' : 'password'}
                                                placeholder="16-character app password"
                                                value={notifForm.app_password || ''}
                                                onChange={(e) =>
                                                    setNotifForm({
                                                        ...notifForm,
                                                        app_password: e.target.value,
                                                    })
                                                }
                                                className="h-10 w-full rounded-lg border border-gray-200 pl-3 pr-9 text-xs outline-none focus:border-[#139a4b]"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowNotifPass((v) => !v)}
                                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                                            >
                                                {showNotifPass ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-xl border border-gray-200 bg-[#f9fafb] p-4 text-xs leading-relaxed text-gray-600">
                                    <p className="mb-1 font-bold text-gray-800">
                                        How to get a free Gmail App Password:
                                    </p>
                                    <p>
                                        1. Enable 2-Step Verification in your Google Account Security settings.
                                    </p>
                                    <p>
                                        2. Search for &ldquo;App passwords&rdquo;, create one for Mail, and paste the 16-character code above.
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (!notifForm.alert_email || !notifForm.sender_gmail) {
                                                notify('Please enter Receive Email and Sender Gmail first.');
                                                return;
                                            }
                                            notify(`Test email queued for ${notifForm.alert_email}!`);
                                        }}
                                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-800 transition hover:border-[#139a4b] hover:bg-gray-50"
                                    >
                                        <Send className="h-3.5 w-3.5" />
                                        <span>Send Test</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            saveSettingGroup(
                                                'notifications',
                                                notifForm,
                                                'Order Notification settings'
                                            )
                                        }
                                        className="inline-flex items-center gap-2 rounded-lg bg-[#0a2e1a] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                    >
                                        <Save className="h-3.5 w-3.5" />
                                        <span>Save Settings</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 17. ADMIN SETTINGS */}
                    {activeSection === 'settings' && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-xl font-extrabold text-[#0a2e1a]">
                                    Admin Settings
                                </h2>
                                <p className="text-xs text-gray-500">
                                    Update your admin username, email, password, site logo, and browser favicon
                                </p>
                            </div>

                            {/* Card 1: Admin Account & Password */}
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    router.post('/admin/account', adminForm, {
                                        preserveScroll: true,
                                        onSuccess: () => {
                                            setAdminForm((p) => ({ ...p, new_password: '' }));
                                            notify('Admin account updated!');
                                        },
                                    });
                                }}
                                className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <h3 className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0a2e1a]">
                                        <ShieldAlert className="h-4 w-4 text-[#d99b26]" />
                                        <span>Admin Account &amp; Password</span>
                                    </h3>
                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-2 rounded-lg bg-[#e5a93c] px-4 py-2 text-xs font-extrabold text-[#0a2e1a] transition hover:bg-[#d99b26]"
                                    >
                                        <Save className="h-3.5 w-3.5" />
                                        <span>Save Account</span>
                                    </button>
                                </div>

                                <div className="flex items-center gap-4">
                                    {adminForm.avatar ? (
                                        <img
                                            src={adminForm.avatar}
                                            alt="Admin"
                                            className="h-14 w-14 rounded-full border border-gray-200 object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0a2e1a] text-base font-extrabold text-white">
                                            {(adminForm.name || 'AD')
                                                .slice(0, 2)
                                                .toUpperCase()}
                                        </div>
                                    )}
                                    <div className="space-y-1.5">
                                        <p className="text-xs font-bold text-gray-800">
                                            Admin Profile Photo
                                        </p>
                                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-bold text-gray-700 transition hover:border-[#139a4b]">
                                            <Upload className="h-3.5 w-3.5" />
                                            <span>Upload Photo</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (!file) return;
                                                    const reader = new FileReader();
                                                    reader.onload = () => {
                                                        const nextAvatar = reader.result;
                                                        const updated = {
                                                            ...adminForm,
                                                            avatar: nextAvatar,
                                                        };
                                                        setAdminForm(updated);
                                                        router.post('/admin/account', updated, {
                                                            preserveScroll: true,
                                                            onSuccess: () =>
                                                                notify('Admin profile photo updated!'),
                                                        });
                                                    };
                                                    reader.readAsDataURL(file);
                                                }}
                                            />
                                        </label>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Admin Name / Username *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={adminForm.name}
                                            onChange={(e) =>
                                                setAdminForm({ ...adminForm, name: e.target.value })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Admin Email / Login ID *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={adminForm.email}
                                            onChange={(e) =>
                                                setAdminForm({
                                                    ...adminForm,
                                                    email: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            Phone Number
                                        </label>
                                        <input
                                            type="text"
                                            value={adminForm.phone}
                                            onChange={(e) =>
                                                setAdminForm({
                                                    ...adminForm,
                                                    phone: e.target.value,
                                                })
                                            }
                                            className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                            New Password (leave blank to keep current)
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={showAdminPass ? 'text' : 'password'}
                                                value={adminForm.new_password}
                                                onChange={(e) =>
                                                    setAdminForm({
                                                        ...adminForm,
                                                        new_password: e.target.value,
                                                    })
                                                }
                                                placeholder="••••••"
                                                className="h-10 w-full rounded-lg border border-gray-200 pl-3 pr-10 text-xs outline-none focus:border-[#139a4b]"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowAdminPass((p) => !p)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                                            >
                                                {showAdminPass ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>

                            {/* Card 2: Site Title, Brand Logo & Favicon */}
                            <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <h3 className="text-sm font-extrabold text-[#0a2e1a]">
                                        Site Title, Brand Logo &amp; Favicon
                                    </h3>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            saveSettingGroup('branding', brandingForm, 'Branding')
                                        }
                                        className="inline-flex items-center gap-2 rounded-lg bg-[#0a2e1a] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                    >
                                        <Save className="h-3.5 w-3.5" />
                                        <span>Save Branding</span>
                                    </button>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-xs font-bold text-gray-800">
                                        Site Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Falaq Food | Pure & Organic"
                                        value={brandingForm.site_name || ''}
                                        onChange={(e) =>
                                            setBrandingForm({
                                                ...brandingForm,
                                                site_name: e.target.value,
                                            })
                                        }
                                        className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs outline-none focus:border-[#139a4b]"
                                    />
                                </div>

                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div className="space-y-2.5">
                                        <label className="block text-xs font-bold text-gray-800">
                                            Brand Logo
                                        </label>
                                        <div className="flex h-24 items-center justify-center rounded-xl border border-gray-200 bg-[#f9fafb] p-4">
                                            {brandingForm.logo ? (
                                                <img
                                                    src={brandingForm.logo}
                                                    alt="Brand Logo"
                                                    className="max-h-14 object-contain"
                                                />
                                            ) : (
                                                <div className="rounded-lg bg-white px-4 py-2 text-sm font-black tracking-wide text-[#0a2e1a] shadow-xs">
                                                    FALAQ FOOD
                                                </div>
                                            )}
                                        </div>
                                        <label className="flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-white text-xs font-bold text-gray-700 transition hover:border-[#139a4b]">
                                            <Upload className="h-3.5 w-3.5" />
                                            <span>Upload Logo</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (!file) return;
                                                    const reader = new FileReader();
                                                    reader.onload = () =>
                                                        setBrandingForm((p) => ({
                                                            ...p,
                                                            logo: reader.result,
                                                        }));
                                                    reader.readAsDataURL(file);
                                                }}
                                            />
                                        </label>
                                    </div>

                                    <div className="space-y-2.5">
                                        <label className="block text-xs font-bold text-gray-800">
                                            Browser Favicon (Tab Icon)
                                        </label>
                                        <div className="flex h-24 items-center justify-center rounded-xl border border-gray-200 bg-[#f9fafb] p-4">
                                            {brandingForm.favicon ? (
                                                <img
                                                    src={brandingForm.favicon}
                                                    alt="Favicon"
                                                    className="h-10 w-10 rounded-full object-contain"
                                                />
                                            ) : (
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-black text-white">
                                                    F
                                                </div>
                                            )}
                                        </div>
                                        <label className="flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-white text-xs font-bold text-gray-700 transition hover:border-[#139a4b]">
                                            <Upload className="h-3.5 w-3.5" />
                                            <span>Upload Favicon</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (!file) return;
                                                    const reader = new FileReader();
                                                    reader.onload = () =>
                                                        setBrandingForm((p) => ({
                                                            ...p,
                                                            favicon: reader.result,
                                                        }));
                                                    reader.readAsDataURL(file);
                                                }}
                                            />
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
