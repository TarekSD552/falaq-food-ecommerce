import React, { useRef, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import {
    Banknote,
    Box,
    Check,
    ChevronLeft,
    ChevronRight,
    MessageCircle,
    Minus,
    PhoneCall,
    Plus,
    ShieldCheck,
    ShoppingCart,
    Truck,
} from 'lucide-react';
import Header from '../Components/Header';
import ProductCard from '../Components/ProductCard';
import Footer from '../Components/Footer';
import FloatingCart from '../Components/FloatingCart';
import CartDrawer from '../Components/CartDrawer';
import FlyToCartLayer from '../Components/FlyToCartLayer';
import useCart from '../hooks/useCart';

const CATEGORY_LABELS = {
    honey: 'Honey',
    'dry-food': 'Dry Food',
    'mix-food': 'Mix Food',
    'nuts-seeds': 'Nuts & Seeds',
    pickle: 'Pickle (আচার)',
    dates: 'Dates (খেজুর)',
    masala: 'Masala (মসলা কম্বো)',
    jaggery: 'Jaggery (গুড়)',
    ghee: 'Pure Ghee',
    tea: 'Tea',
};

function formatPrice(amount) {
    return `৳${Number(amount).toLocaleString('en-US')}`;
}

export default function ProductShow({ product, relatedProducts = [] }) {
    const cart = useCart();
    const imgRef = useRef(null);
    const [qty, setQty] = useState(1);
    const [justAdded, setJustAdded] = useState(false);
    const [activeTab, setActiveTab] = useState('description');
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const fallbackExtras = [
        '/images/banner-honey-combo.webp',
        '/images/banner-ghee.webp',
        '/images/banner-gur.webp',
        '/images/banner-masala-combo.webp',
    ];

    const galleryImages = Array.from(
        new Set([
            product.image,
            ...(Array.isArray(product.gallery) ? product.gallery : []),
            ...fallbackExtras,
        ].filter(Boolean))
    ).slice(0, 4);

    const currentImage = galleryImages[activeImageIndex] || product.image;

    const handleSearch = (q) => {
        router.get('/shop', q ? { q } : {});
    };

    const handleAddWithQty = (openDrawer = false) => {
        const rect = imgRef.current ? imgRef.current.getBoundingClientRect() : null;
        for (let i = 0; i < qty; i++) {
            cart.addToCart(product, i === 0 ? rect : null);
        }
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 950);
        if (openDrawer) {
            setTimeout(() => cart.setDrawerOpen(true), 250);
        }
    };

    const savings =
        product.old_price && product.old_price > product.price
            ? product.old_price - product.price
            : 0;

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title={product.name} />

            <Header
                cartCount={cart.cartCount}
                onCartClick={() => cart.setDrawerOpen(true)}
                onSearch={handleSearch}
            />

            <main className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 sm:py-8">
                {/* Breadcrumb */}
                <nav
                    aria-label="Breadcrumb"
                    className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-gray-500 sm:text-sm"
                >
                    <Link href="/" className="hover:text-[#139a4b]">
                        Home
                    </Link>
                    <ChevronRight className="h-3.5 w-3.5" />
                    <Link href="/shop" className="hover:text-[#139a4b]">
                        Shop
                    </Link>
                    <ChevronRight className="h-3.5 w-3.5" />
                    <Link
                        href={`/shop?category=${product.category}`}
                        className="hover:text-[#139a4b]"
                    >
                        {CATEGORY_LABELS[product.category] || product.category}
                    </Link>
                    <ChevronRight className="h-3.5 w-3.5" />
                    <span className="truncate font-semibold text-[#0d3b22]">
                        {product.name}
                    </span>
                </nav>

                {/* Main 2-Column Product Card */}
                <div className="grid grid-cols-1 gap-8 rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12">
                    {/* Left: Product Image Gallery */}
                    <div className="lg:col-span-5">
                        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-emerald-50 bg-[#f7fbf9] p-6">
                            {product.discount_percent && (
                                <span className="absolute right-4 top-4 z-10 rounded-lg bg-[#ef4444] px-3 py-1 text-xs font-bold text-white shadow-xs">
                                    -{product.discount_percent}% OFF
                                </span>
                            )}
                            <img
                                ref={imgRef}
                                src={currentImage}
                                alt={product.name}
                                className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
                            />

                            {galleryImages.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveImageIndex((i) =>
                                                i === 0 ? galleryImages.length - 1 : i - 1
                                            )
                                        }
                                        aria-label="Previous product image"
                                        className="absolute left-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#139a4b] shadow-sm transition hover:bg-white"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveImageIndex((i) =>
                                                i === galleryImages.length - 1 ? 0 : i + 1
                                            )
                                        }
                                        aria-label="Next product image"
                                        className="absolute right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#139a4b] shadow-sm transition hover:bg-white"
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Gallery Thumbnails */}
                        {galleryImages.length > 1 && (
                            <div className="mt-3 grid grid-cols-4 gap-2.5">
                                {galleryImages.map((imgUrl, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => setActiveImageIndex(idx)}
                                        className={`aspect-square overflow-hidden rounded-xl border-2 bg-[#f7fbf9] p-1.5 transition-all ${
                                            idx === activeImageIndex
                                                ? 'border-[#139a4b] ring-2 ring-[#139a4b]/20'
                                                : 'border-emerald-100 opacity-75 hover:border-[#139a4b]/50 hover:opacity-100'
                                        }`}
                                    >
                                        <img
                                            src={imgUrl}
                                            alt={`${product.name} view ${idx + 1}`}
                                            className="h-full w-full object-contain"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                    </div>

                    {/* Right: Product Info & Actions */}
                    <div className="flex flex-col justify-between lg:col-span-7">
                        <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                                <Link
                                    href={`/shop?category=${product.category}`}
                                    className="rounded-full bg-[#139a4b]/10 px-3 py-1 text-xs font-bold text-[#139a4b] hover:bg-[#139a4b] hover:text-white transition"
                                >
                                    {CATEGORY_LABELS[product.category] || product.category}
                                </Link>
                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                                        product.stock > 0
                                            ? 'bg-emerald-50 text-[#0e7c3b]'
                                            : 'bg-red-50 text-red-600'
                                    }`}
                                >
                                    {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                                </span>
                            </div>

                            <h1 className="mt-3 text-2xl font-extrabold leading-snug text-[#0d3b22] sm:text-3xl">
                                {product.name}
                            </h1>

                            {/* Price Row */}
                            <div className="mt-4 flex flex-wrap items-center gap-3">
                                <span className="text-3xl font-extrabold text-[#139a4b] sm:text-[34px]">
                                    {formatPrice(product.price)}
                                </span>
                                {product.old_price && (
                                    <span className="text-lg font-medium text-gray-400 line-through">
                                        {formatPrice(product.old_price)}
                                    </span>
                                )}
                                {product.discount_percent && (
                                    <span className="rounded-md bg-[#ef4444] px-2.5 py-1 text-xs font-bold text-white">
                                        -{product.discount_percent}% OFF
                                    </span>
                                )}
                            </div>

                            {/* Quantity (Left) + Add to Cart (Right) + Buy Now (Below) */}
                            <div className="mt-6 flex flex-col gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 shrink-0 items-center rounded-full border border-gray-200 bg-white px-2 shadow-2xs">
                                        <button
                                            type="button"
                                            onClick={() => setQty((q) => Math.max(1, q - 1))}
                                            aria-label="Decrease quantity"
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition hover:bg-emerald-50 hover:text-[#139a4b]"
                                        >
                                            <Minus className="h-4 w-4" />
                                        </button>
                                        <span className="min-w-[34px] text-center text-base font-bold text-gray-800">
                                            {qty}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setQty((q) => q + 1)}
                                            aria-label="Increase quantity"
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition hover:bg-emerald-50 hover:text-[#139a4b]"
                                        >
                                            <Plus className="h-4 w-4" />
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleAddWithQty(false)}
                                        className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold shadow-xs transition-all active:scale-[0.99] ${
                                            justAdded
                                                ? 'bg-[#0d3b22] text-white'
                                                : 'bg-[#fbbf24] text-gray-900 hover:bg-[#f59e0b]'
                                        }`}
                                    >
                                        {justAdded ? (
                                            <>
                                                <Check className="h-4 w-4 text-[#4ade80]" />
                                                <span>Added to Cart!</span>
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart className="h-5 w-5" />
                                                <span>Add to Cart</span>
                                            </>
                                        )}
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleAddWithQty(true)}
                                    className="animate-buy-now relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#139a4b] to-[#16a34a] px-6 text-sm font-bold text-white transition hover:from-[#0e7c3b] hover:to-[#139a4b] active:scale-[0.98]"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="animate-buy-now-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                                    />
                                    <Box className="relative z-10 h-5 w-5" />
                                    <span className="relative z-10">Buy Now</span>
                                </button>
                            </div>

                            {/* Secondary Contact Buttons: Call for Order + Order via WhatsApp */}
                            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <a
                                    href="tel:09613821489"
                                    className="flex h-11 items-center justify-center gap-2.5 rounded-full border border-[#139a4b]/50 bg-[#e8f5ee] px-5 text-sm font-bold text-[#0d3b22] transition hover:border-[#139a4b] hover:bg-[#dcfce7]"
                                >
                                    <PhoneCall className="h-4 w-4 shrink-0 text-[#139a4b]" />
                                    <span>Call for Order</span>
                                </a>

                                <a
                                    href={`https://wa.me/8809613821489?text=${encodeURIComponent(
                                        `হ্যালো, আমি "${product.name}" (${qty} পিস) অর্ডার করতে চাই।`
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-11 items-center justify-center gap-2.5 rounded-full border border-[#139a4b]/50 bg-[#e8f5ee] px-5 text-sm font-bold text-[#0d3b22] transition hover:border-[#139a4b] hover:bg-[#dcfce7]"
                                >
                                    <MessageCircle className="h-4 w-4 shrink-0 text-[#16a34a]" />
                                    <span>Order via WhatsApp</span>
                                </a>
                            </div>

                            {/* Bottom 3 Trust Features */}
                            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-gray-100 pt-6 text-center">
                                <div className="flex flex-col items-center">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5ee] text-[#139a4b]">
                                        <Truck className="h-5 w-5" />
                                    </span>
                                    <p className="mt-2 text-xs font-bold text-gray-900 sm:text-sm">
                                        Fast Delivery
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-gray-500">
                                        ২৪-৪৮ ঘণ্টার মধ্যে দ্রুত ডেলিভারি
                                    </p>
                                </div>

                                <div className="flex flex-col items-center">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5ee] text-[#139a4b]">
                                        <Banknote className="h-5 w-5" />
                                    </span>
                                    <p className="mt-2 text-xs font-bold text-gray-900 sm:text-sm">
                                        Cash on Delivery
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-gray-500">
                                        পণ্য হাতে পেয়ে পেমেন্ট করুন
                                    </p>
                                </div>

                                <div className="flex flex-col items-center">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f5ee] text-[#139a4b]">
                                        <ShieldCheck className="h-5 w-5" />
                                    </span>
                                    <p className="mt-2 text-xs font-bold text-gray-900 sm:text-sm">
                                        Quality Guarantee
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-gray-500">
                                        স্বাদ ও মানের নিশ্চয়তা
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Tabs: Description / Delivery */}
                <div className="mt-8 rounded-3xl border border-emerald-100 bg-white p-6 shadow-xs sm:p-8">
                    <div className="flex flex-wrap gap-3 border-b border-gray-100 pb-4">
                        {[
                            { id: 'description', label: 'পণের বিবরণ (Description)' },
                            { id: 'delivery', label: 'ডেলিভারি ও রিটার্ন নীতি' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                                    activeTab === tab.id
                                        ? 'bg-[#139a4b] text-white'
                                        : 'bg-[#f1f8f4] text-gray-700 hover:text-[#139a4b]'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
                        {activeTab === 'description' ? (
                            <div className="space-y-3 whitespace-pre-line">
                                {product.description ? (
                                    <p>{product.description}</p>
                                ) : (
                                    <>
                                        <p>
                                            <strong>{product.name}</strong> — Falaq Food-এর প্রতিটি পণ্য বাছাইকৃত উৎস থেকে সংগ্রহ করে নিজস্ব তত্ত্বাবধানে প্যাকেজিং করা হয়, যাতে গুণগত মান ও প্রাকৃতিক স্বাদ অক্ষুণ্ণ থাকে।
                                        </p>
                                        <ul className="list-disc space-y-1.5 pl-5">
                                            <li>কোনো প্রকার কৃত্রিম রং, প্রিজারভেটিভ বা কেমিক্যাল ব্যবহার করা হয়নি।</li>
                                            <li>পরিষ্কার-পরিচ্ছন্ন ও ফুড-গ্রেড এয়ারটাইট প্যাকেজিং।</li>
                                            <li>পরিবারের শিশু ও বয়স্ক সবার জন্য নিরাপদ।</li>
                                        </ul>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div className="space-y-2.5">
                                <p>• ঢাকার ভেতরে ২৪–৪৮ ঘণ্টার মধ্যে হোম ডেলিভারি।</p>
                                <p>• ঢাকার বাইরে ২–৪ কার্যদিবসের মধ্যে কুরিয়ার/হোম ডেলিভারি।</p>
                                <p>• পণ্য হাতে পেয়ে ডেলিভারি ম্যানের সামনে দেখে বুঝে টাকা পরিশোধ করার সুবিধা (Cash on Delivery)।</p>
                                <p>• কোনো সমস্যা থাকলে ৭ দিনের মধ্যে সহজ রিটার্ন বা এক্সচেঞ্জ গ্যারান্টি।</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section className="mt-12">
                        <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-[#0d3b22]">
                            Related Products
                            <span className="mt-1.5 block h-1 w-16 rounded-full bg-gradient-to-r from-[#139a4b] to-[#65c466]" />
                        </h2>
                        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
                            {relatedProducts.map((item) => (
                                <ProductCard
                                    key={item.id}
                                    product={item}
                                    onAddToCart={cart.addToCart}
                                />
                            ))}
                        </div>
                    </section>
                )}
            </main>

            <Footer />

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
        </div>
    );
}
