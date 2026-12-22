import React from 'react';
import { ShieldCheck, Truck, PackageCheck, Headphones } from 'lucide-react';

const REASONS = [
    {
        id: 1,
        icon: ShieldCheck,
        title: '১০০% খাঁটি ও ভেজালমুক্ত',
        subtitle: '100% Pure & Lab Tested',
        description:
            'সরাসরি কৃষক ও নির্ভরযোগ্য উৎস থেকে সংগৃহীত, কোনো প্রকার কৃত্রিম রঙ বা কেমিক্যাল ছাড়া।',
    },
    {
        id: 2,
        icon: Truck,
        title: 'দ্রুত হোম ডেলিভারি',
        subtitle: 'Fast Nationwide Delivery',
        description:
            'ঢাকার ভেতরে ২৪–৪৮ ঘণ্টায় এবং সারা বাংলাদেশে নিরাপদ কুরিয়ারের মাধ্যমে দ্রুত ডেলিভারি।',
    },
    {
        id: 3,
        icon: PackageCheck,
        title: 'নিরাপদ ও ফুড-গ্রেড প্যাকিং',
        subtitle: 'Hygienic Packaging',
        description:
            'প্রতিটি পণ্য মানসম্মত ফুড-গ্রেড জার ও এয়ারটাইট প্যাকেজিংয়ে সিল করা থাকে।',
    },
    {
        id: 4,
        icon: Headphones,
        title: 'ক্যাশ অন ডেলিভারি ও সাপোর্ট',
        subtitle: 'Easy Return & Support',
        description:
            'পণ্য হাতে পেয়ে দেখে টাকা পরিশোধের সুবিধা এবং যেকোনো প্রয়োজনে তাৎক্ষণিক কাস্টমার কেয়ার।',
    },
];

export default function WhyChooseUs() {
    return (
        <section className="w-full border-t border-emerald-100/80 bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
                {/* Section Header */}
                <div className="mb-9 text-center">
                    <h2 className="text-2xl font-extrabold tracking-tight text-[#0d3b22] sm:text-[28px]">
                        Why Choose Falaq Food?
                    </h2>
                    <span className="mx-auto mt-2 block h-1 w-20 rounded-full bg-gradient-to-r from-[#139a4b] to-[#65c466]" />
                    <p className="mt-3 text-sm text-gray-500 sm:text-base">
                        কেন হাজারো পরিবার প্রতিদিন নিরাপদ ও খাঁটি খাবারের জন্য আমাদের ওপর ভরসা রাখে
                    </p>
                </div>

                {/* 4 Feature Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {REASONS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.id}
                                className="group rounded-2xl border border-emerald-100 bg-[#f7fbf9] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#139a4b]/50 hover:bg-white hover:shadow-[0_12px_28px_rgba(19,154,75,0.10)]"
                            >
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#139a4b]/10 text-[#139a4b] transition-colors duration-300 group-hover:bg-[#139a4b] group-hover:text-white">
                                    <Icon className="h-7 w-7" />
                                </div>
                                <h3 className="text-base font-bold text-[#0d3b22] sm:text-lg">
                                    {item.title}
                                </h3>
                                <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-[#139a4b]">
                                    {item.subtitle}
                                </p>
                                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
