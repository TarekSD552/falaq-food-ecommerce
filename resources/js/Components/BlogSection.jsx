import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Clock, Eye } from 'lucide-react';

function formatDate(dateString) {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}

export default function BlogSection({ blogs = [] }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardsPerView, setCardsPerView] = useState(3);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const updateViewCount = () => {
            if (window.innerWidth < 640) {
                setCardsPerView(1);
            } else if (window.innerWidth < 1024) {
                setCardsPerView(2);
            } else {
                setCardsPerView(3);
            }
        };

        updateViewCount();
        window.addEventListener('resize', updateViewCount);
        return () => window.removeEventListener('resize', updateViewCount);
    }, []);

    const maxIndex = Math.max(0, blogs.length - cardsPerView);

    useEffect(() => {
        if (currentIndex > maxIndex) {
            setCurrentIndex(maxIndex);
        }
    }, [maxIndex, currentIndex]);

    useEffect(() => {
        if (isPaused || maxIndex === 0) return;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
        }, 4500);
        return () => clearInterval(timer);
    }, [isPaused, maxIndex]);

    const goPrev = () => {
        setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    };

    const goNext = () => {
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    };

    if (blogs.length === 0) {
        return null;
    }

    return (
        <section
            id="blog"
            className="w-full border-t border-emerald-100/80 bg-[#f1f8f4] py-12 sm:py-16"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
                {/* Section Header with Slider Controls */}
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-extrabold tracking-tight text-[#0d3b22] sm:text-[28px]">
                            Latest from Our Blog
                            <span className="mt-1.5 block h-1 w-20 rounded-full bg-gradient-to-r from-[#139a4b] to-[#65c466]" />
                        </h2>
                        <p className="mt-2.5 text-sm text-gray-500 sm:text-base">
                            খাঁটি খাবার, স্বাস্থ্য পরামর্শ ও প্রাকৃতিক জীবনধারার সাম্প্রতিক লেখা
                        </p>
                    </div>

                    {/* Prev / Next Slider Arrows */}
                    <div className="flex items-center gap-2.5">
                        <button
                            type="button"
                            onClick={goPrev}
                            aria-label="Previous blog posts"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200 bg-white text-[#139a4b] shadow-xs transition hover:border-[#139a4b] hover:bg-[#139a4b] hover:text-white"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            type="button"
                            onClick={goNext}
                            aria-label="Next blog posts"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200 bg-white text-[#139a4b] shadow-xs transition hover:border-[#139a4b] hover:bg-[#139a4b] hover:text-white"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* Sliding Track */}
                <div className="overflow-hidden">
                    <div
                        className="flex transition-transform duration-500 ease-out"
                        style={{
                            transform: `translateX(-${(currentIndex * 100) / cardsPerView}%)`,
                        }}
                    >
                        {blogs.map((blog) => (
                            <div
                                key={blog.id}
                                className="shrink-0 px-2.5"
                                style={{ width: `${100 / cardsPerView}%` }}
                            >
                                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-[0_2px_14px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#139a4b]/50 hover:shadow-[0_12px_28px_rgba(19,154,75,0.10)]">
                                    {/* Blog Thumbnail */}
                                    <Link
                                        href={`/blog/${blog.slug}`}
                                        className="relative block aspect-[16/10] w-full overflow-hidden bg-emerald-50"
                                    >
                                        <img
                                            src={blog.image}
                                            alt={blog.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <span className="absolute left-3 top-3 rounded-full bg-[#139a4b] px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-xs">
                                            {blog.category}
                                        </span>
                                    </Link>

                                    {/* Blog Content */}
                                    <div className="flex flex-1 flex-col justify-between p-5">
                                        <div>
                                            <div className="mb-2.5 flex flex-wrap items-center gap-3 text-xs font-medium text-gray-400">
                                                <span className="inline-flex items-center gap-1">
                                                    <Calendar className="h-3.5 w-3.5 text-[#139a4b]" />
                                                    {formatDate(blog.published_at)}
                                                </span>
                                                <span className="inline-flex items-center gap-1">
                                                    <Clock className="h-3.5 w-3.5 text-[#139a4b]" />
                                                    {blog.read_time}
                                                </span>
                                                <span className="inline-flex items-center gap-1 font-semibold text-[#0e7c3b]">
                                                    <Eye className="h-3.5 w-3.5 text-[#139a4b]" />
                                                    {Number(blog.views || 0).toLocaleString('en-US')} views
                                                </span>
                                            </div>

                                            <Link href={`/blog/${blog.slug}`}>
                                                <h3 className="line-clamp-2 text-lg font-bold leading-snug text-[#0d3b22] transition-colors group-hover:text-[#139a4b]">
                                                    {blog.title}
                                                </h3>
                                            </Link>

                                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600">
                                                {blog.excerpt}
                                            </p>
                                        </div>

                                        <Link
                                            href={`/blog/${blog.slug}`}
                                            className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#139a4b] transition-all group-hover:gap-2.5"
                                        >
                                            <span>Read More</span>
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pagination Dots */}
                {maxIndex > 0 && (
                    <div className="mt-7 flex items-center justify-center gap-2">
                        {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setCurrentIndex(idx)}
                                aria-label={`Go to blog slide ${idx + 1}`}
                                className={`h-2 rounded-full transition-all ${
                                    idx === currentIndex
                                        ? 'w-7 bg-[#139a4b]'
                                        : 'w-2 bg-emerald-200 hover:bg-emerald-400'
                                }`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
