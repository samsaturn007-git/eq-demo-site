"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import Image from "next/image";
import {
  Store,
  Camera,
  ArrowRight,
  Check,
  Users,
  TrendingUp,
  Wallet,
  Video,
  Sparkles,
  Star,
} from "lucide-react";

export function RoleSelect() {
  const { setRole } = useApp();
  const [selected, setSelected] = useState<"business" | "creator" | null>(null);
  const [hoveredCard, setHoveredCard] = useState<"business" | "creator" | null>(
    null,
  );
  const [mounted, setMounted] = useState(false);
  const [autoSelectTimer, setAutoSelectTimer] = useState<NodeJS.Timeout | null>(
    null,
  );

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      if (!selected) {
        setSelected("business");
      }
    }, 3000);
    setAutoSelectTimer(timer);

    return () => {
      if (autoSelectTimer) clearTimeout(autoSelectTimer);
    };
  }, []);

  const handleSelect = (role: "business" | "creator") => {
    if (autoSelectTimer) clearTimeout(autoSelectTimer);
    setSelected(role);
  };

  const handleContinue = () => {
    if (selected) {
      setRole(selected);
    }
  };

  const businessFeatures = [
    { icon: Users, label: "AI Creator Matching" },
    { icon: TrendingUp, label: "Growth Analytics" },
    { icon: Sparkles, label: "Campaign Automation" },
  ];

  const creatorFeatures = [
    { icon: Wallet, label: "Earn with Brands" },
    { icon: Video, label: "Content Briefs" },
    { icon: Star, label: "Build Portfolio" },
  ];

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-bg-mesh" />

      {/* Floating Orbs */}
      <div className="absolute top-[10%] left-[15%] w-[600px] h-[600px] orb orb-primary animate-float-slow opacity-50" />
      <div
        className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] orb orb-secondary animate-float-slow opacity-40"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="absolute top-[40%] right-[30%] w-[400px] h-[400px] orb orb-accent animate-morph-blob opacity-30"
        style={{ animationDelay: "-2s" }}
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="relative w-full max-w-4xl">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="inline-flex items-center justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent-primary to-accent-secondary blur-lg opacity-50 animate-pulse-soft" />
              <Image
                src="/images/eq_image.jpeg"
                alt="Equator"
                width={64}
                height={64}
                className="relative rounded-2xl object-cover shadow-2xl"
                priority
              />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary font-display heading-tighter mb-4">
            How will you use{" "}
            <Image
              src="/images/eq_long_logo.jpeg"
              alt="Equator"
              width={180}
              height={50}
              className="inline-block object-contain align-middle mx-2"
              priority
            />
            ?
          </h1>
          <p className="text-text-secondary text-lg max-w-md mx-auto">
            Select your role to unlock personalized features and experiences
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-10">
          {/* Business Owner Card */}
          <button
            onClick={() => handleSelect("business")}
            onMouseEnter={() => setHoveredCard("business")}
            onMouseLeave={() => setHoveredCard(null)}
            className={`
              relative group text-left transition-all duration-500
              ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
            `}
            style={{ transitionDelay: "0.2s" }}
          >
            {/* Card Glow Effect */}
            <div
              className={`
              absolute -inset-[1px] rounded-3xl transition-all duration-500
              ${
                selected === "business"
                  ? "bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500 opacity-100"
                  : hoveredCard === "business"
                    ? "bg-gradient-to-r from-indigo-500/50 via-violet-500/50 to-indigo-500/50 opacity-100"
                    : "opacity-0"
              }
            `}
            />
            <div
              className={`
              absolute -inset-[1px] rounded-3xl blur-xl transition-all duration-500
              ${
                selected === "business"
                  ? "bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500 opacity-40"
                  : "opacity-0"
              }
            `}
            />

            {/* Card Content */}
            <div
              className={`
              relative glass-card rounded-3xl p-8 lg:p-10 h-full transition-all duration-500
              ${selected === "business" ? "bg-bg-elevated" : ""}
            `}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div
                  className={`
                  w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500
                  ${
                    selected === "business"
                      ? "bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/30"
                      : "bg-indigo-500/15"
                  }
                `}
                >
                  <Store
                    className={`w-8 h-8 transition-colors duration-300 ${selected === "business" ? "text-white" : "text-indigo-400"}`}
                  />
                </div>
                <div
                  className={`
                  w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
                  ${
                    selected === "business"
                      ? "bg-gradient-to-r from-indigo-500 to-violet-500 scale-100 opacity-100"
                      : "bg-border scale-75 opacity-0"
                  }
                `}
                >
                  <Check className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Title & Description */}
              <h2 className="text-2xl font-bold text-text-primary font-display mb-3">
                Business Owner
              </h2>
              <p className="text-text-secondary leading-relaxed mb-8">
                Supercharge your brand with AI-powered creator marketing.
                Connect with verified creators who perfectly match your vision.
              </p>

              {/* Features */}
              <div className="space-y-3">
                {businessFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
                      ${selected === "business" ? "bg-indigo-500/10" : "bg-white/[0.02]"}
                    `}
                    style={{ transitionDelay: `${idx * 50}ms` }}
                  >
                    <feature.icon
                      className={`w-5 h-5 ${selected === "business" ? "text-indigo-400" : "text-text-muted"}`}
                    />
                    <span
                      className={`text-sm font-medium ${selected === "business" ? "text-indigo-300" : "text-text-tertiary"}`}
                    >
                      {feature.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Hover Arrow */}
              <div
                className={`
                absolute bottom-8 right-8 w-10 h-10 rounded-full flex items-center justify-center
                bg-gradient-to-r from-indigo-500/20 to-violet-500/20
                transition-all duration-300
                ${hoveredCard === "business" || selected === "business" ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
              `}
              >
                <ArrowRight className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
          </button>

          {/* Content Creator Card */}
          <button
            onClick={() => handleSelect("creator")}
            onMouseEnter={() => setHoveredCard("creator")}
            onMouseLeave={() => setHoveredCard(null)}
            className={`
              relative group text-left transition-all duration-500
              ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
            `}
            style={{ transitionDelay: "0.3s" }}
          >
            {/* Card Glow Effect */}
            <div
              className={`
              absolute -inset-[1px] rounded-3xl transition-all duration-500
              ${
                selected === "creator"
                  ? "bg-gradient-to-r from-violet-500 via-pink-500 to-violet-500 opacity-100"
                  : hoveredCard === "creator"
                    ? "bg-gradient-to-r from-violet-500/50 via-pink-500/50 to-violet-500/50 opacity-100"
                    : "opacity-0"
              }
            `}
            />
            <div
              className={`
              absolute -inset-[1px] rounded-3xl blur-xl transition-all duration-500
              ${
                selected === "creator"
                  ? "bg-gradient-to-r from-violet-500 via-pink-500 to-violet-500 opacity-40"
                  : "opacity-0"
              }
            `}
            />

            {/* Card Content */}
            <div
              className={`
              relative glass-card rounded-3xl p-8 lg:p-10 h-full transition-all duration-500
              ${selected === "creator" ? "bg-bg-elevated" : ""}
            `}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div
                  className={`
                  w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500
                  ${
                    selected === "creator"
                      ? "bg-gradient-to-br from-violet-500 to-pink-500 shadow-lg shadow-violet-500/30"
                      : "bg-violet-500/15"
                  }
                `}
                >
                  <Camera
                    className={`w-8 h-8 transition-colors duration-300 ${selected === "creator" ? "text-white" : "text-violet-400"}`}
                  />
                </div>
                <div
                  className={`
                  w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
                  ${
                    selected === "creator"
                      ? "bg-gradient-to-r from-violet-500 to-pink-500 scale-100 opacity-100"
                      : "bg-border scale-75 opacity-0"
                  }
                `}
                >
                  <Check className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Title & Description */}
              <h2 className="text-2xl font-bold text-text-primary font-display mb-3">
                Content Creator
              </h2>
              <p className="text-text-secondary leading-relaxed mb-8">
                Turn your creativity into consistent income. Get matched with
                brands that love your unique style and content.
              </p>

              {/* Features */}
              <div className="space-y-3">
                {creatorFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
                      ${selected === "creator" ? "bg-violet-500/10" : "bg-white/[0.02]"}
                    `}
                    style={{ transitionDelay: `${idx * 50}ms` }}
                  >
                    <feature.icon
                      className={`w-5 h-5 ${selected === "creator" ? "text-violet-400" : "text-text-muted"}`}
                    />
                    <span
                      className={`text-sm font-medium ${selected === "creator" ? "text-violet-300" : "text-text-tertiary"}`}
                    >
                      {feature.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Hover Arrow */}
              <div
                className={`
                absolute bottom-8 right-8 w-10 h-10 rounded-full flex items-center justify-center
                bg-gradient-to-r from-violet-500/20 to-pink-500/20
                transition-all duration-300
                ${hoveredCard === "creator" || selected === "creator" ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
              `}
              >
                <ArrowRight className="w-5 h-5 text-violet-400" />
              </div>
            </div>
          </button>
        </div>

        {/* Continue Button */}
        <div
          className={`
          flex justify-center transition-all duration-500
          ${selected ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"}
        `}
        >
          <button
            onClick={handleContinue}
            className="relative group px-10 py-4 rounded-2xl font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            {/* Button Background */}
            <div
              className={`
              absolute inset-0 transition-all duration-500
              ${
                selected === "business"
                  ? "bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500"
                  : "bg-gradient-to-r from-violet-500 via-pink-500 to-violet-500"
              }
            `}
            />

            {/* Shimmer Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity">
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </div>

            {/* Glow */}
            <div
              className={`
              absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300
              ${
                selected === "business"
                  ? "shadow-[0_0_40px_rgba(99,102,241,0.5)]"
                  : "shadow-[0_0_40px_rgba(139,92,246,0.5)]"
              }
            `}
            />

            {/* Content */}
            <span className="relative flex items-center gap-3">
              Continue as {selected === "business" ? "Business" : "Creator"}
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </button>
        </div>

        {/* Footer */}
        <p
          className={`
          text-center text-text-muted text-sm mt-10 transition-all duration-700
          ${mounted ? "opacity-100" : "opacity-0"}
        `}
          style={{ transitionDelay: "0.5s" }}
        >
          You can always change this later in settings
        </p>
      </div>
    </div>
  );
}
