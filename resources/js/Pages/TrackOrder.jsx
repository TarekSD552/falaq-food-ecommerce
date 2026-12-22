import React, { useEffect, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { CheckCircle2, Package, Search, Truck } from 'lucide-react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

export default function TrackOrder({ searchedOrder = '', order = null }) {
    const [orderCode, setOrderCode] = useState(searchedOrder || '');

    useEffect(() => {
        setOrderCode(searchedOrder || '');
    }, [searchedOrder]);

    const handleTrack = (e) => {
        e.preventDefault();
        if (!orderCode.trim()) return;
        router.get(
            '/track-order',
            { order: orderCode.trim() },
            { preserveScroll: true }
        );
    };

    const handleSearch = (q) => {
        router.get('/shop', q ? { q } : {});
    };

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title="Track Order - অর্ডার ট্র্যাক করুন" />

            <Header cartCount={0} onSearch={handleSearch} />

            <main className="mx-auto max-w-[780px] px-4 py-10 sm:px-6 sm:py-14">
                <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-10">
                    <div className="mb-6 text-center">
                        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#139a4b]/10 text-[#139a4b]">
                            <Truck className="h-7 w-7" />
                        </div>
                        <h1 className="text-2xl font-extrabold text-[#0d3b22] sm:text-3xl">
                            Track Your Order
                        </h1>
                        <p className="mt-1.5 text-sm text-gray-500">
                            আপনার Order ID (যেমন: #1, #2) অথবা ফোন নম্বর দিয়ে ডেলিভারির বর্তমান অবস্থা জানুন
                        </p>
                    </div>

                    <form onSubmit={handleTrack} className="flex flex-col gap-3 sm:flex-row">
                        <input
                            type="text"
                            required
                            value={orderCode}
                            onChange={(e) => setOrderCode(e.target.value)}
                            placeholder="Order ID (e.g. #1) or Phone Number"
                            className="h-11 flex-1 rounded-full border border-emerald-200 px-5 text-sm outline-none focus:border-[#139a4b] focus:ring-2 focus:ring-[#139a4b]/15"
                        />
                        <button
                            type="submit"
                            className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#139a4b] px-7 text-sm font-bold text-white transition hover:bg-[#0e7c3b]"
                        >
                            <Search className="h-4 w-4" />
                            <span>Track Order</span>
                        </button>
                    </form>

                    {order ? (
                        <div className="mt-8 rounded-2xl border border-emerald-100 bg-[#f7fbf9] p-5 sm:p-6">
                            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100 pb-3">
                                <div className="flex items-center gap-2">
                                    <Package className="h-5 w-5 text-[#139a4b]" />
                                    <span className="text-base font-extrabold text-[#0d3b22]">
                                        Order {order.order_number}
                                    </span>
                                </div>
                                <span className="rounded-full bg-[#139a4b]/15 px-3 py-1 text-xs font-extrabold uppercase text-[#0e7c3b]">
                                    {order.status}
                                </span>
                            </div>

                            <div className="mb-4 grid grid-cols-1 gap-2 text-xs text-gray-600 sm:grid-cols-2 sm:text-sm">
                                <p>
                                    <strong>Customer:</strong> {order.customer_name}
                                </p>
                                <p>
                                    <strong>Phone:</strong> {order.phone}
                                </p>
                                <p className="sm:col-span-2">
                                    <strong>Address:</strong> {order.address}
                                </p>
                            </div>

                            {/* Progress Steps */}
                            <div className="mb-5 space-y-3 border-t border-emerald-100 pt-4">
                                {[
                                    { label: 'Order Placed (Processing)', done: true },
                                    {
                                        label: 'Order Confirmed by Store',
                                        done: ['confirmed', 'shipped', 'delivered'].includes(order.status),
                                    },
                                    {
                                        label: 'Packed & Handed to Courier (Shipped)',
                                        done: ['shipped', 'delivered'].includes(order.status),
                                    },
                                    {
                                        label: 'Out for Delivery / Delivered',
                                        done: order.status === 'delivered',
                                    },
                                ].map((step, i) => (
                                    <div key={i} className="flex items-center gap-2.5 text-sm">
                                        <CheckCircle2
                                            className={`h-5 w-5 shrink-0 ${
                                                step.done ? 'text-[#139a4b]' : 'text-gray-300'
                                            }`}
                                        />
                                        <span
                                            className={
                                                step.done
                                                    ? 'font-semibold text-gray-800'
                                                    : 'text-gray-400'
                                            }
                                        >
                                            {step.label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Ordered Items */}
                            {order.items && order.items.length > 0 && (
                                <div className="border-t border-emerald-100 pt-3">
                                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                                        Ordered Items
                                    </p>
                                    <div className="space-y-1.5 text-sm">
                                        {order.items.map((item) => (
                                            <div key={item.id} className="flex justify-between">
                                                <span className="text-gray-700">
                                                    {item.product_name} × <strong>{item.qty}</strong>
                                                </span>
                                                <span className="font-bold text-gray-900">
                                                    ৳{Number(item.line_total).toLocaleString('en-US')}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-3 flex justify-between border-t border-emerald-100 pt-2.5 text-base font-extrabold text-[#0d3b22]">
                                        <span>Total Payable</span>
                                        <span className="text-[#139a4b]">
                                            ৳{Number(order.total).toLocaleString('en-US')}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        searchedOrder && (
                            <p className="mt-6 rounded-xl bg-red-50 p-4 text-center text-sm font-medium text-red-600">
                                &ldquo;{searchedOrder}&rdquo; নম্বরে কোনো অর্ডার পাওয়া যায়নি। দয়া করে সঠিক Order ID (যেমন: #1) বা ফোন নম্বর দিন।
                            </p>
                        )
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}
