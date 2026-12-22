import React from 'react';
import { router } from '@inertiajs/react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';

export default function CartDrawer({
    open,
    onClose,
    items = [],
    cartTotal = 0,
    onUpdateQty,
    onRemove,
    onClear,
}) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
            <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                    <div className="flex items-center gap-2">
                        <ShoppingBag className="h-5 w-5 text-[#139a4b]" />
                        <h2 className="text-lg font-extrabold text-[#0d3b22]">
                            Your Cart ({items.reduce((s, i) => s + i.qty, 0)})
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close cart"
                        className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Drawer Items */}
                <div className="flex-1 overflow-y-auto p-5">
                    {items.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center text-center text-gray-400">
                            <ShoppingBag className="mb-3 h-12 w-12 text-emerald-200" />
                            <p className="text-sm font-medium text-gray-500">
                                আপনার কার্ট এখন খালি!
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center gap-3 rounded-xl border border-emerald-50 bg-[#f7fbf9] p-3"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-14 w-14 shrink-0 rounded-lg bg-white object-contain p-1"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-gray-800">
                                            {item.name}
                                        </p>
                                        <p className="text-sm font-bold text-[#139a4b]">
                                            ৳{Number(item.price * item.qty).toLocaleString('en-US')}
                                        </p>
                                        <div className="mt-1.5 flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => onUpdateQty(item.id, -1)}
                                                className="flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:border-[#139a4b]"
                                            >
                                                <Minus className="h-3 w-3" />
                                            </button>
                                            <span className="min-w-[20px] text-center text-xs font-bold">
                                                {item.qty}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => onUpdateQty(item.id, 1)}
                                                className="flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 hover:border-[#139a4b]"
                                            >
                                                <Plus className="h-3 w-3" />
                                            </button>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => onRemove(item.id)}
                                        aria-label="Remove item"
                                        className="text-gray-400 hover:text-red-500"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Drawer Footer */}
                {items.length > 0 && (
                    <div className="border-t border-gray-100 bg-white p-5">
                        <div className="mb-4 flex items-center justify-between">
                            <span className="text-sm font-semibold text-gray-600">
                                Subtotal
                            </span>
                            <span className="text-xl font-extrabold text-[#139a4b]">
                                ৳{cartTotal.toLocaleString('en-US')}
                            </span>
                        </div>
                        <div className="flex gap-2.5">
                            <button
                                type="button"
                                onClick={onClear}
                                className="rounded-full border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:border-red-300 hover:text-red-600"
                            >
                                Clear
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    onClose();
                                    router.visit('/checkout');
                                }}
                                className="flex-1 rounded-full bg-[#139a4b] py-2.5 text-sm font-bold text-white transition hover:bg-[#0e7c3b]"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
