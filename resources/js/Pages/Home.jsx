import React from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import Header from '../Components/Header';
import HeroBanner from '../Components/HeroBanner';
import CategorySection from '../Components/CategorySection';
import FeaturedProducts from '../Components/FeaturedProducts';
import WhyChooseUs from '../Components/WhyChooseUs';
import BlogSection from '../Components/BlogSection';
import Footer from '../Components/Footer';
import CartDrawer from '../Components/CartDrawer';
import FlyToCartLayer from '../Components/FlyToCartLayer';
import useCart from '../hooks/useCart';

export default function Home({ products = [], blogs = [] }) {
    const cart = useCart();
    const { props } = usePage();
    const cms = props?.siteSettings?.cms || {};

    const handleSearch = (q) => {
        router.get('/shop', q ? { q } : {});
    };

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title="খাঁটি ও নিরাপদ খাবার" />

            {/* Header & Category Navigation */}
            <Header
                cartCount={cart.cartCount}
                onCartClick={() => cart.setDrawerOpen(true)}
                onSearch={handleSearch}
            />

            {/* Hero Slider + 2 Stacked Promo Banners + Floating Cart */}
            <main>
                <HeroBanner
                    cartTotal={cart.cartTotal.toLocaleString('en-US')}
                    onFloatingCartClick={() => cart.setDrawerOpen(true)}
                />

                {/* Circular Shop by Category Section */}
                {cms.show_categories !== false && <CategorySection />}

                {/* Featured Products Grid (Newest First) + VIEW MORE -> /shop */}
                {cms.show_featured !== false && (
                    <FeaturedProducts products={products} onAddToCart={cart.addToCart} />
                )}

                {/* Why Choose Falaq Food Section */}
                {cms.show_why_us !== false && <WhyChooseUs />}

                {/* Latest Blogs Slider Section (Newest First) */}
                {cms.show_blogs !== false && <BlogSection blogs={blogs} />}
            </main>

            <Footer />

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
