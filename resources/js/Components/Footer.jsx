import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ChevronRight, Mail, MapPin, PhoneCall } from 'lucide-react';
import ScrollToTop from './ScrollToTop';

const QUICK_LINKS = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'Offers', href: '/offers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Track Order', href: '/track-order' },
    { label: 'Sign In', href: '/sign-in' },
];

const CATEGORY_LINKS = [
    { label: 'Honey', href: '/shop?category=honey' },
    { label: 'Pure Ghee', href: '/shop?category=ghee' },
    { label: 'Jaggery (গুড়)', href: '/shop?category=jaggery' },
    { label: 'Dry Food', href: '/shop?category=dry-food' },
    { label: 'Dates (খেজুর)', href: '/shop?category=dates' },
    { label: 'Masala (মসলা)', href: '/shop?category=masala' },
];

export default function Footer() {
    const { props } = usePage();
    const footerCfg = props?.siteSettings?.footer || {};
    const courierCfg = props?.siteSettings?.courier || {};
    const waNumber = (courierCfg.whatsapp_number || '').replace(/[^0-9]/g, '');
    const showWhatsApp = courierCfg.whatsapp_enabled !== false && waNumber.length > 0;
    const waGreeting = encodeURIComponent(
        courierCfg.whatsapp_greeting || 'Assalamu Alaikum! I want to know about a product.'
    );

    return (
        <footer className="relative mt-auto border-t border-emerald-100 bg-white text-gray-600">
            <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:py-14">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
                    {/* Brand Info */}
                    <div className="lg:col-span-4">
                        <Link href="/" className="inline-flex items-center gap-2.5 group">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#139a4b] bg-[#f1f8f4] transition-transform group-hover:scale-105">
                                <svg
                                    viewBox="0 0 36 36"
                                    className="h-6 w-6"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M18 7C12.5 10.5 10 15.5 11.5 21C14.5 20.5 17 18.5 18 15.5C19 18.5 21.5 20.5 24.5 21C26 15.5 23.5 10.5 18 7Z"
                                        fill="#139a4b"
                                    />
                                    <path
                                        d="M8 22.5C10.5 26.5 14 28.5 18 28.5C22 28.5 25.5 26.5 28 22.5H8Z"
                                        fill="#0e7c3b"
                                    />
                                </svg>
                            </span>
                            <span className="text-2xl font-extrabold tracking-tight text-[#0d3b22]">
                                Falaq Food
                            </span>
                        </Link>

                        <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-500">
                            {footerCfg.brand_description ||
                                "Pure organic honey, ghee, jaggery & natural foods, sourced directly from nature for your family's health."}
                        </p>

                        {/* Social Media Icons */}
                        <div className="mt-5 flex items-center gap-3">
                            {/* Facebook */}
                            <a
                                href="https://facebook.com/falaqfood1"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-100 bg-[#f7fbf9] text-[#1877f2] transition hover:-translate-y-0.5 hover:border-[#139a4b] hover:shadow-xs"
                            >
                                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12z" />
                                </svg>
                            </a>
                            {/* Instagram */}
                            <a
                                href="#instagram"
                                aria-label="Instagram"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-100 bg-[#f7fbf9] text-[#e1306c] transition hover:-translate-y-0.5 hover:border-[#139a4b] hover:shadow-xs"
                            >
                                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                                </svg>
                            </a>
                            {/* YouTube */}
                            <a
                                href="#youtube"
                                aria-label="YouTube"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-100 bg-[#f7fbf9] text-[#ff0000] transition hover:-translate-y-0.5 hover:border-[#139a4b] hover:shadow-xs"
                            >
                                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6a3 3 0 0 0-2.1 2.1C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-2">
                        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0d3b22]">
                            Quick Links
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            {QUICK_LINKS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="inline-flex items-center gap-1.5 text-gray-600 transition hover:translate-x-0.5 hover:text-[#139a4b]"
                                    >
                                        <ChevronRight className="h-3.5 w-3.5 text-[#139a4b]" />
                                        <span>{item.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="lg:col-span-2">
                        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0d3b22]">
                            Categories
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            {CATEGORY_LINKS.map((cat) => (
                                <li key={cat.href}>
                                    <Link
                                        href={cat.href}
                                        className="inline-flex items-center gap-1.5 text-gray-600 transition hover:translate-x-0.5 hover:text-[#139a4b]"
                                    >
                                        <ChevronRight className="h-3.5 w-3.5 text-[#139a4b]" />
                                        <span>{cat.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & Office Location */}
                    <div className="lg:col-span-4">
                        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0d3b22]">
                            Contact &amp; Location
                        </h3>
                        <div className="mt-4 space-y-3.5 text-sm">
                            <div className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e8f5ee] text-[#139a4b]">
                                    <Mail className="h-4 w-4" />
                                </span>
                                <div>
                                    <p className="text-xs font-semibold text-gray-400">Email</p>
                                    <a
                                        href={`mailto:${footerCfg.email || 'support@falaqfood.com'}`}
                                        className="font-medium text-gray-700 hover:text-[#139a4b]"
                                    >
                                        {footerCfg.email || 'support@falaqfood.com'}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e8f5ee] text-[#139a4b]">
                                    <PhoneCall className="h-4 w-4" />
                                </span>
                                <div>
                                    <p className="text-xs font-semibold text-gray-400">
                                        Customer Support / Hotline
                                    </p>
                                    <a
                                        href={`tel:${(footerCfg.hotline || '09613821489').replace(/[^0-9+]/g, '')}`}
                                        className="font-semibold text-gray-800 hover:text-[#139a4b]"
                                    >
                                        {footerCfg.hotline || '09613-821489'}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e8f5ee] text-[#139a4b]">
                                    <MapPin className="h-4 w-4" />
                                </span>
                                <div>
                                    <p className="text-xs font-semibold text-gray-400">
                                        Office Location
                                    </p>
                                    <p className="font-medium text-gray-700">
                                        {footerCfg.address || 'Bosila Future Town, Mohammadpur, Dhaka-1207'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Copyright Bar */}
            <div className="border-t border-emerald-100 bg-[#f1f8f4] pb-20 pt-4 lg:pb-4">
                <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-2 px-4 text-center text-xs text-gray-500 sm:flex-row sm:px-6">
                    <p>
                        {footerCfg.copyright ||
                            `Copyright © ${new Date().getFullYear()} Falaq Food — All Rights Reserved`}
                    </p>
                    <p className="text-gray-400">
                        খাঁটি ও নিরাপদ খাবারের বিশ্বস্ত ঠিকানা
                    </p>
                </div>
            </div>

            {showWhatsApp && (
                <a
                    href={`https://wa.me/${waNumber}?text=${waGreeting}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    className="fixed bottom-20 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(37,211,102,0.4)] transition hover:scale-110 lg:bottom-6 lg:left-5"
                >
                    <svg viewBox="0 0 32 32" className="h-6 w-6 fill-current">
                        <path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.5L3 29l6.7-1.7c1.9 1 4 1.6 6.3 1.6 7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-4 1 1.1-3.9-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6 0-5.8 4.7-10.5 10.5-10.5S26.5 10.2 26.5 16 21.8 26.6 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.2-.3-.3-.6-.4z" />
                    </svg>
                </a>
            )}

            <ScrollToTop />
        </footer>
    );
}
