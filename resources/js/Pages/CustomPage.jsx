import React from 'react';
import { Head, router } from '@inertiajs/react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

export default function CustomPage({ page }) {
    const handleSearch = (q) => {
        router.get('/shop', q ? { q } : {});
    };

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title={page.title} />

            <Header cartCount={0} onSearch={handleSearch} />

            <main className="mx-auto max-w-[960px] px-4 py-10 sm:px-6 sm:py-12">
                <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-xs sm:p-10">
                    <h1 className="text-2xl font-extrabold text-[#0d3b22] sm:text-3xl">
                        {page.title}
                        <span className="mt-2 block h-1 w-16 rounded-full bg-gradient-to-r from-[#139a4b] to-[#65c466]" />
                    </h1>

                    <div className="mt-6 whitespace-pre-line text-sm leading-7 text-gray-700 sm:text-base">
                        {page.content}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
