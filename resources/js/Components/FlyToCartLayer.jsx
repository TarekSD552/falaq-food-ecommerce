import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function FlyToCartLayer() {
    const [flies, setFlies] = useState([]);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        const handleFly = (e) => {
            const { image, fromRect, name } = e.detail || {};
            if (!fromRect) return;

            const floatingEl = document.querySelector('[data-cart-target="floating"]');
            const floatingRect = floatingEl ? floatingEl.getBoundingClientRect() : null;
            const isFloatingVisible = Boolean(
                floatingRect && floatingRect.width > 0 && floatingRect.height > 0
            );
            const targetEl = isFloatingVisible
                ? floatingEl
                : document.querySelector('[data-cart-target="desktop"]');
            const toRect = targetEl
                ? targetEl.getBoundingClientRect()
                : { left: window.innerWidth - 60, top: 24, width: 32, height: 32 };

            const id = `${Date.now()}-${Math.random()}`;

            setFlies((prev) => [
                ...prev,
                {
                    id,
                    image,
                    from: {
                        left: fromRect.left,
                        top: fromRect.top,
                        width: fromRect.width,
                        height: fromRect.height,
                    },
                    to: {
                        left: toRect.left + toRect.width / 2 - 14,
                        top: toRect.top + toRect.height / 2 - 14,
                        width: 28,
                        height: 28,
                    },
                    active: false,
                },
            ]);

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    setFlies((prev) =>
                        prev.map((f) => (f.id === id ? { ...f, active: true } : f))
                    );
                });
            });

            setTimeout(() => {
                window.dispatchEvent(new CustomEvent('falaq:cart-bounce'));
                setToast(name || 'পণ্যটি কার্টে যোগ করা হয়েছে');
            }, 560);

            setTimeout(() => {
                setFlies((prev) => prev.filter((f) => f.id !== id));
            }, 720);
        };

        window.addEventListener('falaq:fly-to-cart', handleFly);
        return () => window.removeEventListener('falaq:fly-to-cart', handleFly);
    }, []);

    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => setToast(null), 2200);
        return () => clearTimeout(timer);
    }, [toast]);

    return (
        <>
            {/* Flying Product Thumbnails */}
            {flies.map((fly) => {
                const pos = fly.active ? fly.to : fly.from;
                return (
                    <img
                        key={fly.id}
                        src={fly.image}
                        alt=""
                        className="pointer-events-none fixed z-[9999] rounded-xl border-2 border-[#139a4b] bg-white object-contain shadow-xl"
                        style={{
                            left: `${pos.left}px`,
                            top: `${pos.top}px`,
                            width: `${pos.width}px`,
                            height: `${pos.height}px`,
                            opacity: fly.active ? 0.25 : 0.95,
                            transform: fly.active ? 'rotate(14deg) scale(0.85)' : 'rotate(0deg) scale(1)',
                            transition: 'all 620ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                    />
                );
            })}

            {/* Subtle Added-to-Cart Toast */}
            {toast && (
                <div className="fixed bottom-5 right-5 z-[9999] flex items-center gap-2.5 rounded-full border border-emerald-200 bg-[#0d3b22] px-4 py-2.5 text-xs font-semibold text-white shadow-xl sm:text-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ade80]" />
                    <span className="max-w-[240px] truncate">{toast} — কার্টে যোগ হয়েছে</span>
                </div>
            )}
        </>
    );
}
