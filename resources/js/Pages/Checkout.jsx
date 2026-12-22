import React, { useEffect, useState } from 'react';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    Banknote,
    Check,
    CheckCircle2,
    Copy,
    Lock,
    MapPin,
    Minus,
    Phone,
    Plus,
    ShoppingBag,
    Trash2,
    Truck,
    Upload,
    User,
    X,
} from 'lucide-react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import useCart from '../hooks/useCart';

const PAYMENT_NUMBERS = {
    bkash: {
        label: 'bKash (Personal / Send Money)',
        number: '01711-000000',
        accent: 'border-[#E2136E]/30 bg-[#E2136E]/5',
        badge: 'bg-[#E2136E] text-white',
    },
    nagad: {
        label: 'Nagad (Personal / Send Money)',
        number: '01711-000000',
        accent: 'border-[#ED1C24]/30 bg-[#FFF5F2]',
        badge: 'bg-[#ED1C24] text-white',
    },
    rocket: {
        label: 'Rocket (Personal / Send Money)',
        number: '01711-000000-1',
        accent: 'border-[#8C3494]/30 bg-[#8C3494]/5',
        badge: 'bg-[#8C3494] text-white',
    },
};

function BkashIcon() {
    return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
            <rect width="36" height="36" rx="8" fill="#E2136E" />
            <path
                d="M17.5 8L12 16.5L18.5 18L17.5 8Z"
                fill="#FFFFFF"
                opacity="0.95"
            />
            <path
                d="M18.5 18L26 15.5L21 21L18.5 18Z"
                fill="#FDE047"
            />
            <path
                d="M12 16.5L18.5 18L14 27.5L12 16.5Z"
                fill="#FFFFFF"
                opacity="0.8"
            />
            <path
                d="M18.5 18L21 21L14 27.5L18.5 18Z"
                fill="#F472B6"
            />
        </svg>
    );
}

function NagadIcon() {
    return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
            <rect width="36" height="36" rx="8" fill="#FFF3E0" />
            <circle cx="18" cy="18" r="11" fill="#ED1C24" />
            <path
                d="M18 9C21 12.5 22.5 15.5 21 19.5C19.8 22.5 16.5 24 14 25C15.5 21.5 15 18.5 13 16C14.8 14.5 16.8 12.2 18 9Z"
                fill="#F7941D"
            />
            <circle cx="18.5" cy="16.5" r="2.2" fill="#FFFFFF" />
        </svg>
    );
}

function RocketIcon() {
    return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
            <rect width="36" height="36" rx="8" fill="#8C3494" />
            <path
                d="M23.5 10.5C20 11 16.5 13 14.2 16.2L11 17L12.8 19.8L16.2 23.2L19 25L19.8 21.8C23 19.5 25 16 25.5 12.5L23.5 10.5Z"
                fill="#FFFFFF"
            />
            <circle cx="19.5" cy="16.5" r="2" fill="#8C3494" />
            <path d="M11 25L14 22L15 24L11 25Z" fill="#FDE047" />
        </svg>
    );
}

function CardIcon() {
    return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
            <rect width="36" height="36" rx="8" fill="#1E293B" />
            <rect x="6" y="10" width="24" height="16" rx="2.5" fill="#334155" />
            <rect x="6" y="13.5" width="24" height="3" fill="#0F172A" />
            <circle cx="22.5" cy="21" r="2.8" fill="#EB001B" />
            <circle cx="25.5" cy="21" r="2.8" fill="#F79E1B" opacity="0.9" />
            <rect x="8.5" y="19.5" width="6" height="3" rx="0.8" fill="#FACC15" />
        </svg>
    );
}

export default function Checkout() {
    const { props } = usePage();
    const shippingCfg = props?.siteSettings?.shipping || {};
    const dhakaCharge = Number(shippingCfg.dhaka_charge ?? 60);
    const outsideCharge = Number(shippingCfg.outside_charge ?? 120);
    const dynamicZones =
        Array.isArray(shippingCfg.zones) && shippingCfg.zones.length > 0
            ? shippingCfg.zones.filter((z) => z.active !== false)
            : [
                  {
                      id: 'dhaka',
                      name: 'Inside Dhaka (ঢাকার ভেতরে)',
                      rate: dhakaCharge,
                      free_above: 2000,
                  },
                  {
                      id: 'outside',
                      name: 'Outside Dhaka (ঢাকার বাইরে)',
                      rate: outsideCharge,
                      free_above: 3000,
                  },
              ];

    const paymentNumbers = {
        bkash: {
            ...PAYMENT_NUMBERS.bkash,
            number: shippingCfg.bkash_number || PAYMENT_NUMBERS.bkash.number,
        },
        nagad: {
            ...PAYMENT_NUMBERS.nagad,
            number: shippingCfg.nagad_number || PAYMENT_NUMBERS.nagad.number,
        },
        rocket: {
            ...PAYMENT_NUMBERS.rocket,
            number: shippingCfg.rocket_number || PAYMENT_NUMBERS.rocket.number,
        },
    };

    const cart = useCart();
    const [submitting, setSubmitting] = useState(false);
    const [copied, setCopied] = useState(false);
    const [screenshotPreview, setScreenshotPreview] = useState(null);
    const [couponInput, setCouponInput] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [couponMsg, setCouponMsg] = useState('');

    const { data, setData, errors } = useForm({
        customer_name: '',
        phone: '',
        address: '',
        delivery_area: dynamicZones[0]?.id || 'dhaka',
        payment_method: 'cod',
        sender_number: '',
        transaction_id: '',
        payment_screenshot: null,
        note: '',
    });

    const selectedZone =
        dynamicZones.find((z) => z.id === data.delivery_area) || dynamicZones[0];
    const zoneBaseRate = selectedZone ? Number(selectedZone.rate ?? 0) : dhakaCharge;
    const zoneFreeAbove = selectedZone ? Number(selectedZone.free_above ?? 0) : 0;
    const deliveryCharge =
        zoneFreeAbove > 0 && cart.cartTotal >= zoneFreeAbove ? 0 : zoneBaseRate;
    const discountAmount = appliedCoupon
        ? Math.round((cart.cartTotal * appliedCoupon.discount_percent) / 100)
        : 0;
    const grandTotal =
        Math.max(0, cart.cartTotal - discountAmount) +
        (cart.items.length > 0 ? deliveryCharge : 0);
    const isMfs = ['bkash', 'nagad', 'rocket'].includes(data.payment_method);
    const activeMfs = paymentNumbers[data.payment_method];

    // Auto-save incomplete checkout draft when customer types name or phone
    useEffect(() => {
        if (cart.items.length === 0) return;
        if (!data.customer_name.trim() && data.phone.trim().length < 5) return;

        const timer = setTimeout(() => {
            const csrf =
                document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
            fetch('/checkout/draft', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrf,
                },
                body: JSON.stringify({
                    customer_name: data.customer_name,
                    phone: data.phone,
                    address: data.address,
                    items: cart.items,
                }),
            }).catch(() => {});
        }, 700);

        return () => clearTimeout(timer);
    }, [data.customer_name, data.phone, data.address, cart.items]);

    const handleCopyNumber = (num) => {
        navigator.clipboard?.writeText(num.replace(/-/g, ''));
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    const handleScreenshotChange = (e) => {
        const file = e.target.files?.[0] || null;
        setData('payment_screenshot', file);
        if (file) {
            setScreenshotPreview(URL.createObjectURL(file));
        } else {
            setScreenshotPreview(null);
        }
    };

    const handleApplyCoupon = async () => {
        if (!couponInput.trim()) {
            setAppliedCoupon(null);
            setCouponMsg('Please enter a coupon code.');
            return;
        }
        setCouponMsg('');
        const csrf =
            document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
        try {
            const res = await fetch('/checkout/coupon', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrf,
                },
                body: JSON.stringify({
                    code: couponInput.trim(),
                    subtotal: cart.cartTotal,
                }),
            });
            const json = await res.json();
            if (res.ok && json.valid) {
                setAppliedCoupon(json);
                setCouponMsg(json.message);
            } else {
                setAppliedCoupon(null);
                setCouponMsg(json.message || 'Invalid coupon code.');
            }
        } catch {
            setCouponMsg('Could not verify coupon.');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (cart.items.length === 0) return;

        setSubmitting(true);
        router.post(
            '/checkout',
            {
                ...data,
                coupon_code: appliedCoupon?.code || '',
                items: cart.items.map((item) => ({
                    id: item.id,
                    qty: item.qty,
                })),
            },
            {
                forceFormData: true,
                onFinish: () => setSubmitting(false),
            }
        );
    };

    const handleSearch = (q) => {
        router.get('/shop', q ? { q } : {});
    };

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title="Checkout - অর্ডার সম্পন্ন করুন" />

            <Header cartCount={cart.cartCount} onSearch={handleSearch} />

            <main className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 sm:py-10">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-[#0d3b22] sm:text-3xl">
                            Checkout
                            <span className="mt-1.5 block h-1 w-16 rounded-full bg-gradient-to-r from-[#139a4b] to-[#65c466]" />
                        </h1>
                        <p className="mt-2 text-sm text-gray-500">
                            সঠিক নাম, ফোন নম্বর ও ডেলিভারি ঠিকানা দিয়ে অর্ডার কনফার্ম করুন
                        </p>
                    </div>

                    <Link
                        href="/shop"
                        className="text-sm font-semibold text-[#139a4b] hover:underline"
                    >
                        ← Continue Shopping
                    </Link>
                </div>

                {cart.items.length === 0 ? (
                    <div className="rounded-3xl border border-emerald-100 bg-white p-12 text-center shadow-xs">
                        <ShoppingBag className="mx-auto mb-3 h-14 w-14 text-emerald-200" />
                        <h2 className="text-xl font-bold text-[#0d3b22]">
                            আপনার কার্ট এখন খালি!
                        </h2>
                        <p className="mt-1.5 text-sm text-gray-500">
                            চেকআউট করতে প্রথমে শপ থেকে পছন্দের পণ্য কার্টে যোগ করুন।
                        </p>
                        <Link
                            href="/shop"
                            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#139a4b] px-7 py-2.5 text-sm font-bold text-white transition hover:bg-[#0e7c3b]"
                        >
                            <span>Browse Products</span>
                        </Link>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start"
                    >
                        {/* Left: Billing & Delivery Form (7 cols) */}
                        <div className="space-y-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
                            <h2 className="border-b border-gray-100 pb-3 text-lg font-extrabold text-[#0d3b22]">
                                ১. ডেলিভারি তথ্য (Delivery Details)
                            </h2>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-600">
                                        Full Name *
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
                                        <input
                                            type="text"
                                            required
                                            value={data.customer_name}
                                            onChange={(e) => setData('customer_name', e.target.value)}
                                            placeholder="আপনার পূর্ণ নাম"
                                            className="h-11 w-full rounded-xl border border-emerald-200 pl-10 pr-4 text-sm outline-none focus:border-[#139a4b] focus:ring-2 focus:ring-[#139a4b]/15"
                                        />
                                    </div>
                                    {errors.customer_name && (
                                        <p className="mt-1 text-xs text-red-500">{errors.customer_name}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-600">
                                        Phone Number *
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
                                        <input
                                            type="tel"
                                            required
                                            value={data.phone}
                                            onChange={(e) => setData('phone', e.target.value)}
                                            placeholder="017XXXXXXXX"
                                            className="h-11 w-full rounded-xl border border-emerald-200 pl-10 pr-4 text-sm outline-none focus:border-[#139a4b] focus:ring-2 focus:ring-[#139a4b]/15"
                                        />
                                    </div>
                                    {errors.phone && (
                                        <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
                                    )}
                                </div>
                            </div>

                            {/* Delivery Area Selector */}
                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-gray-600">
                                    Delivery Area *
                                </label>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {dynamicZones.map((area) => {
                                        const selected = data.delivery_area === area.id;
                                        const isFree =
                                            Number(area.free_above) > 0 &&
                                            cart.cartTotal >= Number(area.free_above);
                                        return (
                                            <button
                                                key={area.id}
                                                type="button"
                                                onClick={() => setData('delivery_area', area.id)}
                                                className={`flex items-center justify-between rounded-xl border-2 px-4 py-3 text-left transition ${
                                                    selected
                                                        ? 'border-[#139a4b] bg-[#f1f8f4]'
                                                        : 'border-gray-200 bg-white hover:border-emerald-200'
                                                }`}
                                            >
                                                <div className="flex items-center gap-2.5">
                                                    <Truck
                                                        className={`h-4 w-4 ${
                                                            selected ? 'text-[#139a4b]' : 'text-gray-400'
                                                        }`}
                                                    />
                                                    <div>
                                                        <span className="block text-sm font-bold text-gray-800">
                                                            {area.name}
                                                        </span>
                                                        {area.estimated_days && (
                                                            <span className="block text-[11px] text-gray-500">
                                                                {area.estimated_days}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <span className="text-sm font-extrabold text-[#139a4b]">
                                                    {isFree ? 'FREE' : `৳${Number(area.rate ?? 0)}`}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Full Address */}
                            <div>
                                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-600">
                                    Full Delivery Address *
                                </label>
                                <div className="relative">
                                    <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                                    <textarea
                                        required
                                        rows={2}
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                        placeholder="বাসা নং, রোড, এলাকা, থানা ও জেলা লিখুন..."
                                        className="w-full rounded-xl border border-emerald-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#139a4b] focus:ring-2 focus:ring-[#139a4b]/15"
                                    />
                                </div>
                                {errors.address && (
                                    <p className="mt-1 text-xs text-red-500">{errors.address}</p>
                                )}
                            </div>

                            {/* Payment Method (5 Options with Authentic Icons) */}
                            <div>
                                <h2 className="mb-3 border-b border-gray-100 pb-2 text-lg font-extrabold text-[#0d3b22]">
                                    ২. পেমেন্ট মেথড (Payment Method)
                                </h2>
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                                    {[
                                        {
                                            id: 'cod',
                                            label: 'Cash on Delivery',
                                            sub: 'হাতে পেয়ে পেমেন্ট',
                                            icon: (
                                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e8f5ee] text-[#139a4b]">
                                                    <Banknote className="h-5 w-5" />
                                                </span>
                                            ),
                                        },
                                        {
                                            id: 'bkash',
                                            label: 'bKash',
                                            sub: 'বিকাশ পেমেন্ট',
                                            icon: <BkashIcon />,
                                        },
                                        {
                                            id: 'nagad',
                                            label: 'Nagad',
                                            sub: 'নগদ পেমেন্ট',
                                            icon: <NagadIcon />,
                                        },
                                        {
                                            id: 'rocket',
                                            label: 'Rocket',
                                            sub: 'রকেট পেমেন্ট',
                                            icon: <RocketIcon />,
                                        },
                                        {
                                            id: 'card',
                                            label: 'Card',
                                            sub: 'ভিসা / মাস্টারকার্ড',
                                            icon: <CardIcon />,
                                        },
                                    ].map((pm) => {
                                        const selected = data.payment_method === pm.id;
                                        return (
                                            <button
                                                key={pm.id}
                                                type="button"
                                                onClick={() => setData('payment_method', pm.id)}
                                                className={`flex flex-col items-start rounded-xl border-2 p-3 text-left transition ${
                                                    selected
                                                        ? 'border-[#139a4b] bg-[#f1f8f4] shadow-2xs'
                                                        : 'border-gray-200 bg-white hover:border-emerald-200'
                                                }`}
                                            >
                                                {pm.icon}
                                                <span className="mt-2 text-xs font-bold text-gray-900 sm:text-[13px]">
                                                    {pm.label}
                                                </span>
                                                <span className="text-[10px] text-gray-500">
                                                    {pm.sub}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Dynamic MFS Payment Panel (bKash / Nagad / Rocket) */}
                                {isMfs && activeMfs && (
                                    <div
                                        className={`mt-4 rounded-2xl border-2 p-4 sm:p-5 ${activeMfs.accent}`}
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200/70 pb-3">
                                            <div>
                                                <span
                                                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${activeMfs.badge}`}
                                                >
                                                    {activeMfs.label}
                                                </span>
                                                <p className="mt-1.5 text-xs text-gray-600 sm:text-sm">
                                                    নিচের নম্বরে মোট{' '}
                                                    <strong className="text-[#0d3b22]">
                                                        ৳{grandTotal.toLocaleString('en-US')}
                                                    </strong>{' '}
                                                    Send Money করে নিচে Transaction ID ও স্ক্রিনশট দিন:
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 shadow-2xs">
                                                <span className="text-base font-extrabold tracking-wide text-[#0d3b22]">
                                                    {activeMfs.number}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleCopyNumber(activeMfs.number)}
                                                    className="inline-flex items-center gap-1 rounded-lg bg-[#f1f8f4] px-2.5 py-1 text-xs font-bold text-[#139a4b] transition hover:bg-[#139a4b] hover:text-white"
                                                >
                                                    {copied ? (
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
                                            </div>
                                        </div>

                                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                            <div>
                                                <label className="mb-1 block text-xs font-bold text-gray-700">
                                                    Sender Number *
                                                </label>
                                                <input
                                                    type="tel"
                                                    required={isMfs}
                                                    value={data.sender_number}
                                                    onChange={(e) =>
                                                        setData('sender_number', e.target.value)
                                                    }
                                                    placeholder="যে নম্বর থেকে টাকা পাঠিয়েছেন"
                                                    className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3.5 text-sm outline-none focus:border-[#139a4b]"
                                                />
                                                {errors.sender_number && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {errors.sender_number}
                                                    </p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="mb-1 block text-xs font-bold text-gray-700">
                                                    Transaction ID (TrxID) *
                                                </label>
                                                <input
                                                    type="text"
                                                    required={isMfs}
                                                    value={data.transaction_id}
                                                    onChange={(e) =>
                                                        setData('transaction_id', e.target.value)
                                                    }
                                                    placeholder="e.g. 9K7A4B2C1D"
                                                    className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3.5 text-sm uppercase outline-none focus:border-[#139a4b]"
                                                />
                                                {errors.transaction_id && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {errors.transaction_id}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Payment Screenshot Upload */}
                                        <div className="mt-4">
                                            <label className="mb-1.5 block text-xs font-bold text-gray-700">
                                                Payment Screenshot (SS) — Optional / Recommended
                                            </label>
                                            <div className="flex flex-wrap items-center gap-4">
                                                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#139a4b] bg-white px-4 py-2.5 text-xs font-bold text-[#139a4b] transition hover:bg-[#f1f8f4]">
                                                    <Upload className="h-4 w-4" />
                                                    <span>
                                                        {screenshotPreview
                                                            ? 'Change Screenshot'
                                                            : 'Upload Payment Screenshot'}
                                                    </span>
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleScreenshotChange}
                                                        className="hidden"
                                                    />
                                                </label>

                                                {screenshotPreview && (
                                                    <div className="relative">
                                                        <img
                                                            src={screenshotPreview}
                                                            alt="Payment screenshot preview"
                                                            className="h-14 w-14 rounded-xl border border-emerald-200 object-cover"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setScreenshotPreview(null);
                                                                setData('payment_screenshot', null);
                                                            }}
                                                            aria-label="Remove screenshot"
                                                            className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white shadow-xs"
                                                        >
                                                            <X className="h-3 w-3" />
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                            {errors.payment_screenshot && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {errors.payment_screenshot}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {data.payment_method === 'card' && (
                                    <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 sm:text-sm">
                                        অর্ডার কনফার্ম করার পর আপনি নিরাপদ <strong>SSLCommerz (Visa / MasterCard / Amex)</strong> পেমেন্ট গেটওয়ে দিয়ে পেমেন্ট সম্পন্ন করতে পারবেন।
                                    </div>
                                )}
                            </div>

                            {/* Order Note */}
                            <div>
                                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-600">
                                    Order Note (Optional)
                                </label>
                                <input
                                    type="text"
                                    value={data.note}
                                    onChange={(e) => setData('note', e.target.value)}
                                    placeholder="ডেলিভারি সম্পর্কে কোনো বিশেষ নির্দেশনা থাকলে লিখুন..."
                                    className="h-11 w-full rounded-xl border border-emerald-200 px-4 text-sm outline-none focus:border-[#139a4b]"
                                />
                            </div>
                        </div>

                        {/* Right: Order Summary (5 cols) */}
                        <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-xs sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
                            <h2 className="border-b border-gray-100 pb-3 text-lg font-extrabold text-[#0d3b22]">
                                Order Summary ({cart.cartCount} items)
                            </h2>

                            <div className="mt-4 max-h-[320px] space-y-3 overflow-y-auto pr-1">
                                {cart.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center gap-3 rounded-xl border border-emerald-50 bg-[#f7fbf9] p-3"
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-12 w-12 shrink-0 rounded-lg bg-white object-contain p-1"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-xs font-semibold text-gray-800 sm:text-sm">
                                                {item.name}
                                            </p>
                                            <div className="mt-1 flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => cart.updateQty(item.id, -1)}
                                                    className="flex h-5 w-5 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:border-[#139a4b]"
                                                >
                                                    <Minus className="h-3 w-3" />
                                                </button>
                                                <span className="text-xs font-bold">{item.qty}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => cart.updateQty(item.id, 1)}
                                                    className="flex h-5 w-5 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:border-[#139a4b]"
                                                >
                                                    <Plus className="h-3 w-3" />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-[#139a4b]">
                                                ৳{(item.price * item.qty).toLocaleString('en-US')}
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => cart.removeItem(item.id)}
                                                aria-label="Remove item"
                                                className="mt-1 text-gray-400 hover:text-red-500"
                                            >
                                                <Trash2 className="ml-auto h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Coupon Code */}
                            <div className="mt-5 border-t border-gray-100 pt-4">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Coupon code (optional)"
                                        value={couponInput}
                                        onChange={(e) => setCouponInput(e.target.value)}
                                        className="h-10 flex-1 rounded-xl border border-emerald-200 px-3 text-xs uppercase outline-none focus:border-[#139a4b]"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleApplyCoupon}
                                        className="h-10 rounded-xl bg-[#0d3b22] px-4 text-xs font-bold text-white transition hover:bg-[#139a4b]"
                                    >
                                        Apply
                                    </button>
                                </div>
                                {couponMsg && (
                                    <p
                                        className={`mt-1.5 text-xs font-semibold ${
                                            appliedCoupon ? 'text-[#139a4b]' : 'text-red-500'
                                        }`}
                                    >
                                        {couponMsg}
                                    </p>
                                )}
                            </div>

                            {/* Totals */}
                            <div className="mt-4 space-y-2.5 border-t border-gray-100 pt-4 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-gray-800">
                                        ৳{cart.cartTotal.toLocaleString('en-US')}
                                    </span>
                                </div>
                                {discountAmount > 0 && (
                                    <div className="flex justify-between text-[#139a4b]">
                                        <span>
                                            Discount ({appliedCoupon.code} -{appliedCoupon.discount_percent}%)
                                        </span>
                                        <span className="font-bold">
                                            -৳{discountAmount.toLocaleString('en-US')}
                                        </span>
                                    </div>
                                )}
                                <div className="flex justify-between text-gray-600">
                                    <span>Delivery Charge</span>
                                    <span className="font-semibold text-gray-800">
                                        ৳{deliveryCharge}
                                    </span>
                                </div>
                                <div className="flex justify-between border-t border-gray-100 pt-3 text-base font-extrabold text-[#0d3b22]">
                                    <span>Total Payable</span>
                                    <span className="text-xl text-[#139a4b]">
                                        ৳{grandTotal.toLocaleString('en-US')}
                                    </span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="animate-buy-now relative mt-6 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#139a4b] to-[#16a34a] px-6 text-sm font-bold text-white transition disabled:opacity-60"
                            >
                                <span
                                    aria-hidden="true"
                                    className="animate-buy-now-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                                />
                                <CheckCircle2 className="relative z-10 h-5 w-5" />
                                <span className="relative z-10">
                                    {submitting
                                        ? 'Confirming Order...'
                                        : `Confirm Order (৳${grandTotal.toLocaleString('en-US')})`}
                                </span>
                            </button>

                            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-gray-400">
                                <Lock className="h-3.5 w-3.5 text-[#139a4b]" />
                                <span>100% Secure Checkout &amp; Cash on Delivery</span>
                            </p>
                        </div>
                    </form>
                )}
            </main>

            <Footer />
        </div>
    );
}
