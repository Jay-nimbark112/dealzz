
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Lock, Mail, User } from "lucide-react";

export default function SignupPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSignup = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        setMessage("Registration is not connected yet.");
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
                                Join Dealzz
                            </p>

                            <h1 className="mt-4 text-3xl font-black leading-tight lg:text-4xl">
                                Discover more. Compare better. Save more.
                            </h1>

                            <p className="mt-5 text-sm leading-6 text-gray-400">
                                Create your account and keep your favourite products and deals
                                together.
                            </p>
                        </div>

                        <p className="text-xs text-gray-500">
                            © 2026 Dealzz. All rights reserved.
                        </p>
                    </div>

                    {/* Signup Form */}
                    <div className="flex items-center p-5 sm:p-8 md:p-7 lg:p-10">
                        <div className="w-full">
                            <Link href="/" className="text-2xl font-black md:hidden">
                                DEAL<span className="text-[#A5E65A]">ZZ</span>
                            </Link>

                            <h2 className="mt-4 text-2xl font-bold sm:text-3xl md:mt-0">
                                Create account
                            </h2>

                            <p className="mt-2 text-sm text-gray-400">
                                Get started with Dealzz.
                            </p>

                            <form onSubmit={handleSignup} className="mt-6 space-y-4">
                                {/* Full Name */}
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-2 block text-sm font-medium"
                                    >
                                        Full name
                                    </label>

                                    <div className="flex items-center rounded-lg border border-white/10 bg-[#111111] px-3 transition-colors focus-within:border-[#A5E65A]">
                                        <User size={18} className="shrink-0 text-gray-500" />

                                        <input
                                            id="name"
                                            type="text"
                                            autoComplete="name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Enter your name"
                                            required
                                            className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-gray-600"
                                        />
                                    </div>
                                </div>

                                {/* Email */}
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
                                            className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-gray-600"
                                        />
                                    </div>
                                </div>

                                {/* Password Fields */}
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3">
                                    <div className="min-w-0">
                                        <label
                                            htmlFor="password"
                                            className="mb-2 block text-sm font-medium"
                                        >
                                            Password
                                        </label>

                                        <div className="flex items-center rounded-lg border border-white/10 bg-[#111111] px-3 transition-colors focus-within:border-[#A5E65A]">
                                            <Lock size={16} className="shrink-0 text-gray-500" />

                                            <input
                                                id="password"
                                                type="password"
                                                autoComplete="new-password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="Password"
                                                minLength={8}
                                                required
                                                className="w-full min-w-0 bg-transparent px-2 py-2.5 text-sm outline-none placeholder:text-gray-600"
                                            />
                                        </div>
                                    </div>

                                    <div className="min-w-0">
                                        <label
                                            htmlFor="confirmPassword"
                                            className="mb-2 block text-sm font-medium"
                                        >
                                            Confirm password
                                        </label>

                                        <div className="flex items-center rounded-lg border border-white/10 bg-[#111111] px-3 transition-colors focus-within:border-[#A5E65A]">
                                            <Lock size={16} className="shrink-0 text-gray-500" />

                                            <input
                                                id="confirmPassword"
                                                type="password"
                                                autoComplete="new-password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                placeholder="Confirm password"
                                                minLength={8}
                                                required
                                                className="w-full min-w-0 bg-transparent px-2 py-2.5 text-sm outline-none placeholder:text-gray-600"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full rounded-lg bg-[#A5E65A] py-3 text-sm font-bold text-black transition hover:bg-white"
                                >
                                    Create Account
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

                            <div className="my-5 border-t border-white/10" />

                            <p className="text-center text-sm text-gray-400">
                                Already have an account?{" "}
                                <Link
                                    href="/login"
                                    className="font-semibold text-[#A5E65A] hover:underline"
                                >
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
