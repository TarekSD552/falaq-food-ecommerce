import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Calendar, Clock, Eye } from 'lucide-react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

function formatDate(dateString) {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
}

export default function BlogShow({ blog, relatedBlogs = [] }) {
    const paragraphs = (blog.content || blog.excerpt || '')
        .split('\n\n')
        .filter(Boolean);

    const handleSearch = (q) => {
        router.get('/shop', q ? { q } : {});
    };

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title={blog.title} />

            <Header cartCount={0} onSearch={handleSearch} />

            <main className="mx-auto max-w-[920px] px-4 py-8 sm:px-6 sm:py-10">
                {/* Back Navigation */}
                <div className="mb-6 flex items-center justify-between">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-[#0d3b22] shadow-xs transition hover:border-[#139a4b] hover:text-[#139a4b]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>All Blogs</span>
                    </Link>

                    <Link
                        href="/"
                        className="text-sm font-semibold text-[#139a4b] hover:underline"
                    >
                        Back to Home
                    </Link>
                </div>

                {/* Article Container */}
                <article className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm">
                    {/* Hero Image */}
                    <div className="relative aspect-[16/9] max-h-[420px] w-full overflow-hidden bg-emerald-50">
                        <img
                            src={blog.image}
                            alt={blog.title}
                            className="h-full w-full object-cover"
                        />
                        <span className="absolute left-5 top-5 rounded-full bg-[#139a4b] px-4 py-1.5 text-xs font-bold tracking-wide text-white shadow-sm">
                            {blog.category}
                        </span>
                    </div>

                    {/* Article Body */}
                    <div className="p-6 sm:p-10">
                        {/* Meta Row with Dynamic Views */}
                        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500 sm:gap-6 sm:text-sm">
                            <span className="inline-flex items-center gap-1.5">
                                <Calendar className="h-4 w-4 text-[#139a4b]" />
                                {formatDate(blog.published_at)}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Clock className="h-4 w-4 text-[#139a4b]" />
                                {blog.read_time}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#139a4b]/10 px-3 py-1 text-[#0e7c3b]">
                                <Eye className="h-4 w-4 text-[#139a4b]" />
                                <span>{Number(blog.views || 0).toLocaleString('en-US')} views</span>
                            </span>
                        </div>

                        <h1 className="text-2xl font-extrabold leading-snug text-[#0d3b22] sm:text-3xl">
                            {blog.title}
                        </h1>

                        <p className="mt-4 rounded-xl border-l-4 border-[#139a4b] bg-[#f7fbf9] p-4 text-base font-medium leading-relaxed text-gray-700">
                            {blog.excerpt}
                        </p>

                        <div className="mt-6 space-y-5 text-[16px] leading-8 text-gray-700">
                            {paragraphs.map((para, idx) => (
                                <p key={idx} className="whitespace-pre-line">
                                    {para}
                                </p>
                            ))}
                        </div>
                    </div>
                </article>

                {/* Related Latest Blogs */}
                {relatedBlogs.length > 0 && (
                    <section className="mt-12">
                        <h2 className="mb-5 text-xl font-extrabold text-[#0d3b22] sm:text-2xl">
                            আরও পড়ুন
                        </h2>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                            {relatedBlogs.map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/blog/${item.slug}`}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-xs transition hover:-translate-y-1 hover:border-[#139a4b]/50 hover:shadow-md"
                                >
                                    <div className="aspect-[16/10] w-full overflow-hidden bg-emerald-50">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="flex flex-1 flex-col justify-between p-4">
                                        <h3 className="line-clamp-2 text-sm font-bold text-[#0d3b22] group-hover:text-[#139a4b]">
                                            {item.title}
                                        </h3>
                                        <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
                                            <span className="inline-flex items-center gap-1">
                                                <Eye className="h-3.5 w-3.5 text-[#139a4b]" />
                                                {Number(item.views || 0).toLocaleString('en-US')}
                                            </span>
                                            <span className="inline-flex items-center gap-1 font-semibold text-[#139a4b]">
                                                Read <ArrowRight className="h-3.5 w-3.5" />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </main>

            <Footer />
        </div>
    );
}
