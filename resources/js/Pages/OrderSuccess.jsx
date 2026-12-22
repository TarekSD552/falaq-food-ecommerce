import React, { useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import {
    CheckCircle2,
    CreditCard,
    MapPin,
    PackageCheck,
    Phone,
    Printer,
    ShoppingBag,
    Sparkles,
    Truck,
    User,
} from 'lucide-react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import useCart from '../hooks/useCart';

const PAYMENT_LABELS = {
    cod: 'Cash on Delivery',
    bkash: 'bKash',
    nagad: 'Nagad',
    rocket: 'Rocket',
    card: 'Card (SSLCommerz)',
};

export default function OrderSuccess({ order }) {
    const cart = useCart();

    useEffect(() => {
        cart.clearCart();
    }, []);

    const handleSearch = (q) => {
        router.get('/shop', q ? { q } : {});
    };

    const orderDate = order.created_at
        ? new Date(order.created_at).toLocaleString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
          })
        : '';

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title={`Thank You - Order ${order.order_number}`} />

            <Header cartCount={0} onSearch={handleSearch} />

            <main className="mx-auto max-w-[960px] px-4 py-8 sm:px-6 sm:py-12">
                <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-md">
                    {/* Celebratory Top Banner */}
                    <div className="relative bg-gradient-to-br from-[#0d3b22] via-[#139a4b] to-[#16a34a] px-6 py-10 text-center text-white sm:px-10">
                        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white/15 ring-8 ring-white/10 backdrop-blur-xs">
                            <CheckCircle2 className="h-11 w-11 text-[#86efac]" />
                        </div>

                        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider uppercase text-emerald-100">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Thank You For Your Order</span>
                        </div>

                        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                            ধন্যবাদ, {order.customer_name}!
                        </h1>
                        <p className="mt-1.5 text-sm text-emerald-50/90 sm:text-base">
                            আপনার অর্ডারটি সফলভাবে কনফার্ম করা হয়েছে। খুব শীঘ্রই ডেলিভারির জন্য প্রস্তুত করা হবে।
                        </p>

                        {/* Order ID Pill */}
                        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-white px-6 py-3 text-[#0d3b22] shadow-lg">
                            <div className="text-left">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                    Order ID
                                </p>
                                <p className="text-xl font-extrabold text-[#139a4b]">
                                    {order.order_number}
                                </p>
                            </div>
                            <span className="h-8 w-px bg-gray-200" />
                            <div className="text-left">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                    Date
                                </p>
                                <p className="text-xs font-bold text-gray-700 sm:text-sm">
                                    {orderDate}
                                </p>
                            </div>
                            <span className="h-8 w-px bg-gray-200" />
                            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold uppercase text-[#0e7c3b]">
                                {order.status}
                            </span>
                        </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6 sm:p-10">
                        {/* Order Progress Bar */}
                        <div className="mb-8 grid grid-cols-4 gap-2 rounded-2xl border border-emerald-100 bg-[#f7fbf9] p-4 text-center">
                            {[
                                { label: 'Order Placed', active: true },
                                { label: 'Confirmed', active: true },
                                { label: 'On the Way', active: false },
                                { label: 'Delivered', active: false },
                            ].map((step, i) => (
                                <div key={i} className="flex flex-col items-center">
                                    <span
                                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                                            step.active
                                                ? 'bg-[#139a4b] text-white'
                                                : 'bg-gray-200 text-gray-500'
                                        }`}
                                    >
                                        {step.active ? '✓' : i + 1}
                                    </span>
                                    <span
                                        className={`mt-1.5 text-[11px] font-bold sm:text-xs ${
                                            step.active ? 'text-[#0d3b22]' : 'text-gray-400'
                                        }`}
                                    >
                                        {step.label}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* 2-Column Details */}
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                            {/* Left: Customer & Payment Details */}
                            <div className="space-y-3 rounded-2xl border border-emerald-100 bg-[#f7fbf9] p-5 md:col-span-5">
                                <h2 className="border-b border-emerald-100 pb-2 text-sm font-extrabold uppercase tracking-wider text-[#0d3b22]">
                                    Delivery &amp; Payment Info
                                </h2>

                                <div className="flex items-start gap-2.5 text-sm">
                                    <User className="mt-0.5 h-4 w-4 shrink-0 text-[#139a4b]" />
                                    <div>
                                        <p className="text-xs text-gray-400">Customer</p>
                                        <p className="font-semibold text-gray-800">
                                            {order.customer_name}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2.5 text-sm">
                                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#139a4b]" />
                                    <div>
                                        <p className="text-xs text-gray-400">Phone</p>
                                        <p className="font-semibold text-gray-800">{order.phone}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2.5 text-sm">
                                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#139a4b]" />
                                    <div>
                                        <p className="text-xs text-gray-400">Delivery Address</p>
                                        <p className="font-medium text-gray-700">{order.address}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2.5 text-sm">
                                    <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#139a4b]" />
                                    <div>
                                        <p className="text-xs text-gray-400">Payment Method</p>
                                        <p className="font-bold text-[#0d3b22]">
                                            {PAYMENT_LABELS[order.payment_method] || order.payment_method}
                                        </p>
                                        {order.transaction_id && (
                                            <p className="mt-0.5 text-xs text-gray-500">
                                                TrxID: <strong className="text-gray-700">{order.transaction_id}</strong>
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Right: Ordered Items Summary */}
                            <div className="rounded-2xl border border-emerald-100 bg-white p-5 md:col-span-7">
                                <h2 className="flex items-center gap-2 border-b border-gray-100 pb-2 text-sm font-extrabold uppercase tracking-wider text-[#0d3b22]">
                                    <PackageCheck className="h-4 w-4 text-[#139a4b]" />
                                    <span>Order Items</span>
                                </h2>

                                <div className="mt-3 divide-y divide-gray-100">
                                    {(order.items || []).map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between py-2.5 text-sm"
                                        >
                                            <div>
                                                <p className="font-semibold text-gray-800">
                                                    {item.product_name}
                                                </p>
                                                <p className="text-xs text-gray-400">
                                                    ৳{Number(item.price).toLocaleString('en-US')} × {item.qty}
                                                </p>
                                            </div>
                                            <span className="font-bold text-gray-900">
                                                ৳{Number(item.line_total).toLocaleString('en-US')}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-4 space-y-2 border-t border-gray-100 pt-3 text-sm">
                                    <div className="flex justify-between text-gray-500">
                                        <span>Subtotal</span>
                                        <span>৳{Number(order.subtotal).toLocaleString('en-US')}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-500">
                                        <span>Delivery Charge</span>
                                        <span>৳{order.delivery_charge}</span>
                                    </div>
                                    <div className="flex justify-between border-t border-gray-100 pt-2.5 text-base font-extrabold text-[#0d3b22]">
                                        <span>Total Amount</span>
                                        <span className="text-xl text-[#139a4b]">
                                            ৳{Number(order.total).toLocaleString('en-US')}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                            <button
                                type="button"
                                onClick={() => window.print()}
                                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-bold text-gray-700 transition hover:border-[#139a4b] hover:text-[#139a4b]"
                            >
                                <Printer className="h-4 w-4" />
                                <span>Print Receipt</span>
                            </button>

                            <Link
                                href={`/track-order?order=${encodeURIComponent(order.order_number)}`}
                                className="inline-flex items-center gap-2 rounded-full border border-[#139a4b] bg-[#e8f5ee] px-6 py-2.5 text-sm font-bold text-[#0e7c3b] transition hover:bg-[#139a4b] hover:text-white"
                            >
                                <Truck className="h-4 w-4" />
                                <span>Track Order</span>
                            </Link>

                            <Link
                                href="/shop"
                                className="inline-flex items-center gap-2 rounded-full bg-[#139a4b] px-7 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#0e7c3b]"
                            >
                                <ShoppingBag className="h-4 w-4" />
                                <span>Continue Shopping</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
