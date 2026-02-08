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
  Shield,
  Zap,
  TrendingUp,
} from "lucide-react";

export function Login() {
  const { login, isLoading } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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

  const features = [
    { icon: Zap, label: "AI-Powered Matching", delay: 0.3 },
    { icon: TrendingUp, label: "Growth Analytics", delay: 0.4 },
    { icon: Shield, label: "Secure Platform", delay: 0.5 },
  ];

  return (
    <div className="min-h-screen bg-bg-primary flex relative overflow-hidden">
      {/* Left Side - Branding & Features */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        {/* Animated Background */}
        <div className="absolute inset-0 gradient-bg-mesh" />

        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] orb orb-primary animate-float-slow opacity-60" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] orb orb-secondary animate-float-slow opacity-50"
          style={{ animationDelay: "-4s" }}
        />
        <div
          className="absolute top-1/2 left-1/3 w-[300px] h-[300px] orb orb-accent animate-morph-blob opacity-40"
          style={{ animationDelay: "-2s" }}
        />

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 grid-pattern opacity-30" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 xl:px-24">
          {/* Logo */}
          <div
            className={`transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="flex items-center gap-4 mb-12">
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent-primary to-accent-secondary blur-lg opacity-50" />
                <Image
                  src="/images/eq_image.jpeg"
                  alt="Equator"
                  width={56}
                  height={56}
                  className="relative rounded-2xl object-cover shadow-2xl animate-breathe"
                  priority
                />
              </div>
              <div>
                <Image
                  src="/images/eq_long_logo.jpeg"
                  alt="Equator"
                  width={120}
                  height={34}
                  className="object-contain"
                  priority
                />
                <p className="text-sm text-text-tertiary mt-1">
                  Creator Marketplace
                </p>
              </div>
            </div>
          </div>

          {/* Hero Text */}
          <div
            className={`mb-12 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <h1 className="text-4xl xl:text-5xl font-bold text-white font-display heading-tighter leading-tight mb-6">
              Connect. Create.
              <br />
              <span className="gradient-text">Grow Together.</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-md leading-relaxed">
              The AI-powered marketplace connecting brands with creators for
              authentic partnerships that drive real results.
            </p>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-3">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-2 px-4 py-2 rounded-full glass-light transition-all duration-700 hover:scale-105 cursor-default ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${feature.delay}s` }}
              >
                <feature.icon className="w-4 h-4 text-text-secondary" />
                <span className="text-sm text-text-secondary">
                  {feature.label}
                </span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div
            className={`mt-16 grid grid-cols-3 gap-8 transition-all duration-700 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {[
              { value: "10K+", label: "Creators" },
              { value: "500+", label: "Brands" },
              { value: "$2M+", label: "Payouts" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-2xl font-bold text-white font-display">
                  {stat.value}
                </div>
                <div className="text-sm text-text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12 relative">
        {/* Mobile Background Orbs */}
        <div className="lg:hidden absolute inset-0 gradient-bg-mesh" />
        <div className="lg:hidden absolute top-1/4 right-0 w-[300px] h-[300px] orb orb-primary animate-float-slow opacity-40" />
        <div
          className="lg:hidden absolute bottom-1/4 left-0 w-[250px] h-[250px] orb orb-secondary animate-float-slow opacity-30"
          style={{ animationDelay: "-3s" }}
        />

        {/* Form Container */}
        <div
          className={`relative w-full max-w-md transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Card with Gradient Border */}
          <div className="relative">
            {/* Animated Glow Border */}
            <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-white/10 via-white/5 to-white/10 opacity-60 blur-sm" />

            {/* Card Content */}
            <div className="relative glass-card rounded-3xl p-8 sm:p-10">
              {/* Mobile Logo */}
              <div className="lg:hidden flex flex-col items-center mb-8">
                <div className="relative mb-4">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent-primary to-accent-secondary blur-lg opacity-50" />
                  <Image
                    src="/images/eq_image.jpeg"
                    alt="Equator"
                    width={64}
                    height={64}
                    className="relative rounded-2xl object-cover shadow-2xl animate-breathe"
                    priority
                  />
                </div>
                <Image
                  src="/images/eq_long_logo.jpeg"
                  alt="Equator"
                  width={140}
                  height={40}
                  className="object-contain mb-2"
                  priority
                />
                <p className="text-text-tertiary text-sm">
                  Sign in to continue
                </p>
              </div>

              {/* Desktop Header */}
              <div className="hidden lg:block mb-8">
                <h1 className="text-2xl font-bold text-white font-display heading-tight mb-2">
                  Welcome Back
                </h1>
                <p className="text-text-tertiary">
                  Sign in to continue to your dashboard
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail
                        className={`w-5 h-5 transition-colors duration-300 ${focusedInput === "email" ? "text-white" : "text-text-muted"}`}
                      />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocusedInput("email")}
                      onBlur={() => setFocusedInput(null)}
                      placeholder="you@company.com"
                      style={{ paddingLeft: '3rem' }}
                      className="w-full h-12 px-4 rounded-xl bg-bg-secondary border border-border text-text-primary placeholder-text-muted focus:border-white/20 focus:outline-none focus:ring-1 focus:ring-white/10 transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-text-secondary">
                      Password
                    </label>
                    <button
                      type="button"
                      className="text-xs text-text-muted hover:text-text-secondary transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock
                        className={`w-5 h-5 transition-colors duration-300 ${focusedInput === "password" ? "text-white" : "text-text-muted"}`}
                      />
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setFocusedInput("password")}
                      onBlur={() => setFocusedInput(null)}
                      placeholder="Enter your password"
                      style={{ paddingLeft: '3rem' }}
                      className="w-full h-12 px-4 rounded-xl bg-bg-secondary border border-border text-text-primary placeholder-text-muted focus:border-white/20 focus:outline-none focus:ring-1 focus:ring-white/10 transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Sign In Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 rounded-xl font-semibold text-white bg-gradient-to-r from-[#ff0080] to-[#ff3399] hover:from-[#ff3399] hover:to-[#ff66b2] transition-all duration-300 hover:shadow-lg hover:shadow-[#ff0080]/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-8">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border-light to-transparent" />
                <span className="text-sm text-text-muted px-2">
                  or continue with
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border-light to-transparent" />
              </div>

              {/* Demo Button */}
              <button
                onClick={handleTryDemo}
                disabled={isLoading}
                className="relative w-full py-4 rounded-xl font-medium text-text-secondary overflow-hidden group border border-border hover:border-white/15 hover:text-white transition-all duration-300"
              >
                {/* Content */}
                <span className="relative flex items-center justify-center gap-3">
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 text-[#ff0080]" />
                      <span className="font-semibold">
                        Try Interactive Demo
                      </span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </span>
              </button>

              {/* Sign Up Link */}
              <p className="text-center text-text-tertiary text-sm mt-8">
                Don&apos;t have an account?{" "}
                <button className="text-white hover:text-text-secondary font-medium transition-colors">
                  Create one now
                </button>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-text-muted">
            <span className="flex items-center gap-2">
              2025
              <Image
                src="/images/eq_long_logo.jpeg"
                alt="Equator"
                width={70}
                height={20}
                className="object-contain"
              />
            </span>
            <span className="w-1 h-1 rounded-full bg-text-muted" />
            <button className="hover:text-text-secondary transition-colors">
              Privacy
            </button>
            <span className="w-1 h-1 rounded-full bg-text-muted" />
            <button className="hover:text-text-secondary transition-colors">
              Terms
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
