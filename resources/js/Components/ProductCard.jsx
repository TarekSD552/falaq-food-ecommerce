import React, { useRef, useState } from 'react';
import { Link } from '@inertiajs/react';
import { Check, ShoppingCart } from 'lucide-react';

function formatPrice(amount) {
    return `৳${Number(amount).toLocaleString('en-US')}`;
}

export default function ProductCard({ product, onAddToCart }) {
    const imgRef = useRef(null);
    const [justAdded, setJustAdded] = useState(false);

    const handleAction = () => {
        const rect = imgRef.current ? imgRef.current.getBoundingClientRect() : null;
        if (onAddToCart) {
            onAddToCart(product, rect);
        }
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 950);
    };

    return (
        <div className="group flex flex-col justify-between rounded-2xl border border-emerald-50 bg-white p-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_10px_24px_rgba(19,154,75,0.10)] sm:p-3.5">
            <div>
                {/* Product Image Box with Discount Badge */}
                <Link
                    href={`/product/${product.slug}`}
                    className="relative mb-2 block aspect-[4/3] w-full overflow-hidden rounded-xl bg-white sm:mb-3 sm:aspect-square"
                >
                    {product.discount_percent && (
                        <span className="absolute right-1.5 top-1.5 z-10 rounded-md bg-[#ef4444] px-1.5 py-0.5 text-[10px] font-bold text-white shadow-xs sm:right-2 sm:top-2 sm:px-2 sm:text-[11px]">
                            -{product.discount_percent}%
                        </span>
                    )}
                    <img
                        ref={imgRef}
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                </Link>

                {/* Product Title */}
                <Link href={`/product/${product.slug}`}>
                    <h3 className="line-clamp-2 min-h-[34px] text-[12.5px] font-medium leading-snug text-gray-800 transition-colors group-hover:text-[#139a4b] sm:min-h-[40px] sm:text-[14px]">
                        {product.name}
                    </h3>
                </Link>

                {/* Price Row */}
                <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5 sm:mt-2 sm:gap-2">
                    {product.max_price ? (
                        <span className="text-[13px] font-bold text-[#139a4b] sm:text-[15px]">
                            {formatPrice(product.price)} – {formatPrice(product.max_price)}
                        </span>
                    ) : (
                        <>
                            <span className="text-[14px] font-bold text-[#139a4b] sm:text-[16px]">
                                {formatPrice(product.price)}
                            </span>
                            {product.old_price && (
                                <span className="text-[11px] font-medium text-gray-400 line-through sm:text-xs">
                                    {formatPrice(product.old_price)}
                                </span>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Action Button with Added Feedback */}
            <button
                type="button"
                onClick={handleAction}
                className={`mt-2.5 flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-semibold text-white transition-all duration-200 active:scale-95 sm:mt-3.5 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${
                    justAdded
                        ? 'scale-[1.02] bg-[#0d3b22] shadow-md'
                        : 'bg-[#139a4b] hover:bg-[#0e7c3b]'
                }`}
            >
                {justAdded ? (
                    <>
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#4ade80] sm:h-4 sm:w-4" />
                        <span>Added!</span>
                    </>
                ) : (
                    <>
                        <ShoppingCart className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                        <span>Add to Cart</span>
                    </>
                )}
            </button>
        </div>
    );
}
