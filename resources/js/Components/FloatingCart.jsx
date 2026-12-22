import React, { useEffect, useState } from 'react';
import { ShoppingCart } from 'lucide-react';

export default function FloatingCart({ cartTotal = 0, onClick }) {
    const [bouncing, setBouncing] = useState(false);

    useEffect(() => {
        const handleBounce = () => {
            setBouncing(true);
            setTimeout(() => setBouncing(false), 450);
        };
        window.addEventListener('falaq:cart-bounce', handleBounce);
        return () => window.removeEventListener('falaq:cart-bounce', handleBounce);
    }, []);

    return (
        <button
            type="button"
            data-cart-target="floating"
            onClick={onClick}
            aria-label="Open shopping cart"
            className={`fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center overflow-hidden rounded-xl border border-emerald-100 bg-white shadow-lg transition-transform duration-300 hover:scale-105 sm:flex ${
                bouncing ? 'scale-125 ring-4 ring-[#139a4b]/30' : ''
            }`}
        >
            <div className="flex h-12 w-20 items-center justify-center bg-white text-gray-600">
                <ShoppingCart className="h-6 w-6" />
            </div>
            <div className="w-full bg-[#139a4b] px-3 py-1.5 text-center text-sm font-bold text-white">
                ৳{typeof cartTotal === 'number' ? cartTotal.toLocaleString('en-US') : cartTotal}
            </div>
        </button>
    );
}
