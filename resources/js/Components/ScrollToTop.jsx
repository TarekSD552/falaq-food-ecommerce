import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
    const [progress, setProgress] = useState(0);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
            setProgress(pct);
            setVisible(scrollTop > 100);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className={`group fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-[0_6px_20px_rgba(19,154,75,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(19,154,75,0.35)] lg:bottom-6 lg:right-5 ${
                visible
                    ? 'pointer-events-auto scale-100 opacity-100'
                    : 'pointer-events-none scale-75 opacity-0'
            }`}
        >
            {/* Circular Progress Ring */}
            <svg
                className="absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 48 48"
            >
                <circle
                    cx="24"
                    cy="24"
                    r={radius}
                    fill="none"
                    stroke="#dcfce7"
                    strokeWidth="3.5"
                />
                <circle
                    cx="24"
                    cy="24"
                    r={radius}
                    fill="none"
                    stroke="#139a4b"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-[stroke-dashoffset] duration-100 ease-out"
                />
            </svg>

            {/* Center Arrow */}
            <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#f1f8f4] text-[#139a4b] transition-colors group-hover:bg-[#139a4b] group-hover:text-white">
                <ArrowUp className="h-4 w-4" />
            </span>
        </button>
    );
}
