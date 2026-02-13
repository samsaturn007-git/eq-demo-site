"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import Image from "next/image";
import {
  Mail,
  Lock,
  ArrowRight,
  Loader2,
  Sparkles,
  Eye,
  EyeOff,
  CheckCircle2,
  Sun,
  Moon,
} from "lucide-react";

export function Login() {
  const { login, isLoading, theme, toggleTheme } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };

  const handleTryDemo = async () => {
    setEmail("demo@equator.ai");
    setPassword("demo123");
    await new Promise((resolve) => setTimeout(resolve, 300));
    await login("demo@equator.ai", "demo123");
  };

  const benefits = [
    "Connect with 10,000+ verified creators",
    "Track campaign performance in real-time",
    "AI-powered brand matching & insights",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex relative overflow-hidden" data-login-page="">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(236, 72, 153, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-[120px] animate-pulse"
             style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-500/20 rounded-full blur-[100px] animate-pulse"
             style={{ animationDuration: '5s', animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px]" />
      </div>

      {/* Theme Toggle — floating */}
      <button
        onClick={toggleTheme}
        className="absolute top-6 right-6 z-20 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-all duration-200 backdrop-blur-sm cursor-pointer"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      {/* Left Side - Branding & Features */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 xl:px-24 w-full">
          {/* Logo */}
          <div
            className={`transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="flex items-center gap-4 mb-16">
              <div className="relative group">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500 to-orange-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                <Image
                  src="/images/eq_image.jpeg"
                  alt="Equator"
                  width={64}
                  height={64}
                  className="relative rounded-2xl object-cover shadow-2xl ring-2 ring-white/10"
                  priority
                />
              </div>
              <div>
                <Image
                  src="/images/eq_long_logo.jpeg"
                  alt="Equator"
                  width={140}
                  height={40}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Hero Text */}
          <div
            className={`mb-12 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <h1 className="text-5xl xl:text-6xl font-bold text-white mb-6 leading-[1.1]">
              Connect. Create.
              <br />
              <span className="bg-gradient-to-r from-pink-500 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                Grow Together.
              </span>
            </h1>
            <p className="text-xl text-slate-400 max-w-lg leading-relaxed mb-10">
              The AI-powered marketplace connecting brands with creators for
              authentic partnerships that drive real results.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-12">
              {benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-3 text-slate-300 transition-all duration-700 ${mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
                  style={{ transitionDelay: `${0.6 + idx * 0.1}s` }}
                >
                  <CheckCircle2 className="w-5 h-5 text-pink-500 flex-shrink-0" />
                  <span className="text-base">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Social proof */}
            <div
              className={`flex items-center gap-6 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: '0.9s' }}
            >
              <div>
                <p className="text-2xl font-bold text-white">2,500+</p>
                <p className="text-xs text-slate-500 uppercase tracking-wide">Active Brands</p>
              </div>
              <div className="w-px h-10 bg-slate-700" />
              <div>
                <p className="text-2xl font-bold text-white">10,000+</p>
                <p className="text-xs text-slate-500 uppercase tracking-wide">Creators</p>
              </div>
              <div className="w-px h-10 bg-slate-700" />
              <div>
                <p className="text-2xl font-bold text-white">₹12Cr+</p>
                <p className="text-xs text-slate-500 uppercase tracking-wide">Revenue Generated</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12 relative">
        {/* Mobile Background - Simplified */}
        <div className="lg:hidden absolute inset-0">
          <div className="absolute top-1/4 right-0 w-[300px] h-[300px] bg-pink-500/20 rounded-full blur-[100px] animate-pulse"
               style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-1/4 left-0 w-[250px] h-[250px] bg-orange-500/20 rounded-full blur-[80px] animate-pulse"
               style={{ animationDuration: '5s', animationDelay: '1s' }} />
        </div>

        {/* Form Container */}
        <div
          className={`relative w-full max-w-md transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Card Content */}
          <div data-login-card="" className="relative bg-slate-900/80 backdrop-blur-xl rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl">
            {/* Mobile Logo */}
            <div className="lg:hidden flex flex-col items-center mb-10">
              <div className="relative mb-4 group">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500 to-orange-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                <Image
                  src="/images/eq_image.jpeg"
                  alt="Equator"
                  width={72}
                  height={72}
                  className="relative rounded-2xl object-cover shadow-2xl ring-2 ring-white/10"
                  priority
                />
              </div>
              <Image
                src="/images/eq_long_logo.jpeg"
                alt="Equator"
                width={160}
                height={46}
                className="object-contain mb-3"
                priority
              />
              <p className="text-slate-400 text-sm font-medium">
                Sign in to continue
              </p>
            </div>

            {/* Desktop Header */}
            <div className="hidden lg:block mb-10">
              <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                Welcome Back
              </h1>
              <p className="text-slate-400 text-base">
                Sign in to continue to your dashboard
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div className="group">
                <label className="block text-sm font-semibold text-slate-300 mb-2.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail
                      className={`w-5 h-5 transition-all duration-300 ${
                        focusedInput === "email"
                          ? "text-pink-400 scale-110"
                          : "text-slate-500"
                      }`}
                    />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedInput("email")}
                    onBlur={() => setFocusedInput(null)}
                    placeholder="you@company.com"
                    data-login-input=""
                    className="w-full h-12 pl-12 pr-4 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500
                             focus:bg-slate-800/80 focus:border-pink-500/50 focus:outline-none focus:ring-2 focus:ring-pink-500/20
                             transition-all duration-300"
                    aria-label="Email address"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="group">
                <div className="flex items-center justify-between mb-2.5">
                  <label className="block text-sm font-semibold text-slate-300">
                    Password
                  </label>
                  <button
                    type="button"
                    className="text-xs text-slate-500 hover:text-pink-400 transition-colors duration-200 font-medium"
                    aria-label="Forgot password"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock
                      className={`w-5 h-5 transition-all duration-300 ${
                        focusedInput === "password"
                          ? "text-pink-400 scale-110"
                          : "text-slate-500"
                      }`}
                    />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedInput("password")}
                    onBlur={() => setFocusedInput(null)}
                    placeholder="Enter your password"
                    data-login-input=""
                    className="w-full h-12 pl-12 pr-12 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500
                             focus:bg-slate-800/80 focus:border-pink-500/50 focus:outline-none focus:ring-2 focus:ring-pink-500/20
                             transition-all duration-300"
                    aria-label="Password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-pink-400 transition-colors duration-200 cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 rounded-xl font-semibold text-white bg-gradient-to-r from-pink-500 to-orange-500
                         hover:from-pink-600 hover:to-orange-600
                         transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/30 hover:scale-[1.02]
                         disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                         focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-slate-900
                         flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-8">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
              <span className="text-sm text-slate-500 px-2 font-medium">
                or continue with
              </span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            </div>

            {/* Demo Button */}
            <button
              onClick={handleTryDemo}
              disabled={isLoading}
              className="relative w-full h-14 rounded-xl font-semibold overflow-hidden group border border-slate-700
                       hover:border-pink-500/50 transition-all duration-300 hover:scale-[1.02]
                       disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                       focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:ring-offset-2 focus:ring-offset-slate-900
                       cursor-pointer"
            >
              {/* Gradient Background on Hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <span className="relative flex items-center justify-center gap-3 text-slate-300 group-hover:text-white transition-colors duration-300">
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-pink-400 transition-transform duration-300 group-hover:scale-110" />
                    <span className="font-semibold">
                      Try Interactive Demo
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </span>
            </button>

            {/* Sign Up Link */}
            <p className="text-center text-slate-400 text-sm mt-8">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                className="text-pink-400 hover:text-pink-300 font-semibold transition-colors duration-200 focus:outline-none focus:underline cursor-pointer"
              >
                Create one now
              </button>
            </p>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-slate-500">
            <button
              type="button"
              className="hover:text-slate-300 transition-colors duration-200 focus:outline-none focus:text-slate-300 cursor-pointer"
            >
              Privacy
            </button>
            <span className="w-1 h-1 rounded-full bg-slate-600" />
            <button
              type="button"
              className="hover:text-slate-300 transition-colors duration-200 focus:outline-none focus:text-slate-300 cursor-pointer"
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
