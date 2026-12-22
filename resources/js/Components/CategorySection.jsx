import React, { useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

const CATEGORIES = [
    {
        id: 'dry-food',
        name: 'DRY FOOD',
        bgTint: 'bg-amber-50/70',
        href: '#category-dry-food',
        illustration: (
            <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                <ellipse cx="40" cy="54" rx="28" ry="10" fill="#fde68a" />
                <circle cx="28" cy="44" r="9" fill="#d97706" />
                <circle cx="42" cy="40" r="10" fill="#f59e0b" />
                <circle cx="54" cy="45" r="8" fill="#b45309" />
                <ellipse cx="35" cy="50" rx="7" ry="4" fill="#92400e" />
                <ellipse cx="48" cy="51" rx="6" ry="3.5" fill="#78350f" />
                <circle cx="23" cy="51" r="3" fill="#dc2626" />
                <circle cx="58" cy="52" r="2.5" fill="#16a34a" />
            </svg>
        ),
    },
    {
        id: 'honey',
        name: 'HONEY',
        bgTint: 'bg-yellow-50/80',
        href: '#category-honey',
        illustration: (
            <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                <rect x="24" y="28" width="32" height="34" rx="11" fill="#f59e0b" />
                <rect x="28" y="22" width="24" height="8" rx="3" fill="#d97706" />
                <ellipse cx="35" cy="42" rx="5" ry="9" fill="#fde047" opacity="0.55" />
                <line x1="42" y1="26" x2="58" y2="12" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
                <ellipse cx="40" cy="27" rx="7" ry="5" fill="#b45309" />
                <path d="M38 31 Q40 39 42 31" fill="#fbbf24" />
                <polygon points="52,55 60,51 64,58 56,62" fill="#facc15" stroke="#d97706" strokeWidth="1.2" />
            </svg>
        ),
    },
    {
        id: 'jaggery',
        name: 'JAGGERY',
        bgTint: 'bg-orange-50/70',
        href: '#category-jaggery',
        illustration: (
            <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                <circle cx="30" cy="48" r="14" fill="#c2410c" />
                <path d="M22 36 Q30 31 38 36 L36 41 Q30 38 24 41 Z" fill="#fef3c7" />
                <rect x="42" y="34" width="22" height="10" rx="2.5" fill="#7c2d12" />
                <rect x="44" y="45" width="20" height="10" rx="2.5" fill="#9a3412" />
                <ellipse cx="46" cy="59" rx="13" ry="6" fill="#451a03" stroke="#d97706" strokeWidth="1.5" />
            </svg>
        ),
    },
    {
        id: 'masala',
        name: 'MASALA',
        bgTint: 'bg-red-50/70',
        href: '#category-masala',
        illustration: (
            <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                <path d="M16 58 L32 32 L48 58 Z" fill="#dc2626" />
                <path d="M32 58 L48 28 L66 58 Z" fill="#f59e0b" />
                <path d="M24 30 Q30 18 38 25 Q32 33 24 30 Z" fill="#16a34a" />
                <path d="M40 24 Q48 16 54 22 Q48 29 40 24 Z" fill="#dc2626" />
                <circle cx="24" cy="60" r="2.5" fill="#78350f" />
                <circle cx="34" cy="61" r="2" fill="#92400e" />
                <circle cx="52" cy="60" r="2.5" fill="#78350f" />
            </svg>
        ),
    },
    {
        id: 'mix-food',
        name: 'MIX FOOD',
        bgTint: 'bg-emerald-50/70',
        href: '#category-mix-food',
        illustration: (
            <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                <path d="M18 56 Q28 36 40 56 Z" fill="#fbbf24" />
                <path d="M34 56 Q48 32 62 56 Z" fill="#374151" />
                <circle cx="44" cy="48" r="1.5" fill="#111827" />
                <circle cx="50" cy="44" r="1.5" fill="#111827" />
                <circle cx="48" cy="52" r="1.5" fill="#111827" />
                <circle cx="54" cy="50" r="1.5" fill="#111827" />
                <line x1="28" y1="38" x2="40" y2="20" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="27" cy="39" rx="6" ry="4" fill="#d97706" />
            </svg>
        ),
    },
    {
        id: 'nuts-seeds',
        name: 'NUTS & SEEDS',
        bgTint: 'bg-stone-100/80',
        href: '#category-nuts-seeds',
        illustration: (
            <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                <ellipse cx="40" cy="54" rx="26" ry="10" fill="#fed7aa" />
                <ellipse cx="30" cy="43" rx="7" ry="10" transform="rotate(-20 30 43)" fill="#92400e" />
                <ellipse cx="44" cy="40" rx="8" ry="6" fill="#d97706" />
                <circle cx="54" cy="46" r="7" fill="#b45309" />
                <ellipse cx="38" cy="51" rx="6" ry="4" fill="#16a34a" />
                <circle cx="25" cy="52" r="3" fill="#dc2626" />
                <circle cx="50" cy="53" r="3.5" fill="#f59e0b" />
            </svg>
        ),
    },
    {
        id: 'tea',
        name: 'TEA',
        bgTint: 'bg-lime-50/80',
        href: '#category-tea',
        illustration: (
            <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                <circle cx="34" cy="44" r="15" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
                <rect x="28" y="26" width="12" height="5" rx="2.5" fill="#e2e8f0" />
                <path d="M19 42 Q12 42 14 48 Q16 52 21 50" stroke="#cbd5e1" strokeWidth="2.5" fill="none" />
                <ellipse cx="55" cy="51" rx="11" ry="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                <ellipse cx="55" cy="48" rx="8" ry="3" fill="#d97706" />
                <ellipse cx="55" cy="59" rx="14" ry="3" fill="#e2e8f0" />
            </svg>
        ),
    },
    {
        id: 'ghee',
        name: 'PURE GHEE',
        bgTint: 'bg-amber-50/80',
        href: '#category-ghee',
        illustration: (
            <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                <rect x="24" y="24" width="32" height="36" rx="4" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
                <rect x="22" y="21" width="36" height="6" rx="2" fill="#eab308" />
                <rect x="24" y="34" width="32" height="16" fill="#139a4b" />
                <text x="40" y="45" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#ffffff" fontFamily="sans-serif">ঘি</text>
            </svg>
        ),
    },
];

export default function CategorySection() {
    const sliderRef = useRef(null);
    const pausedRef = useRef(false);
    const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

    useEffect(() => {
        const timer = setInterval(() => {
            const el = sliderRef.current;
            if (!el || pausedRef.current) return;
            if (el.scrollWidth <= el.clientWidth + 4) return;

            const step = 112;
            if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
                el.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                el.scrollBy({ left: step, behavior: 'smooth' });
            }
        }, 2000);

        return () => clearInterval(timer);
    }, []);

    const handleMouseDown = (e) => {
        const el = sliderRef.current;
        if (!el) return;
        pausedRef.current = true;
        dragRef.current = {
            active: true,
            startX: e.pageX - el.offsetLeft,
            scrollLeft: el.scrollLeft,
            moved: false,
        };
    };

    const handleMouseMove = (e) => {
        if (!dragRef.current.active) return;
        const el = sliderRef.current;
        if (!el) return;
        const x = e.pageX - el.offsetLeft;
        const walk = x - dragRef.current.startX;
        if (Math.abs(walk) > 6) {
            dragRef.current.moved = true;
        }
        el.scrollLeft = dragRef.current.scrollLeft - walk;
    };

    const handleMouseUpOrLeave = () => {
        dragRef.current.active = false;
        pausedRef.current = false;
    };

    return (
        <section className="w-full bg-[#f1f8f4] pb-10 pt-4 sm:pb-12 sm:pt-5">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
                {/* Styled Section Header */}
                <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h2 className="relative text-2xl font-extrabold tracking-tight text-[#0d3b22] sm:text-[28px]">
                            Shop by Category
                            <span className="mt-1.5 block h-1 w-16 rounded-full bg-gradient-to-r from-[#139a4b] to-[#65c466]" />
                        </h2>
                    </div>

                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#139a4b]/30 bg-white px-4 py-2 text-xs font-bold text-[#139a4b] shadow-xs transition-all hover:border-[#139a4b] hover:bg-[#139a4b] hover:text-white sm:text-sm"
                    >
                        <span>View All</span>
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                {/* Circular Category Slider (Mobile 2s Auto + Swipe/Drag) / Grid (Desktop) */}
                <div
                    ref={sliderRef}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUpOrLeave}
                    onMouseLeave={handleMouseUpOrLeave}
                    onTouchStart={() => {
                        pausedRef.current = true;
                    }}
                    onTouchEnd={() => {
                        pausedRef.current = false;
                    }}
                    className="flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 pt-3 select-none active:cursor-grabbing [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:grid lg:cursor-auto lg:grid-cols-8 lg:gap-x-5 lg:overflow-visible lg:px-0 lg:pb-0 lg:pt-2"
                >
                    {CATEGORIES.map((category) => (
                        <Link
                            key={category.id}
                            href={`/shop?category=${category.id}`}
                            draggable={false}
                            onClick={(e) => {
                                if (dragRef.current.moved) {
                                    e.preventDefault();
                                    dragRef.current.moved = false;
                                }
                            }}
                            className="group flex shrink-0 snap-start flex-col items-center text-center"
                        >
                            {/* Circular Card */}
                            <div
                                className={`flex h-24 w-24 items-center justify-center rounded-full border-2 border-emerald-100/90 ${category.bgTint} bg-white p-3 shadow-[0_6px_18px_rgba(19,154,75,0.08)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#139a4b] group-hover:shadow-[0_12px_26px_rgba(19,154,75,0.18)] sm:h-28 sm:w-28`}
                            >
                                <div className="transition-transform duration-300 group-hover:scale-110">
                                    {category.illustration}
                                </div>
                            </div>

                            {/* Category Label */}
                            <span className="mt-3 text-xs font-bold tracking-wide text-gray-800 transition-colors group-hover:text-[#139a4b] sm:text-[13px]">
                                {category.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
