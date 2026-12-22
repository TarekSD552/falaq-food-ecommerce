import React, { useState } from 'react';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    Check,
    CheckCircle2,
    Clock,
    Copy,
    DollarSign,
    Edit3,
    LayoutGrid,
    LogOut,
    MapPin,
    MessageSquare,
    Package,
    PauseCircle,
    RefreshCw,
    Search,
    ShieldCheck,
    ShoppingBag,
    ShoppingCart,
    Tag,
    Truck,
    User,
    XCircle,
} from 'lucide-react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import FloatingCart from '../Components/FloatingCart';
import CartDrawer from '../Components/CartDrawer';
import FlyToCartLayer from '../Components/FlyToCartLayer';
import useCart from '../hooks/useCart';

const SIDEBAR_TABS = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'reorder', label: 'Reorder', icon: RefreshCw },
    { id: 'coupons', label: 'Coupons', icon: Tag },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare },
    { id: 'profile', label: 'Profile', icon: User },
];

export default function CustomerAccount({ orders = [] }) {
    const { auth } = usePage().props;
    const user = auth?.user || {};
    const cart = useCart();

    const [activeTab, setActiveTab] = useState(() => {
        if (typeof window !== 'undefined') {
            const tab = new URLSearchParams(window.location.search).get('tab');
            if (tab && SIDEBAR_TABS.some((t) => t.id === tab)) {
                return tab;
            }
        }
        return 'dashboard';
    });

    const selectTab = (id) => {
        setActiveTab(id);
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
    const [orderFilter, setOrderFilter] = useState('all');
    const [orderSearch, setOrderSearch] = useState('');
    const [couponTab, setCouponTab] = useState('available');
    const [copiedCoupon, setCopiedCoupon] = useState(false);
    const [editingProfile, setEditingProfile] = useState(false);
    const [editingAddress, setEditingAddress] = useState(false);
    const [profileSavedMsg, setProfileSavedMsg] = useState('');

    const profileForm = useForm({
        name: user.name || '',
        phone: user.phone || '',
        email: user.email && !user.email.endsWith('.local') ? user.email : '',
        address: user.address || '',
    });

    const handleSaveProfile = (e) => {
        e.preventDefault();
        profileForm.post('/account/profile', {
            preserveScroll: true,
            onSuccess: () => {
                setEditingProfile(false);
                setEditingAddress(false);
                setProfileSavedMsg('প্রোফাইল সফলভাবে আপডেট হয়েছে!');
                setTimeout(() => setProfileSavedMsg(''), 2500);
            },
        });
    };

    const handleLogout = () => {
        router.post('/logout');
    };

    const handleSearch = (q) => {
        router.get('/shop', q ? { q } : {});
    };

    const handleReorderOrder = (order) => {
        (order.items || []).forEach((item) => {
            cart.addToCart({
                id: item.product_id || item.id,
                name: item.product_name,
                price: item.price,
                image: item.product?.image || '/images/banner-honey-combo.webp',
            });
        });
        cart.setDrawerOpen(true);
    };

    // Computed Dynamic Stats
    const totalOrders = orders.length;
    const confirmedOrders = orders.filter((o) => o.status === 'confirmed').length;
    const shippedOrders = orders.filter((o) => o.status === 'shipped').length;
    const deliveredOrders = orders.filter((o) => o.status === 'delivered').length;
    const cancelledOrders = orders.filter((o) => o.status === 'cancelled').length;
    const moneySpent = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
    const activeOrders = orders.filter((o) =>
        ['pending', 'confirmed', 'shipped'].includes(o.status)
    );

    const filteredOrders = orders.filter((o) => {
        const matchesStatus =
            orderFilter === 'all' ? true : o.status === orderFilter;
        const matchesSearch = orderSearch.trim()
            ? o.order_number
                  .toLowerCase()
                  .includes(orderSearch.trim().toLowerCase())
            : true;
        return matchesStatus && matchesSearch;
    });

    const memberSince = user.created_at
        ? new Date(user.created_at).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
          })
        : 'Recently joined';

    const userInitial = (user.name || 'U').charAt(0).toUpperCase();

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title="My Account" />

            <Header
                cartCount={cart.cartCount}
                onCartClick={() => cart.setDrawerOpen(true)}
                onSearch={handleSearch}
            />

            <main className="mx-auto max-w-[1320px] px-4 py-7 sm:px-6 sm:py-9">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                    {/* Left Account Sidebar */}
                    <aside className="w-full shrink-0 rounded-2xl border border-emerald-100 bg-white p-5 shadow-xs lg:w-[270px]">
                        {/* User Avatar + Info */}
                        <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0d3b22] text-lg font-extrabold text-white">
                                {userInitial}
                            </span>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-extrabold text-[#0d3b22]">
                                    {user.name}
                                </p>
                                <p className="truncate text-xs text-gray-500">
                                    {user.phone || user.email}
                                </p>
                            </div>
                        </div>

                        <p className="mt-4 px-2 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                            MY ACCOUNT
                        </p>

                        {/* Sidebar Navigation */}
                        <nav className="mt-2 space-y-1">
                            {SIDEBAR_TABS.map((tab) => {
                                const Icon = tab.icon;
                                const isCurrent = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => selectTab(tab.id)}
                                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                                            isCurrent
                                                ? 'border border-[#139a4b]/20 bg-[#e8f5ee] font-bold text-[#0d3b22]'
                                                : 'font-medium text-gray-600 hover:bg-gray-50 hover:text-[#139a4b]'
                                        }`}
                                    >
                                        <Icon
                                            className={`h-4 w-4 ${
                                                isCurrent ? 'text-[#139a4b]' : 'text-gray-400'
                                            }`}
                                        />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </nav>

                        <div className="mt-4 border-t border-gray-100 pt-3">
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-red-500 transition hover:bg-red-50"
                            >
                                <LogOut className="h-4 w-4" />
                                <span>Log out</span>
                            </button>
                        </div>
                    </aside>

                    {/* Right Main Panel */}
                    <div className="min-w-0 flex-1 space-y-6">
                        {profileSavedMsg && (
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-[#0e7c3b]">
                                ✓ {profileSavedMsg}
                            </div>
                        )}

                        {/* TAB 1: DASHBOARD */}
                        {activeTab === 'dashboard' && (
                            <>
                                {/* Greeting Banner */}
                                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                            MY ACCOUNT
                                        </p>
                                        <h1 className="mt-1 text-2xl font-extrabold text-[#0d3b22]">
                                            Hi {user.name?.split(' ')[0] || 'there'} 👋
                                        </h1>
                                        <p className="mt-1 text-sm text-gray-500">
                                            Welcome to your dashboard. Here is everything about your orders at a glance.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => selectTab('orders')}
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#0d3b22] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#139a4b]"
                                    >
                                        <ShoppingBag className="h-4 w-4" />
                                        <span>My Orders</span>
                                    </button>
                                </div>

                                {/* 9 KPI Stat Cards */}
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {[
                                        {
                                            label: 'Total Orders',
                                            value: totalOrders,
                                            icon: ShoppingBag,
                                            topBorder: 'border-t-emerald-500',
                                            iconBg: 'bg-emerald-50 text-emerald-600',
                                        },
                                        {
                                            label: 'Confirmed / Pending',
                                            value: confirmedOrders,
                                            icon: Clock,
                                            topBorder: 'border-t-amber-400',
                                            iconBg: 'bg-amber-50 text-amber-500',
                                        },
                                        {
                                            label: 'On Hold',
                                            value: 0,
                                            icon: PauseCircle,
                                            topBorder: 'border-t-gray-300',
                                            iconBg: 'bg-gray-100 text-gray-500',
                                        },
                                        {
                                            label: 'Processing',
                                            value: confirmedOrders,
                                            icon: Package,
                                            topBorder: 'border-t-purple-500',
                                            iconBg: 'bg-purple-50 text-purple-600',
                                        },
                                        {
                                            label: 'Shipped',
                                            value: shippedOrders,
                                            icon: Truck,
                                            topBorder: 'border-t-blue-500',
                                            iconBg: 'bg-blue-50 text-blue-600',
                                        },
                                        {
                                            label: 'Delivered',
                                            value: deliveredOrders,
                                            icon: CheckCircle2,
                                            topBorder: 'border-t-teal-500',
                                            iconBg: 'bg-teal-50 text-teal-600',
                                        },
                                        {
                                            label: 'Cancelled',
                                            value: cancelledOrders,
                                            icon: XCircle,
                                            topBorder: 'border-t-rose-500',
                                            iconBg: 'bg-rose-50 text-rose-500',
                                        },
                                        {
                                            label: 'Money Spent',
                                            value: `৳${moneySpent.toLocaleString('en-US')}`,
                                            icon: DollarSign,
                                            topBorder: 'border-t-yellow-500',
                                            iconBg: 'bg-yellow-50 text-yellow-600',
                                        },
                                        {
                                            label: 'Cart Items',
                                            value: cart.cartCount,
                                            icon: ShoppingCart,
                                            topBorder: 'border-t-sky-500',
                                            iconBg: 'bg-sky-50 text-sky-600',
                                        },
                                    ].map((stat) => {
                                        const Icon = stat.icon;
                                        return (
                                            <div
                                                key={stat.label}
                                                className={`flex items-center justify-between rounded-2xl border border-emerald-100 border-t-4 ${stat.topBorder} bg-white p-5 shadow-xs`}
                                            >
                                                <span
                                                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.iconBg}`}
                                                >
                                                    <Icon className="h-5 w-5" />
                                                </span>
                                                <div className="text-right">
                                                    <p className="text-2xl font-extrabold text-gray-900">
                                                        {stat.value}
                                                    </p>
                                                    <p className="text-xs font-medium text-gray-500">
                                                        {stat.label}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Recent Orders Box */}
                                <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
                                    <div className="mb-4 flex items-center justify-between">
                                        <div>
                                            <h2 className="text-base font-extrabold text-[#0d3b22]">
                                                Recent Orders
                                            </h2>
                                            <p className="text-xs text-gray-400">
                                                Pending, confirmed and shipped orders
                                            </p>
                                        </div>
                                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#139a4b]">
                                            {activeOrders.length} active
                                        </span>
                                    </div>

                                    {activeOrders.length === 0 ? (
                                        <div className="rounded-2xl border border-dashed border-gray-200 py-10 text-center">
                                            <ShoppingBag className="mx-auto mb-2 h-8 w-8 text-gray-300" />
                                            <p className="text-sm font-bold text-gray-700">
                                                No active orders
                                            </p>
                                            <p className="mt-0.5 text-xs text-gray-400">
                                                Orders that are confirmed or shipped will show up here.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            {activeOrders.slice(0, 4).map((order) => (
                                                <div
                                                    key={order.id}
                                                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-50 bg-[#f7fbf9] p-4"
                                                >
                                                    <div>
                                                        <p className="font-extrabold text-[#139a4b]">
                                                            Order {order.order_number}
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            {(order.items || []).length} items • {order.address}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase text-[#0e7c3b]">
                                                            {order.status}
                                                        </span>
                                                        <span className="font-extrabold text-[#0d3b22]">
                                                            ৳{Number(order.total).toLocaleString('en-US')}
                                                        </span>
                                                        <Link
                                                            href={`/track-order?order=${encodeURIComponent(order.order_number)}`}
                                                            className="text-xs font-bold text-[#139a4b] underline"
                                                        >
                                                            Track
                                                        </Link>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        {/* TAB 2: ORDERS */}
                        {activeTab === 'orders' && (
                            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1f8f4] text-[#139a4b]">
                                            <ShoppingBag className="h-5 w-5" />
                                        </span>
                                        <div>
                                            <h2 className="text-lg font-extrabold text-[#0d3b22]">
                                                My Orders
                                            </h2>
                                            <p className="text-xs text-gray-500">
                                                All your orders in one place.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="relative w-full sm:w-64">
                                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                        <input
                                            type="text"
                                            value={orderSearch}
                                            onChange={(e) => setOrderSearch(e.target.value)}
                                            placeholder="Search by order ID (e.g. #1)"
                                            className="h-9 w-full rounded-xl border border-gray-200 pl-9 pr-3 text-xs outline-none focus:border-[#139a4b]"
                                        />
                                    </div>
                                </div>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {[
                                        { id: 'all', label: 'All' },
                                        { id: 'confirmed', label: 'Confirmed' },
                                        { id: 'shipped', label: 'Shipped' },
                                        { id: 'delivered', label: 'Delivered' },
                                    ].map((pill) => (
                                        <button
                                            key={pill.id}
                                            type="button"
                                            onClick={() => setOrderFilter(pill.id)}
                                            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                                                orderFilter === pill.id
                                                    ? 'bg-[#0d3b22] text-white'
                                                    : 'border border-gray-200 bg-white text-gray-600 hover:border-[#139a4b]'
                                            }`}
                                        >
                                            {pill.label}
                                        </button>
                                    ))}
                                </div>

                                <div className="mt-6">
                                    {filteredOrders.length === 0 ? (
                                        <p className="py-10 text-center text-sm text-gray-400">
                                            No orders found.
                                        </p>
                                    ) : (
                                        <div className="space-y-3">
                                            {filteredOrders.map((order) => (
                                                <div
                                                    key={order.id}
                                                    className="rounded-xl border border-emerald-100 bg-[#f7fbf9] p-4"
                                                >
                                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100 pb-2.5">
                                                        <span className="font-extrabold text-[#139a4b]">
                                                            Order {order.order_number}
                                                        </span>
                                                        <div className="flex items-center gap-2">
                                                            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-[#0e7c3b]">
                                                                {order.status}
                                                            </span>
                                                            <span className="text-sm font-extrabold text-[#0d3b22]">
                                                                ৳{Number(order.total).toLocaleString('en-US')}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="mt-2.5 space-y-1 text-xs text-gray-600">
                                                        {(order.items || []).map((item) => (
                                                            <div key={item.id} className="flex justify-between">
                                                                <span>
                                                                    {item.product_name} × {item.qty}
                                                                </span>
                                                                <span className="font-semibold">
                                                                    ৳{Number(item.line_total).toLocaleString('en-US')}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <div className="mt-3 flex items-center justify-end gap-3">
                                                        <Link
                                                            href={`/track-order?order=${encodeURIComponent(order.order_number)}`}
                                                            className="text-xs font-bold text-[#139a4b] hover:underline"
                                                        >
                                                            Track Order
                                                        </Link>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleReorderOrder(order)}
                                                            className="inline-flex items-center gap-1.5 rounded-full bg-[#139a4b] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#0e7c3b]"
                                                        >
                                                            <RefreshCw className="h-3 w-3" />
                                                            <span>Reorder</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* TAB 3: REORDER */}
                        {activeTab === 'reorder' && (
                            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
                                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5ee] text-[#139a4b]">
                                        <RefreshCw className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <h2 className="text-lg font-extrabold text-[#0d3b22]">
                                            Quick Reorder
                                        </h2>
                                        <p className="text-xs text-gray-500">
                                            আগের অর্ডার করা পণ্য এক ক্লিকেই আবার কার্টে যোগ করুন
                                        </p>
                                    </div>
                                </div>

                                {orders.length === 0 ? (
                                    <div className="py-12 text-center">
                                        <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f5ee] text-[#139a4b]">
                                            <RefreshCw className="h-6 w-6" />
                                        </span>
                                        <p className="text-base font-bold text-gray-800">
                                            No past orders to reorder yet
                                        </p>
                                        <p className="mx-auto mt-1 max-w-md text-xs text-gray-500">
                                            Place an order first, then you can reorder your favourite organic foods with one click anytime.
                                        </p>
                                        <Link
                                            href="/shop"
                                            className="mt-5 inline-block rounded-xl bg-[#0d3b22] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#139a4b]"
                                        >
                                            Start shopping
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="mt-5 space-y-3">
                                        {orders.map((order) => (
                                            <div
                                                key={order.id}
                                                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-[#f7fbf9] p-4"
                                            >
                                                <div>
                                                    <p className="font-bold text-[#0d3b22]">
                                                        Order {order.order_number}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        {(order.items || [])
                                                            .map((i) => `${i.product_name} (×${i.qty})`)
                                                            .join(', ')}
                                                    </p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => handleReorderOrder(order)}
                                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#139a4b] px-4 py-2 text-xs font-bold text-white hover:bg-[#0e7c3b]"
                                                >
                                                    <RefreshCw className="h-3.5 w-3.5" />
                                                    <span>Reorder All</span>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB 4: COUPONS */}
                        {activeTab === 'coupons' && (
                            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5ee] text-[#139a4b]">
                                        <Tag className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <h2 className="text-lg font-extrabold text-[#0d3b22]">
                                            My Coupons
                                        </h2>
                                        <p className="text-xs text-gray-500">
                                            Copy a coupon code and use it on your next order.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {['available', 'used'].map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => setCouponTab(t)}
                                            className={`rounded-full px-4 py-1.5 text-xs font-bold capitalize transition ${
                                                couponTab === t
                                                    ? 'border border-[#0d3b22] bg-[#e8f5ee] text-[#0d3b22]'
                                                    : 'border border-gray-200 text-gray-500'
                                            }`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>

                                {couponTab === 'available' ? (
                                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-emerald-300 bg-[#f7fbf9] p-5">
                                        <div>
                                            <span className="inline-block rounded-md bg-[#0d3b22] px-3 py-1 text-xs font-extrabold tracking-wider text-white">
                                                FALAQ100
                                            </span>
                                            <p className="mt-2 text-base font-extrabold text-[#0d3b22]">
                                                ৳100 OFF on any order
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                Use code FALAQ100 at checkout or mention in Order Note.
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    navigator.clipboard?.writeText('FALAQ100');
                                                    setCopiedCoupon(true);
                                                    setTimeout(() => setCopiedCoupon(false), 1800);
                                                }}
                                                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-4 py-2 text-xs font-bold text-[#139a4b]"
                                            >
                                                {copiedCoupon ? (
                                                    <>
                                                        <Check className="h-3.5 w-3.5" />
                                                        <span>Copied</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Copy className="h-3.5 w-3.5" />
                                                        <span>Copy</span>
                                                    </>
                                                )}
                                            </button>
                                            <Link
                                                href="/shop"
                                                className="rounded-xl bg-[#0d3b22] px-4 py-2 text-xs font-bold text-white hover:bg-[#139a4b]"
                                            >
                                                Use Now
                                            </Link>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="py-10 text-center text-sm text-gray-400">
                                        No used coupons yet.
                                    </p>
                                )}
                            </div>
                        )}

                        {/* TAB 5: REVIEWS */}
                        {activeTab === 'reviews' && (
                            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
                                <div className="border-b border-gray-100 pb-4">
                                    <h2 className="text-lg font-extrabold text-[#0d3b22]">
                                        My Reviews
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        What you said about the orders you received.
                                    </p>
                                </div>

                                <div className="py-12 text-center">
                                    <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f5ee] text-[#139a4b]">
                                        <MessageSquare className="h-6 w-6" />
                                    </span>
                                    <p className="text-base font-bold text-gray-800">
                                        No reviews yet
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Once an order is delivered, you can rate it from My Orders.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => selectTab('orders')}
                                        className="mt-5 rounded-xl bg-[#0d3b22] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#139a4b]"
                                    >
                                        Go to My Orders
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* TAB 6: PROFILE */}
                        {activeTab === 'profile' && (
                            <div className="space-y-5">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#139a4b] shadow-2xs">
                                        <User className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <h2 className="text-lg font-extrabold text-[#0d3b22]">
                                            My Profile
                                        </h2>
                                        <p className="text-xs text-gray-500">
                                            Your account details and delivery addresses.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    {/* Left: Profile Details Card */}
                                    <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
                                        <div className="text-center">
                                            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0d3b22] text-2xl font-extrabold text-white">
                                                {userInitial}
                                            </span>
                                            <h3 className="mt-3 text-lg font-extrabold text-[#0d3b22]">
                                                {user.name}
                                            </h3>
                                            <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-gray-500">
                                                <span>{user.phone || user.email}</span>
                                                <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 font-bold text-[#139a4b]">
                                                    <ShieldCheck className="h-3 w-3" /> Verified
                                                </span>
                                            </p>

                                            <button
                                                type="button"
                                                onClick={() => setEditingProfile((prev) => !prev)}
                                                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0d3b22] py-2.5 text-sm font-bold text-white transition hover:bg-[#139a4b]"
                                            >
                                                <Edit3 className="h-4 w-4" />
                                                <span>{editingProfile ? 'Cancel Edit' : 'Edit profile'}</span>
                                            </button>
                                        </div>

                                        {editingProfile ? (
                                            <form onSubmit={handleSaveProfile} className="mt-5 space-y-3">
                                                <div>
                                                    <label className="text-[11px] font-bold uppercase text-gray-500">
                                                        Full Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        value={profileForm.data.name}
                                                        onChange={(e) =>
                                                            profileForm.setData('name', e.target.value)
                                                        }
                                                        className="mt-1 h-10 w-full rounded-xl border border-emerald-200 px-3 text-sm outline-none focus:border-[#139a4b]"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-[11px] font-bold uppercase text-gray-500">
                                                        Phone Number
                                                    </label>
                                                    <input
                                                        type="tel"
                                                        value={profileForm.data.phone}
                                                        onChange={(e) =>
                                                            profileForm.setData('phone', e.target.value)
                                                        }
                                                        className="mt-1 h-10 w-full rounded-xl border border-emerald-200 px-3 text-sm outline-none focus:border-[#139a4b]"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-[11px] font-bold uppercase text-gray-500">
                                                        Email
                                                    </label>
                                                    <input
                                                        type="email"
                                                        value={profileForm.data.email}
                                                        onChange={(e) =>
                                                            profileForm.setData('email', e.target.value)
                                                        }
                                                        className="mt-1 h-10 w-full rounded-xl border border-emerald-200 px-3 text-sm outline-none focus:border-[#139a4b]"
                                                    />
                                                </div>
                                                <button
                                                    type="submit"
                                                    disabled={profileForm.processing}
                                                    className="h-10 w-full rounded-xl bg-[#139a4b] text-sm font-bold text-white hover:bg-[#0e7c3b]"
                                                >
                                                    Save Changes
                                                </button>
                                            </form>
                                        ) : (
                                            <div className="mt-5 space-y-2.5">
                                                <div className="rounded-xl bg-[#f7fbf9] p-3">
                                                    <p className="text-[10px] font-bold uppercase text-gray-400">
                                                        FULL NAME
                                                    </p>
                                                    <p className="text-sm font-bold text-gray-800">
                                                        {user.name}
                                                    </p>
                                                </div>
                                                <div className="rounded-xl bg-[#f7fbf9] p-3">
                                                    <p className="text-[10px] font-bold uppercase text-gray-400">
                                                        PHONE NUMBER
                                                    </p>
                                                    <p className="text-sm font-bold text-gray-800">
                                                        {user.phone || 'Not added'}
                                                    </p>
                                                </div>
                                                <div className="rounded-xl bg-[#f7fbf9] p-3">
                                                    <p className="text-[10px] font-bold uppercase text-gray-400">
                                                        EMAIL
                                                    </p>
                                                    <p className="text-sm font-bold text-gray-800">
                                                        {user.email && !user.email.endsWith('.local')
                                                            ? user.email
                                                            : 'Not added'}
                                                    </p>
                                                </div>
                                                <div className="rounded-xl bg-[#f7fbf9] p-3">
                                                    <p className="text-[10px] font-bold uppercase text-gray-400">
                                                        MEMBER SINCE
                                                    </p>
                                                    <p className="text-sm font-bold text-gray-800">
                                                        {memberSince}
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Right: Saved Addresses Card */}
                                    <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
                                        <div className="flex items-start gap-2.5">
                                            <MapPin className="mt-0.5 h-5 w-5 text-[#139a4b]" />
                                            <div>
                                                <h3 className="text-base font-extrabold text-[#0d3b22]">
                                                    Saved addresses
                                                </h3>
                                                <p className="text-xs text-gray-500">
                                                    Your default address is used first when you order.
                                                </p>
                                            </div>
                                        </div>

                                        {editingAddress ? (
                                            <form onSubmit={handleSaveProfile} className="mt-5 space-y-3">
                                                <textarea
                                                    rows={3}
                                                    value={profileForm.data.address}
                                                    onChange={(e) =>
                                                        profileForm.setData('address', e.target.value)
                                                    }
                                                    placeholder="বাসা নং, রোড, এলাকা, থানা ও জেলা..."
                                                    className="w-full rounded-xl border border-emerald-200 p-3 text-sm outline-none focus:border-[#139a4b]"
                                                />
                                                <div className="flex gap-2">
                                                    <button
                                                        type="submit"
                                                        disabled={profileForm.processing}
                                                        className="rounded-xl bg-[#139a4b] px-5 py-2 text-xs font-bold text-white hover:bg-[#0e7c3b]"
                                                    >
                                                        Save Address
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setEditingAddress(false)}
                                                        className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-600"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </form>
                                        ) : (
                                            <div className="mt-5 rounded-xl border border-emerald-100 bg-[#f7fbf9] p-4">
                                                <div className="flex items-center justify-between">
                                                    <span className="rounded-md bg-[#0d3b22] px-2.5 py-0.5 text-[11px] font-bold text-white">
                                                        Default
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => setEditingAddress(true)}
                                                        className="text-xs font-bold text-[#139a4b] hover:underline"
                                                    >
                                                        Edit
                                                    </button>
                                                </div>
                                                <p className="mt-2.5 text-sm font-medium text-gray-700">
                                                    {user.address ||
                                                        orders[0]?.address ||
                                                        'No saved address yet. Click Edit to add your address.'}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <FloatingCart
                cartTotal={cart.cartTotal}
                onClick={() => cart.setDrawerOpen(true)}
            />

            <CartDrawer
                open={cart.drawerOpen}
                onClose={() => cart.setDrawerOpen(false)}
                items={cart.items}
                cartTotal={cart.cartTotal}
                onUpdateQty={cart.updateQty}
                onRemove={cart.removeItem}
                onClear={cart.clearCart}
            />

            <FlyToCartLayer />
            <Footer />
        </div>
    );
}
