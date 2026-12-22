import React, { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    Search,
    ShoppingCart,
    ShoppingBag,
    Truck,
    User,
    Percent,
    Menu,
    X,
    Home as HomeIcon,
    LayoutGrid,
    ChevronRight,
} from 'lucide-react';

const NAV_LINKS = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: 'Shop', href: '/shop' },
];

const CATEGORIES = [
    { label: 'Honey', slug: 'honey' },
    { label: 'Dry Food', slug: 'dry-food' },
    { label: 'Mix Food', slug: 'mix-food' },
    { label: 'Nuts & Seeds', slug: 'nuts-seeds' },
    { label: 'Pickle (আচার)', slug: 'pickle' },
    { label: 'Dates (খেজুর)', slug: 'dates' },
    { label: 'Masala (মসলা কম্বো)', slug: 'masala' },
    { label: 'Tea', slug: 'tea' },
];

const SEARCH_PHRASES = [
    'Search Honey...',
    'Search Pure Ghee...',
    'Search Patali Gur...',
    'Search Dates...',
    'Search Masala Combo...',
    'Search Rosella Tea...',
];

export default function Header({ cartCount = 0, onCartClick, onSearch }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [cartBounce, setCartBounce] = useState(false);
    const [phraseIdx, setPhraseIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const { url, props } = usePage();
    const authUser = props?.auth?.user;

    useEffect(() => {
        if (searchQuery.length > 0) return;

        const currentPhrase = SEARCH_PHRASES[phraseIdx];
        let delay = isDeleting ? 45 : 85;

        if (!isDeleting && charIdx === currentPhrase.length) {
            delay = 1300;
        } else if (isDeleting && charIdx === 0) {
            delay = 300;
        }

        const timer = setTimeout(() => {
            if (!isDeleting) {
                if (charIdx < currentPhrase.length) {
                    setCharIdx((c) => c + 1);
                } else {
                    setIsDeleting(true);
                }
            } else {
                if (charIdx > 0) {
                    setCharIdx((c) => c - 1);
                } else {
                    setIsDeleting(false);
                    setPhraseIdx((p) => (p + 1) % SEARCH_PHRASES.length);
                }
            }
        }, delay);

        return () => clearTimeout(timer);
    }, [charIdx, isDeleting, phraseIdx, searchQuery]);

    const animatedPlaceholder = `${SEARCH_PHRASES[phraseIdx].slice(0, charIdx)}|`;

    useEffect(() => {
        const handleBounce = () => {
            setCartBounce(true);
            setTimeout(() => setCartBounce(false), 450);
        };
        window.addEventListener('falaq:cart-bounce', handleBounce);
        return () => window.removeEventListener('falaq:cart-bounce', handleBounce);
    }, []);

    const isActive = (href) => {
        const cleanUrl = url.split('?')[0];
        if (href === '/') return cleanUrl === '/';
        return cleanUrl.startsWith(href);
    };

    const currentCategory = new URLSearchParams(url.split('?')[1] || '').get('category');

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (onSearch) {
            onSearch(searchQuery);
        }
    };

    return (
        <>
        <header className="sticky top-0 z-50 w-full bg-white shadow-[0_1px_8px_rgba(0,0,0,0.05)]">
            {/* Top Utility & Navigation Bar */}
            <div className="border-b border-gray-100">
                <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
                    {/* Mobile Left: Hamburger Menu Button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(true)}
                        aria-label="Open Menu"
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 lg:hidden"
                    >
                        <Menu className="h-6 w-6" />
                    </button>

                    {/* Left (Center on mobile): Brand Logo + Main Nav Links */}
                    <div className="flex items-center gap-6 lg:gap-8">
                        <Link href="/" className="flex shrink-0 items-center gap-2.5 group">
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
                            <span className="text-xl font-extrabold tracking-tight text-[#0d3b22] sm:text-[22px]">
                                Falaq Food
                            </span>
                        </Link>

                        <nav className="hidden items-center gap-6 lg:flex">
                            {NAV_LINKS.map((item) => {
                                const active = isActive(item.href);
                                return (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className={`relative py-1.5 text-base transition-colors border-b-2 ${
                                            active
                                                ? 'border-[#139a4b] font-semibold text-[#139a4b]'
                                                : 'border-transparent font-medium text-gray-700 hover:border-[#139a4b]/40 hover:text-[#139a4b]'
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}

                            <Link
                                href="/offers"
                                className={`relative flex items-center gap-1.5 py-1.5 text-base transition-colors border-b-2 ${
                                    isActive('/offers')
                                        ? 'border-[#139a4b] font-semibold text-[#139a4b]'
                                        : 'border-transparent font-medium text-gray-700 hover:border-[#139a4b]/40 hover:text-[#139a4b]'
                                }`}
                            >
                                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-gray-400 text-gray-500">
                                    <Percent className="h-2.5 w-2.5" />
                                </span>
                                <span>Offers</span>
                                <span className="rounded bg-[#ff5a5f] px-1.5 py-0.5 text-[10px] font-bold leading-none tracking-wide text-white">
                                    NEW
                                </span>
                            </Link>
                        </nav>
                    </div>

                    {/* Center-Right: Search Bar (Desktop) */}
                    <form
                        onSubmit={handleSearchSubmit}
                        className="hidden max-w-md flex-1 items-center md:flex"
                    >
                        <div className="relative flex w-full items-center">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={animatedPlaceholder}
                                className="h-11 w-full rounded-full border border-[#72c494] bg-white pl-5 pr-12 text-sm text-gray-700 placeholder-gray-400 outline-none transition-all focus:border-[#139a4b] focus:ring-2 focus:ring-[#139a4b]/15"
                            />
                            <button
                                type="submit"
                                aria-label="Search products"
                                className="absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#f1f5f9] text-gray-500 transition-colors hover:bg-[#139a4b] hover:text-white"
                            >
                                <Search className="h-4 w-4" />
                            </button>
                        </div>
                    </form>

                    {/* Right: Cart, Track Order, Sign In + Mobile Menu Toggle */}
                    <div className="flex items-center gap-3 sm:gap-5">
                        <button
                            type="button"
                            data-cart-target="desktop"
                            onClick={onCartClick}
                            className={`group relative flex flex-col items-center gap-0.5 text-gray-600 transition-transform duration-300 hover:text-[#139a4b] ${
                                cartBounce ? 'scale-125 text-[#139a4b]' : ''
                            }`}
                        >
                            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white transition-colors group-hover:border-[#139a4b] group-hover:bg-[#f1f8f4]">
                                <ShoppingCart className="h-4 w-4" />
                                {cartCount > 0 && (
                                    <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#139a4b] px-1 text-[10px] font-bold text-white">
                                        {cartCount}
                                    </span>
                                )}
                            </span>
                            <span className="hidden text-[11px] font-medium sm:block">
                                Cart
                            </span>
                        </button>

                        <Link
                            href="/track-order"
                            className={`group hidden flex-col items-center gap-0.5 transition-colors sm:flex ${
                                isActive('/track-order')
                                    ? 'text-[#139a4b]'
                                    : 'text-gray-600 hover:text-[#139a4b]'
                            }`}
                        >
                            <span
                                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                                    isActive('/track-order')
                                        ? 'border-[#139a4b] bg-[#f1f8f4]'
                                        : 'border-gray-200 bg-white group-hover:border-[#139a4b] group-hover:bg-[#f1f8f4]'
                                }`}
                            >
                                <Truck className="h-4 w-4" />
                            </span>
                            <span className="text-[11px] font-medium">
                                Track Order
                            </span>
                        </Link>

                        <Link
                            href={authUser ? (authUser.role === 'admin' ? '/admin' : '/account') : '/sign-in'}
                            className={`group hidden flex-col items-center gap-0.5 transition-colors lg:flex ${
                                isActive('/sign-in') || isActive('/admin') || isActive('/account')
                                    ? 'text-[#139a4b]'
                                    : 'text-gray-600 hover:text-[#139a4b]'
                            }`}
                        >
                            <span
                                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                                    isActive('/sign-in') || isActive('/admin') || isActive('/account')
                                        ? 'border-[#139a4b] bg-[#f1f8f4]'
                                        : 'border-gray-200 bg-white group-hover:border-[#139a4b] group-hover:bg-[#f1f8f4]'
                                }`}
                            >
                                <User className="h-4 w-4" />
                            </span>
                            <span className="hidden max-w-[76px] truncate text-[11px] font-medium sm:block">
                                {authUser
                                    ? authUser.role === 'admin'
                                        ? 'Admin'
                                        : authUser.name.split(' ')[0]
                                    : 'Sign In'}
                            </span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Secondary Category Navigation Bar (Desktop) */}
            <div className="hidden border-b border-emerald-50 bg-white lg:block">
                <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
                    <nav
                        aria-label="Product Categories"
                        className="flex items-center justify-start gap-6 overflow-x-auto text-[15px] no-scrollbar sm:text-base lg:justify-center lg:gap-9"
                    >
                        {CATEGORIES.map((cat) => {
                            const isCatActive = currentCategory === cat.slug;
                            return (
                                <Link
                                    key={cat.slug}
                                    href={`/shop?category=${cat.slug}`}
                                    className={`shrink-0 whitespace-nowrap border-b-2 py-3.5 transition-colors ${
                                        isCatActive
                                            ? 'border-[#139a4b] font-semibold text-[#139a4b]'
                                            : 'border-transparent font-medium text-gray-800 hover:border-[#139a4b]/40 hover:text-[#139a4b]'
                                    }`}
                                >
                                    {cat.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </div>
        </header>

        {/* Mobile Left Slide-Out Drawer */}
        {mobileMenuOpen && (
            <div className="fixed inset-0 z-[60] flex lg:hidden">
                <div
                    onClick={() => setMobileMenuOpen(false)}
                    className="fixed inset-0 bg-black/45 transition-opacity"
                />
                <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close Menu"
                    className="fixed right-4 top-4 z-[70] flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-lg"
                >
                    <X className="h-5 w-5" />
                </button>

                <aside className="relative z-[65] flex h-full w-[82%] max-w-xs flex-col overflow-y-auto bg-white pb-20 shadow-2xl">
                    {/* Top Green Account Banner */}
                    <div className="p-3.5">
                        <Link
                            href={authUser ? (authUser.role === 'admin' ? '/admin' : '/account') : '/sign-in'}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-3.5 rounded-2xl bg-gradient-to-r from-[#139a4b] to-[#0d6e35] p-4 text-white shadow-md"
                        >
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#139a4b] shadow-xs">
                                <User className="h-6 w-6" />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-extrabold">
                                    {authUser ? authUser.name : 'Falaq Food Guest'}
                                </p>
                                <p className="text-xs text-emerald-100">
                                    {authUser ? 'View Account' : 'Sign In / Register'}
                                </p>
                            </div>
                        </Link>
                    </div>

                    {/* Menu & Category List */}
                    <nav className="divide-y divide-gray-100 px-2">
                        <Link
                            href="/offers"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between px-3 py-3.5 text-sm font-semibold text-gray-800 hover:bg-emerald-50/50 hover:text-[#139a4b]"
                        >
                            <span className="flex items-center gap-2">
                                <span>Offer Zone</span>
                                <span className="rounded bg-[#ff5a5f] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                    NEW
                                </span>
                            </span>
                        </Link>
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center justify-between px-3 py-3.5 text-sm font-semibold hover:bg-emerald-50/50 ${
                                    isActive(item.href) ? 'text-[#139a4b]' : 'text-gray-800'
                                }`}
                            >
                                <span>{item.label}</span>
                                <ChevronRight className="h-4 w-4 text-gray-400" />
                            </Link>
                        ))}
                        <Link
                            href="/track-order"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between px-3 py-3.5 text-sm font-semibold text-gray-800 hover:bg-emerald-50/50 hover:text-[#139a4b]"
                        >
                            <span>Track Order</span>
                            <ChevronRight className="h-4 w-4 text-gray-400" />
                        </Link>
                        {CATEGORIES.map((cat) => (
                            <Link
                                key={cat.slug}
                                href={`/shop?category=${cat.slug}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center justify-between px-3 py-3.5 text-sm font-medium hover:bg-emerald-50/50 ${
                                    currentCategory === cat.slug
                                        ? 'font-bold text-[#139a4b]'
                                        : 'text-gray-700'
                                }`}
                            >
                                <span>{cat.label}</span>
                                <ChevronRight className="h-4 w-4 text-gray-400" />
                            </Link>
                        ))}
                    </nav>
                </aside>
            </div>
        )}

        {/* Mobile Search Overlay */}
        {mobileSearchOpen && (
            <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/50 p-4 pt-20 lg:hidden">
                <div className="w-full max-w-md rounded-2xl bg-white p-4 shadow-2xl">
                    <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-sm font-extrabold text-[#0d3b22]">Search Products</h3>
                        <button
                            type="button"
                            onClick={() => setMobileSearchOpen(false)}
                            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                    <form
                        onSubmit={(e) => {
                            setMobileSearchOpen(false);
                            handleSearchSubmit(e);
                        }}
                        className="relative flex w-full items-center"
                    >
                        <input
                            type="text"
                            autoFocus
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={animatedPlaceholder}
                            className="h-11 w-full rounded-full border border-[#72c494] bg-white pl-4 pr-12 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-[#139a4b]"
                        />
                        <button
                            type="submit"
                            aria-label="Search products"
                            className="absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#139a4b] text-white"
                        >
                            <Search className="h-4 w-4" />
                        </button>
                    </form>
                </div>
            </div>
        )}

        {/* Mobile Fixed Bottom Navigation Bar */}
        <nav
            aria-label="Mobile Bottom Navigation"
            className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 border-t border-emerald-600/40 bg-[#139a4b] text-white shadow-[0_-4px_16px_rgba(0,0,0,0.12)] lg:hidden"
        >
            <Link
                href="/"
                className="flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold tracking-wide transition hover:bg-white/10"
            >
                <HomeIcon className="h-5 w-5" />
                <span>HOME</span>
            </Link>
            <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold tracking-wide transition hover:bg-white/10"
            >
                <LayoutGrid className="h-5 w-5" />
                <span>MENU</span>
            </button>
            <button
                type="button"
                onClick={onCartClick}
                className="relative flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold tracking-wide transition hover:bg-white/10"
            >
                <span className="relative">
                    <ShoppingBag className="h-5 w-5" />
                    <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0d3b22] px-1 text-[9px] font-extrabold text-white">
                        {cartCount}
                    </span>
                </span>
                <span>CART</span>
            </button>
            <button
                type="button"
                onClick={() => setMobileSearchOpen(true)}
                className="flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold tracking-wide transition hover:bg-white/10"
            >
                <Search className="h-5 w-5" />
                <span>SEARCH</span>
            </button>
            <Link
                href={authUser ? (authUser.role === 'admin' ? '/admin' : '/account') : '/sign-in'}
                className="flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold tracking-wide transition hover:bg-white/10"
            >
                <User className="h-5 w-5" />
                <span>ACCOUNT</span>
            </Link>
        </nav>
        </>
    );
}
