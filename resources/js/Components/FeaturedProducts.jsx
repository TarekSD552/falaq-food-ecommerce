import React from 'react';
import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function FeaturedProducts({ products = [], onAddToCart }) {
    return (
        <section className="w-full bg-[#f1f8f4] pb-14 pt-2 sm:pb-16">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
                {/* Section Title */}
                <div className="mb-6">
                    <h2 className="text-2xl font-extrabold tracking-tight text-[#0d3b22] sm:text-[28px]">
                        Featured Products
                        <span className="mt-1.5 block h-1 w-16 rounded-full bg-gradient-to-r from-[#139a4b] to-[#65c466]" />
                    </h2>
                </div>

                {/* 5-Column Responsive Product Grid (Newest added products appear first) */}
                {products.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={onAddToCart}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-emerald-100 bg-white p-10 text-center text-gray-500">
                        এখনো কোনো প্রোডাক্ট যোগ করা হয়নি।
                    </div>
                )}

                {/* Centered VIEW MORE > Pill Button -> Links to /shop */}
                <div className="mt-10 flex justify-center">
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#139a4b]/60 bg-white px-7 py-2.5 text-sm font-bold tracking-wide text-[#0e7c3b] shadow-xs transition-all hover:border-[#139a4b] hover:bg-[#139a4b] hover:text-white"
                    >
                        <span>VIEW MORE</span>
                        <ChevronRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
