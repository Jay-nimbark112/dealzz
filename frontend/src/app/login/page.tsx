
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Lock, Mail } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage("Authentication is not connected yet.");
    };

    return (
        <main className="min-h-screen w-full overflow-x-hidden bg-[#111111] px-4 py-5 text-white sm:px-5 lg:px-12">
            <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-[#A5E65A]"
            >
                <ArrowLeft size={17} />
                Back to Dealzz
            </Link>

            <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-5xl items-center justify-center py-6 sm:py-8">
                <div className="grid w-full overflow-hidden rounded-2xl border border-white/10 bg-[#181818] md:grid-cols-2">
                    {/* Desktop Welcome Section */}
                    <div className="hidden flex-col justify-between bg-[#151D18] p-10 md:flex lg:p-14">
                        <Link href="/" className="text-3xl font-black">
                            DEAL<span className="text-[#A5E65A]">ZZ</span>
                        </Link>

                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A5E65A]">
                                Welcome Back
                            </p>

                            <h1 className="mt-4 text-3xl font-black leading-tight lg:text-4xl">
                                Great deals are waiting for you.
                            </h1>

                            <p className="mt-5 text-sm leading-6 text-gray-400">
                                Sign in to discover products, compare prices, and keep your
                                favourite deals in one place.
                            </p>
                        </div>

                        <p className="text-xs text-gray-500">
                            © 2026 Dealzz. All rights reserved.
                        </p>
                    </div>

                    {/* Login Form */}
                    <div className="flex items-center p-5 sm:p-8 md:p-7 lg:p-14">
                        <div className="w-full">
                            <Link href="/" className="text-2xl font-black md:hidden">
                                DEAL<span className="text-[#A5E65A]">ZZ</span>
                            </Link>

                            <h2 className="mt-5 text-2xl font-bold sm:text-3xl md:mt-0">
                                Welcome back
                            </h2>

                            <p className="mt-2 text-sm text-gray-400">
                                Sign in to your Dealzz account.
                            </p>

                            <form
                                onSubmit={handleLogin}
                                className="mt-7 space-y-5 sm:mt-8"
                            >
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-medium"
                                    >
                                        Email address
                                    </label>

                                    <div className="flex items-center rounded-lg border border-white/10 bg-[#111111] px-3 transition-colors focus-within:border-[#A5E65A]">
                                        <Mail size={18} className="shrink-0 text-gray-500" />

                                        <input
                                            id="email"
                                            type="email"
                                            autoComplete="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email"
                                            required
                                            className="w-full min-w-0 bg-transparent px-3 py-3 text-sm outline-none placeholder:text-gray-600"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="password"
                                        className="mb-2 block text-sm font-medium"
                                    >
                                        Password
                                    </label>

                                    <div className="flex items-center rounded-lg border border-white/10 bg-[#111111] px-3 transition-colors focus-within:border-[#A5E65A]">
                                        <Lock size={18} className="shrink-0 text-gray-500" />

                                        <input
                                            id="password"
                                            type="password"
                                            autoComplete="current-password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter your password"
                                            required
                                            className="w-full min-w-0 bg-transparent px-3 py-3 text-sm outline-none placeholder:text-gray-600"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <Link
                                        href="/forgot-password"
                                        className="text-xs text-[#A5E65A] hover:underline"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full rounded-lg bg-[#A5E65A] py-3.5 text-sm font-bold text-black transition hover:bg-white"
                                >
                                    Sign In
                                </button>

                                {message && (
                                    <p
                                        role="status"
                                        className="text-center text-xs text-yellow-400"
                                    >
                                        {message}
                                    </p>
                                )}
                            </form>

                            <div className="my-7 border-t border-white/10" />

                            <p className="text-center text-sm text-gray-400">
                                Don't have an account?{" "}
                                <Link
                                    href="/signup"
                                    className="font-semibold text-[#A5E65A] hover:underline"
                                >
                                    Create account
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
