import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

export default function SignIn() {
    const [mode, setMode] = useState('login');
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, clearErrors } = useForm({
        name: '',
        login: '',
        password: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (mode === 'login') {
            post('/sign-in');
        } else {
            post('/register');
        }
    };

    const handleSearch = (q) => {
        router.get('/shop', q ? { q } : {});
    };

    return (
        <div className="min-h-screen bg-[#f1f8f4]">
            <Head title={mode === 'login' ? 'Sign In' : 'Create Account'} />

            <Header cartCount={0} onSearch={handleSearch} />

            <main className="mx-auto max-w-[480px] px-4 py-10 sm:px-6 sm:py-14">
                <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
                    {/* Toggle Tabs */}
                    <div className="mb-6 grid grid-cols-2 rounded-full bg-[#f1f8f4] p-1">
                        <button
                            type="button"
                            onClick={() => {
                                setMode('login');
                                clearErrors();
                            }}
                            className={`rounded-full py-2 text-sm font-bold transition ${
                                mode === 'login'
                                    ? 'bg-[#139a4b] text-white shadow-xs'
                                    : 'text-gray-600 hover:text-[#139a4b]'
                            }`}
                        >
                            Sign In
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setMode('register');
                                clearErrors();
                            }}
                            className={`rounded-full py-2 text-sm font-bold transition ${
                                mode === 'register'
                                    ? 'bg-[#139a4b] text-white shadow-xs'
                                    : 'text-gray-600 hover:text-[#139a4b]'
                            }`}
                        >
                            Register
                        </button>
                    </div>

                    <h1 className="text-center text-2xl font-extrabold text-[#0d3b22]">
                        {mode === 'login' ? 'Welcome Back!' : 'Create Account'}
                    </h1>
                    <p className="mt-1 text-center text-sm text-gray-500">
                        {mode === 'login'
                            ? 'একাউন্টে লগইন করুন (Admin ও Customer উভয়ের জন্য)'
                            : 'নতুন কাস্টমার একাউন্ট তৈরি করে দ্রুত অর্ডার করুন'}
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                        {mode === 'register' && (
                            <div>
                                <label className="mb-1 block text-xs font-bold text-gray-600">
                                    Full Name
                                </label>
                                <div className="relative">
                                    <User className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        required
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="আপনার নাম"
                                        className="h-10 w-full rounded-xl border border-emerald-200 pl-10 pr-4 text-sm outline-none focus:border-[#139a4b]"
                                    />
                                </div>
                                {errors.name && (
                                    <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                                )}
                            </div>
                        )}

                        <div>
                            <label className="mb-1 block text-xs font-bold text-gray-600">
                                Email or Phone
                            </label>
                            <div className="relative">
                                {mode === 'login' ? (
                                    <Mail className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
                                ) : (
                                    <Phone className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
                                )}
                                <input
                                    type="text"
                                    required
                                    value={data.login}
                                    onChange={(e) => setData('login', e.target.value)}
                                    placeholder="017XXXXXXXX / email@example.com"
                                    className="h-10 w-full rounded-xl border border-emerald-200 pl-10 pr-4 text-sm outline-none focus:border-[#139a4b]"
                                />
                            </div>
                            {errors.login && (
                                <p className="mt-1 text-xs text-red-500">{errors.login}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-bold text-gray-600">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="••••••••"
                                    className="h-10 w-full rounded-xl border border-emerald-200 pl-10 pr-10 text-sm outline-none focus:border-[#139a4b]"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    className="absolute right-3 top-2.5 text-gray-400 transition hover:text-[#139a4b]"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="h-11 w-full rounded-full bg-[#139a4b] text-sm font-bold text-white transition hover:bg-[#0e7c3b] disabled:opacity-60"
                        >
                            {processing
                                ? 'Please wait...'
                                : mode === 'login'
                                  ? 'Sign In'
                                  : 'Create Account'}
                        </button>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
}
