import React, { useEffect, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { ListFilter, ShoppingCart, SlidersHorizontal } from 'lucide-react';
import Header from '../Components/Header';
import ProductCard from '../Components/ProductCard';
import Footer from '../Components/Footer';
import CartDrawer from '../Components/CartDrawer';
import FloatingCart from '../Components/FloatingCart';
import FlyToCartLayer from '../Components/FlyToCartLayer';
import useCart from '../hooks/useCart';

const CATEGORY_LABELS = {
    '': 'All Products',
    honey: 'Honey',
    'dry-food': 'Dry Food',
    'mix-food': 'Mix Food',
    'nuts-seeds': 'Nuts & Seeds',
    pickle: 'Pickle (আচার)',
    dates: 'Dates (খেজুর)',
    masala: 'Masala (মসলা কম্বো)',
    jaggery: 'Jaggery (গুড়)',
    ghee: 'Pure Ghee',
    tea: 'Tea',
};

export default function Shop({
    products = [],
    recentlyViewed = [],
    activeCategory = '',
    searchQuery = '',
    filters = {},
}) {
    const cart = useCart();
    const [minPrice, setMinPrice] = useState(filters.min_price ?? 0);
    const [maxPrice, setMaxPrice] = useState(filters.max_price ?? 2500);
    const [onSale, setOnSale] = useState(Boolean(filters.on_sale));
    const [inStock, setInStock] = useState(Boolean(filters.in_stock));
    const [sort, setSort] = useState(filters.sort || 'latest');
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

    // Keep local filter inputs synced whenever server props change
    useEffect(() => {
        setMinPrice(filters.min_price ?? 0);
        setMaxPrice(filters.max_price ?? 2500);
        setOnSale(Boolean(filters.on_sale));
        setInStock(Boolean(filters.in_stock));
        setSort(filters.sort || 'latest');
    }, [
        filters.min_price,
        filters.max_price,
        filters.on_sale,
        filters.in_stock,
        filters.sort,
        activeCategory,
    ]);

    const applyFilters = (overrides = {}) => {
        const nextMin = overrides.min_price !== undefined ? overrides.min_price : minPrice;
        const nextMax = overrides.max_price !== undefined ? overrides.max_price : maxPrice;
        const nextOnSale = overrides.on_sale !== undefined ? overrides.on_sale : onSale;
        const nextInStock = overrides.in_stock !== undefined ? overrides.in_stock : inStock;
        const nextSort = overrides.sort !== undefined ? overrides.sort : sort;
        const nextSearch = overrides.q !== undefined ? overrides.q : searchQuery;

        const params = {};
        if (activeCategory) params.category = activeCategory;
        if (nextSearch) params.q = nextSearch;
        if (Number(nextMin) > 0) params.min_price = Number(nextMin);
        if (Number(nextMax) < 2500) params.max_price = Number(nextMax);
        if (nextOnSale) params.on_sale = 1;
        if (nextInStock) params.in_stock = 1;
        if (nextSort && nextSort !== 'latest') params.sort = nextSort;

        router.get('/shop', params, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleClearFilters = () => {
        setMinPrice(0);
        setMaxPrice(2500);
        setOnSale(false);
        setInStock(false);
        setSort('latest');
        router.get(
            '/shop',
            activeCategory ? { category: activeCategory } : {},
            { preserveScroll: true }
        );
    };

    const handleSearch = (q) => {
        applyFilters({ q });
    };

    const headingTitle = CATEGORY_LABELS[activeCategory] || 'All Products';

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title={`${headingTitle} - Shop`} />

            <Header
                cartCount={cart.cartCount}
                onCartClick={() => cart.setDrawerOpen(true)}
                onSearch={handleSearch}
            />

            <main className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 sm:py-8">
                {/* Mobile Filter Toggle */}
                <div className="mb-4 flex items-center justify-between lg:hidden">
                    <h1 className="text-xl font-extrabold text-[#0d3b22]">
                        {headingTitle} ({products.length})
                    </h1>
                    <button
                        type="button"
                        onClick={() => setMobileFilterOpen((prev) => !prev)}
                        className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-sm font-semibold text-[#0d3b22]"
                    >
                        <SlidersHorizontal className="h-4 w-4 text-[#139a4b]" />
                        <span>Filters</span>
                    </button>
                </div>

                <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                    {/* Left Filters Sidebar */}
                    <aside
                        className={`w-full shrink-0 rounded-2xl border border-emerald-100 bg-white p-5 shadow-xs lg:block lg:w-[270px] ${
                            mobileFilterOpen ? 'block' : 'hidden'
                        }`}
                    >
                        <h2 className="border-b border-gray-100 pb-3 text-base font-extrabold text-gray-900">
                            Filters
                        </h2>

                        {/* Filter By Price */}
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                applyFilters();
                            }}
                            className="mt-4 border-b border-gray-100 pb-5"
                        >
                            <h3 className="text-sm font-bold text-gray-800">
                                Filter By Price
                            </h3>

                            {/* Range Slider */}
                            <div className="mt-3 space-y-2">
                                <input
                                    type="range"
                                    min="0"
                                    max="2500"
                                    step="50"
                                    value={maxPrice}
                                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                                    onMouseUp={() => applyFilters()}
                                    onTouchEnd={() => applyFilters()}
                                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-emerald-100 accent-[#139a4b]"
                                />
                            </div>

                            {/* Min / Max Inputs */}
                            <div className="mt-3 flex items-center gap-2">
                                <div className="relative flex-1">
                                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400">
                                        ৳
                                    </span>
                                    <input
                                        type="number"
                                        min="0"
                                        max={maxPrice}
                                        value={minPrice}
                                        onChange={(e) => setMinPrice(Number(e.target.value) || 0)}
                                        className="h-9 w-full rounded-lg border border-gray-200 pl-6 pr-2 text-xs font-semibold text-gray-700 outline-none focus:border-[#139a4b]"
                                    />
                                </div>
                                <span className="text-xs text-gray-400">-</span>
                                <div className="relative flex-1">
                                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400">
                                        ৳
                                    </span>
                                    <input
                                        type="number"
                                        min={minPrice}
                                        max="5000"
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(Number(e.target.value) || 0)}
                                        className="h-9 w-full rounded-lg border border-gray-200 pl-6 pr-2 text-xs font-semibold text-gray-700 outline-none focus:border-[#139a4b]"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="mt-3.5 w-full rounded-full bg-[#139a4b] py-2 text-sm font-semibold text-white transition hover:bg-[#0e7c3b]"
                            >
                                Filter
                            </button>
                        </form>

                        {/* Stock Status */}
                        <div className="mt-4 border-b border-gray-100 pb-5">
                            <h3 className="text-sm font-bold text-gray-800">
                                Stock Status
                            </h3>
                            <div className="mt-3 space-y-2.5">
                                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-600 hover:text-[#139a4b]">
                                    <input
                                        type="checkbox"
                                        checked={onSale}
                                        onChange={(e) => {
                                            const checked = e.target.checked;
                                            setOnSale(checked);
                                            applyFilters({ on_sale: checked });
                                        }}
                                        className="h-4 w-4 rounded border-gray-300 text-[#139a4b] accent-[#139a4b]"
                                    />
                                    <span>On sale</span>
                                </label>
                                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-600 hover:text-[#139a4b]">
                                    <input
                                        type="checkbox"
                                        checked={inStock}
                                        onChange={(e) => {
                                            const checked = e.target.checked;
                                            setInStock(checked);
                                            applyFilters({ in_stock: checked });
                                        }}
                                        className="h-4 w-4 rounded border-gray-300 text-[#139a4b] accent-[#139a4b]"
                                    />
                                    <span>In stock</span>
                                </label>
                            </div>
                        </div>

                        {/* Recently Viewed */}
                        {recentlyViewed.length > 0 && (
                            <div className="mt-4 pb-2">
                                <h3 className="text-sm font-bold text-gray-800">
                                    Recently Viewed
                                </h3>
                                <div className="mt-3 space-y-3">
                                    {recentlyViewed.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between gap-2.5"
                                        >
                                            <Link
                                                href={`/product/${item.slug}`}
                                                className="flex min-w-0 items-center gap-2.5 group/rv"
                                            >
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="h-10 w-10 shrink-0 rounded-lg border border-gray-100 bg-white object-contain p-0.5"
                                                />
                                                <div className="min-w-0">
                                                    <p className="truncate text-xs font-medium text-gray-700 group-hover/rv:text-[#139a4b]">
                                                        {item.name}
                                                    </p>
                                                    <div className="flex items-baseline gap-1.5">
                                                        <span className="text-xs font-bold text-[#139a4b]">
                                                            ৳{Number(item.price).toLocaleString('en-US')}
                                                        </span>
                                                        {item.old_price && (
                                                            <span className="text-[10px] text-gray-400 line-through">
                                                                ৳{Number(item.old_price).toLocaleString('en-US')}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => cart.addToCart(item)}
                                                aria-label={`Add ${item.name} to cart`}
                                                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#139a4b] text-white transition hover:bg-[#0e7c3b]"
                                            >
                                                <ShoppingCart className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Clear Filters Button */}
                        <button
                            type="button"
                            onClick={handleClearFilters}
                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-2 text-sm font-semibold text-gray-700 transition hover:border-[#139a4b] hover:text-[#139a4b]"
                        >
                            <ListFilter className="h-4 w-4" />
                            <span>Clear</span>
                        </button>
                    </aside>

                    {/* Right Main Product Area */}
                    <div className="min-w-0 flex-1">
                        {/* Heading + Sort By Dropdown */}
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                            <div className="hidden lg:block">
                                <h1 className="text-2xl font-extrabold tracking-tight text-[#0d3b22]">
                                    {headingTitle}
                                    <span className="ml-2 text-sm font-semibold text-gray-400">
                                        ({products.length} items)
                                    </span>
                                </h1>
                                {searchQuery && (
                                    <p className="mt-0.5 text-xs text-gray-500">
                                        Search: &ldquo;{searchQuery}&rdquo;
                                    </p>
                                )}
                            </div>

                            <div className="ml-auto flex items-center gap-2">
                                <select
                                    value={sort}
                                    onChange={(e) => {
                                        const nextSort = e.target.value;
                                        setSort(nextSort);
                                        applyFilters({ sort: nextSort });
                                    }}
                                    aria-label="Sort products"
                                    className="h-10 rounded-xl border border-emerald-200 bg-white px-4 text-sm font-medium text-gray-700 outline-none focus:border-[#139a4b]"
                                >
                                    <option value="latest">Sort by latest</option>
                                    <option value="price_asc">Price: Low to High</option>
                                    <option value="price_desc">Price: High to Low</option>
                                    <option value="discount">Biggest Discount</option>
                                </select>
                            </div>
                        </div>

                        {/* 4-Column Product Grid */}
                        {products.length > 0 ? (
                            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 xl:gap-4">
                                {products.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onAddToCart={cart.addToCart}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-emerald-100 bg-white p-12 text-center">
                                <p className="text-base font-medium text-gray-600">
                                    এই ফিল্টারে কোনো পণ্য পাওয়া যায়নি।
                                </p>
                                <button
                                    type="button"
                                    onClick={handleClearFilters}
                                    className="mt-4 inline-block rounded-full bg-[#139a4b] px-6 py-2 text-sm font-semibold text-white hover:bg-[#0e7c3b]"
                                >
                                    Reset Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />

            {/* Floating Cart Pill */}
            <FloatingCart
                cartTotal={cart.cartTotal}
                onClick={() => cart.setDrawerOpen(true)}
            />

            {/* Persistent Cart Drawer */}
            <CartDrawer
                open={cart.drawerOpen}
                onClose={() => cart.setDrawerOpen(false)}
                items={cart.items}
                cartTotal={cart.cartTotal}
                onUpdateQty={cart.updateQty}
                onRemove={cart.removeItem}
                onClear={cart.clearCart}
            />
            <FlyToCartLayer />
        </div>
    );
}
