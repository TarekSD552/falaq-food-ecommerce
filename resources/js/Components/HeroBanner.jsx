import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import FloatingCart from './FloatingCart';

const HERO_SLIDES = [
    {
        id: 1,
        image: '/images/banner-ghee.webp',
        alt: 'খাঁটি ঘি - সুস্বাদু খাবারের বিশ্বস্ত সঙ্গী',
        href: '/shop?category=ghee',
    },
    {
        id: 2,
        image: '/images/banner-masala-combo.webp',
        alt: 'সবসময় সব আয়োজনে পরিবারের সাথে - মশলা কম্বো',
        href: '/shop?category=masala',
    },
    {
        id: 3,
        image: '/images/banner-shahi-masala.webp',
        alt: 'শাহী মশলা - স্বাদের রাজ্যে সবার সেরা',
        href: '/shop?category=masala',
    },
];

export default function HeroBanner({ cartTotal = 0, onFloatingCartClick }) {
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const goPrev = () => {
        setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    };

    const goNext = () => {
        setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    };

    return (
        <section className="relative w-full bg-[#f1f8f4] py-4 sm:py-5">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
                <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
                    {/* Left: Main Hero Carousel (compact height) */}
                    <div className="relative overflow-hidden rounded-2xl bg-white shadow-sm lg:col-span-8">
                        <div className="relative h-[140px] w-full sm:h-[210px] lg:h-[290px] xl:h-[320px]">
                            {HERO_SLIDES.map((slide, index) => (
                                <Link
                                    key={slide.id}
                                    href={slide.href}
                                    className={`absolute inset-0 block transition-opacity duration-700 ${
                                        index === activeSlide
                                            ? 'opacity-100 pointer-events-auto'
                                            : 'opacity-0 pointer-events-none'
                                    }`}
                                >
                                    <img
                                        src={slide.image}
                                        alt={slide.alt}
                                        className="h-full w-full object-cover object-center"
                                    />
                                </Link>
                            ))}

                            {/* Left Arrow */}
                            <button
                                type="button"
                                onClick={goPrev}
                                aria-label="Previous banner"
                                className="absolute left-2.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#139a4b] shadow-md transition hover:scale-105 hover:bg-white sm:left-4 sm:h-9 sm:w-9"
                            >
                                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                            </button>

                            {/* Right Arrow */}
                            <button
                                type="button"
                                onClick={goNext}
                                aria-label="Next banner"
                                className="absolute right-2.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#139a4b] shadow-md transition hover:scale-105 hover:bg-white sm:right-4 sm:h-9 sm:w-9"
                            >
                                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                            </button>

                            {/* Pagination Dots */}
                            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
                                {HERO_SLIDES.map((slide, idx) => (
                                    <button
                                        key={slide.id}
                                        type="button"
                                        onClick={() => setActiveSlide(idx)}
                                        aria-label={`Go to slide ${idx + 1}`}
                                        className={`h-2 rounded-full transition-all ${
                                            idx === activeSlide
                                                ? 'w-7 bg-[#139a4b]'
                                                : 'w-2 bg-white/90 hover:bg-white'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Two Stacked Promo Banners (Desktop only) */}
                    <div className="hidden gap-3.5 lg:col-span-4 lg:grid lg:h-[290px] lg:grid-cols-1 lg:grid-rows-2 xl:h-[320px]">
                        {/* Top Promo: Khejur Gur */}
                        <Link
                            href="/shop?category=jaggery"
                            className="group relative h-[110px] overflow-hidden rounded-2xl bg-white shadow-sm sm:h-[140px] lg:h-full"
                        >
                            <img
                                src="/images/banner-gur.webp"
                                alt="শীতের সেরা আয়োজন, খেজুর গুড়ের মিষ্টি স্বাদে"
                                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            />
                        </Link>

                        {/* Bottom Promo: Honey Combo */}
                        <Link
                            href="/shop?category=honey"
                            className="group relative h-[110px] overflow-hidden rounded-2xl bg-white shadow-sm sm:h-[140px] lg:h-full"
                        >
                            <img
                                src="/images/banner-honey-combo.webp"
                                alt="চার ফুলের মধু একসাথে ভিন্ন স্বাদে"
                                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Floating Cart Pill on Far Right Edge */}
            <FloatingCart cartTotal={cartTotal} onClick={onFloatingCartClick} />
        </section>
    );
}
