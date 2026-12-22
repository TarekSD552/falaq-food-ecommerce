import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { ArrowRight, Calendar, Clock, Eye } from 'lucide-react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

function formatDate(dateString) {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}

export default function BlogIndex({ blogs = [] }) {
    const handleSearch = (q) => {
        router.get('/shop', q ? { q } : {});
    };

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title="Blog - খাঁটি খাবার ও স্বাস্থ্য পরামর্শ" />

            <Header cartCount={0} onSearch={handleSearch} />

            <main className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 sm:py-10">
                <div className="mb-8">
                    <h1 className="text-2xl font-extrabold tracking-tight text-[#0d3b22] sm:text-3xl">
                        Falaq Food Blog
                        <span className="mt-1.5 block h-1 w-20 rounded-full bg-gradient-to-r from-[#139a4b] to-[#65c466]" />
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 sm:text-base">
                        খাঁটি খাবার, স্বাস্থ্য পরামর্শ ও প্রাকৃতিক জীবনধারার সব আর্টিকেল
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {blogs.map((blog) => (
                        <article
                            key={blog.id}
                            className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#139a4b]/50 hover:shadow-md"
                        >
                            <Link
                                href={`/blog/${blog.slug}`}
                                className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-50"
                            >
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <span className="absolute left-3 top-3 rounded-full bg-[#139a4b] px-3 py-1 text-[11px] font-bold tracking-wide text-white">
                                    {blog.category}
                                </span>
                            </Link>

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
                                        <h2 className="line-clamp-2 text-lg font-bold leading-snug text-[#0d3b22] transition-colors group-hover:text-[#139a4b]">
                                            {blog.title}
                                        </h2>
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
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}
