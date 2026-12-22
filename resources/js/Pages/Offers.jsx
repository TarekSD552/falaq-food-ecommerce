import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Percent } from 'lucide-react';
import Header from '../Components/Header';
import ProductCard from '../Components/ProductCard';
import Footer from '../Components/Footer';
import CartDrawer from '../Components/CartDrawer';
import FloatingCart from '../Components/FloatingCart';
import FlyToCartLayer from '../Components/FlyToCartLayer';
import useCart from '../hooks/useCart';

export default function Offers({ products = [] }) {
    const cart = useCart();

    const handleSearch = (q) => {
        router.get('/shop', q ? { q } : {});
    };

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title="Special Offers - স্পেশাল অফার" />

            <Header
                cartCount={cart.cartCount}
                onCartClick={() => cart.setDrawerOpen(true)}
                onSearch={handleSearch}
            />

            <main className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 sm:py-10">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-xs">
                    <div>
                        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#ff5a5f]/10 px-3 py-1 text-xs font-bold text-[#ff5a5f]">
                            <Percent className="h-3.5 w-3.5" />
                            <span>HOT DEALS & COMBOS</span>
                        </div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-[#0d3b22] sm:text-3xl">
                            Special Offers
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            চলমান সব ডিসকাউন্ট ও কম্বো অফার ({products.length}টি পণ্য)
                        </p>
                    </div>
                    <Link
                        href="/shop"
                        className="rounded-full bg-[#139a4b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0e7c3b]"
                    >
                        View All Products
                    </Link>
                </div>

                {products.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={cart.addToCart}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-emerald-100 bg-white p-12 text-center text-gray-500">
                        এই মুহূর্তে কোনো অফার চলছে না।
                    </div>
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
