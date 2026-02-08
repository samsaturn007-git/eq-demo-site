"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Upload,
  Loader2,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Building2,
  User,
  MapPin,
  Phone,
  Instagram,
  Package,
  Palette,
  Heart,
  Zap,
  ChevronRight,
} from "lucide-react";
import { categoryIcons, categoryColors, type Category } from "@/data/products";

const categories: Category[] = [
  "Fashion",
  "Food & Bev",
  "Beauty",
  "Home & Living",
  "Wellness",
  "Accessories",
  "Street Food",
  "Crafts",
];

const locations = [
  "Mangaldas Market",
  "Linking Road",
  "Andheri",
  "Malad",
  "Borivali",
  "Pune",
  "Delhi",
  "Home-Based",
];

const brandTones = [
  { label: "Budget-Friendly", icon: Heart, color: "emerald" },
  { label: "Premium", icon: Sparkles, color: "amber" },
  { label: "Trendy", icon: Zap, color: "pink" },
  { label: "Traditional", icon: Building2, color: "orange" },
  { label: "Playful", icon: Palette, color: "violet" },
];

const audiences = [
  "College Students",
  "Working Professionals",
  "Homemakers",
  "Festive Shoppers",
  "Health-Conscious",
  "General",
];

const sampleProducts = [
  {
    name: "Printed Cotton Kurti",
    price: 899,
    category: "Fashion" as Category,
    icon: "👗",
  },
  {
    name: "Artisan Coffee Blend",
    price: 450,
    category: "Food & Bev" as Category,
    icon: "☕",
  },
  {
    name: "Natural Lip Butter",
    price: 349,
    category: "Beauty" as Category,
    icon: "✨",
  },
  {
    name: "Handwoven Table Runner",
    price: 1200,
    category: "Home & Living" as Category,
    icon: "🏠",
  },
  {
    name: "Ayurvedic Face Oil",
    price: 599,
    category: "Wellness" as Category,
    icon: "🧘",
  },
  {
    name: "Silk Hair Scrunchie",
    price: 249,
    category: "Accessories" as Category,
    icon: "👜",
  },
];

export function Onboarding() {
  const { role, completeOnboarding } = useApp();
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [analyzeProgress, setAnalyzeProgress] = useState(0);

  // Business data
  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [location, setLocation] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [instagram, setInstagram] = useState("");
  const [brandTone, setBrandTone] = useState("");
  const [targetAudience, setTargetAudience] = useState("");

  const isBusinessOnboarding = role === "business";
  const totalSteps = isBusinessOnboarding ? 3 : 2;

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNext = async () => {
    if (step === totalSteps) {
      if (isBusinessOnboarding && step === 3 && !showProfile) {
        setIsAnalyzing(true);
        // Animated progress
        const interval = setInterval(() => {
          setAnalyzeProgress((prev) => {
            if (prev >= 100) {
              clearInterval(interval);
              return 100;
            }
            return prev + 2;
          });
        }, 40);
        await new Promise((resolve) => setTimeout(resolve, 2500));
        clearInterval(interval);
        setAnalyzeProgress(100);
        setIsAnalyzing(false);
        setShowProfile(true);
      } else {
        completeOnboarding({
          businessName,
          name: ownerName,
          category,
          location,
          whatsapp,
          instagram,
        });
      }
    } else {
      setStep(step + 1);
    }
  };

  const handleFinish = () => {
    completeOnboarding({
      businessName,
      name: ownerName,
      category,
      location,
      whatsapp,
      instagram,
    });
  };

  const canProceed = () => {
    if (step === 1) {
      return businessName && ownerName && category && location;
    }
    if (step === 2) return true;
    if (step === 3) {
      return brandTone && targetAudience;
    }
    return false;
  };

  const stepLabels = ["Business Details", "Products", "Brand Profile"];

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-bg-mesh" />

      {/* Floating Orbs */}
      <div className="absolute top-[5%] left-[10%] w-[600px] h-[600px] orb orb-primary animate-float-slow opacity-40" />
      <div
        className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] orb orb-secondary animate-float-slow opacity-30"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="absolute top-[50%] right-[20%] w-[300px] h-[300px] orb orb-accent animate-morph-blob opacity-25"
        style={{ animationDelay: "-3s" }}
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div
        className={`relative w-full max-w-3xl transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {/* Step Progress */}
        <div className="mb-10">
          {/* Steps Indicator */}
          <div className="flex items-center justify-between mb-6">
            {Array.from({ length: totalSteps }).map((_, idx) => (
              <div key={idx} className="flex items-center flex-1">
                <div className="flex flex-col items-center relative">
                  {/* Step Circle */}
                  <div
                    className={`
                    relative w-12 h-12 rounded-full flex items-center justify-center font-semibold text-sm
                    transition-all duration-500
                    ${
                      idx + 1 < step
                        ? "bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/30"
                        : idx + 1 === step
                          ? "bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/30 animate-pulse-soft"
                          : "bg-bg-secondary border-2 border-border text-text-muted"
                    }
                  `}
                  >
                    {idx + 1 < step ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <span>{idx + 1}</span>
                    )}

                    {/* Active Ring */}
                    {idx + 1 === step && (
                      <div className="absolute inset-0 rounded-full border-2 border-accent-primary animate-ping opacity-30" />
                    )}
                  </div>

                  {/* Step Label */}
                  <span
                    className={`
                    absolute -bottom-7 whitespace-nowrap text-xs font-medium transition-colors duration-300
                    ${idx + 1 <= step ? "text-text-secondary" : "text-text-muted"}
                  `}
                  >
                    {stepLabels[idx]}
                  </span>
                </div>

                {/* Connector Line */}
                {idx < totalSteps - 1 && (
                  <div className="flex-1 h-[2px] mx-4 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary transition-all duration-700 ease-out"
                      style={{ width: idx + 1 < step ? "100%" : "0%" }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main Card */}
        <div className="relative">
          {/* Card Glow */}
          <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-accent-primary/30 via-accent-secondary/20 to-accent-highlight/10 opacity-60 blur-sm" />

          {/* Card Content */}
          <div className="relative glass-card rounded-3xl p-8 sm:p-10">
            {/* Step 1: Business Details */}
            {step === 1 && (
              <div className="animate-fade-up">
                <div className="text-center mb-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 mb-5">
                    <Building2 className="w-8 h-8 text-accent-primary" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white font-display heading-tight mb-3">
                    Tell us about your business
                  </h2>
                  <p className="text-text-secondary max-w-md mx-auto">
                    This helps us match you with the right creators for your
                    brand
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Business Name */}
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                        <Building2 className="w-4 h-4" />
                        Business Name
                      </label>
                      <input
                        type="text"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Your Brand Name"
                        className="input py-3.5 rounded-xl bg-bg-secondary/80 border-border focus:border-accent-primary"
                      />
                    </div>

                    {/* Owner Name */}
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                        <User className="w-4 h-4" />
                        Owner Name
                      </label>
                      <input
                        type="text"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="Your Name"
                        className="input py-3.5 rounded-xl bg-bg-secondary/80 border-border focus:border-accent-primary"
                      />
                    </div>
                  </div>

                  {/* Category Selection */}
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                      <Package className="w-4 h-4" />
                      Business Category
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat, idx) => (
                        <button
                          key={cat}
                          onClick={() => setCategory(cat)}
                          className={`
                            relative px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300
                            ${
                              category === cat
                                ? "text-white shadow-lg"
                                : "bg-bg-secondary/80 text-text-tertiary hover:text-text-secondary hover:bg-bg-tertiary border border-border"
                            }
                          `}
                          style={{
                            backgroundColor:
                              category === cat
                                ? categoryColors[cat]
                                : undefined,
                            boxShadow:
                              category === cat
                                ? `0 4px 20px ${categoryColors[cat]}40`
                                : undefined,
                            animationDelay: `${idx * 30}ms`,
                          }}
                        >
                          <span className="flex items-center gap-2">
                            <span>{categoryIcons[cat]}</span>
                            {cat}
                          </span>
                          {category === cat && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white flex items-center justify-center">
                              <Check className="w-3 h-3 text-gray-900" />
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Location */}
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                        <MapPin className="w-4 h-4" />
                        Location
                      </label>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="input py-3.5 rounded-xl bg-bg-secondary/80 border-border focus:border-accent-primary appearance-none cursor-pointer"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 12px center",
                        }}
                      >
                        <option value="">Select location</option>
                        {locations.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* WhatsApp */}
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                        <Phone className="w-4 h-4" />
                        WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="input py-3.5 rounded-xl bg-bg-secondary/80 border-border focus:border-accent-primary"
                      />
                    </div>
                  </div>

                  {/* Instagram */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                      <Instagram className="w-4 h-4" />
                      Instagram Handle
                      <span className="text-text-muted text-xs">
                        (Optional)
                      </span>
                    </label>
                    <input
                      type="text"
                      value={instagram}
                      onChange={(e) => setInstagram(e.target.value)}
                      placeholder="@yourbrand"
                      className="input py-3.5 rounded-xl bg-bg-secondary/80 border-border focus:border-accent-primary"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Products */}
            {step === 2 && (
              <div className="animate-fade-up">
                <div className="text-center mb-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-pink-500/20 mb-5">
                    <Package className="w-8 h-8 text-violet-400" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white font-display heading-tight mb-3">
                    Add your products
                  </h2>
                  <p className="text-text-secondary max-w-md mx-auto">
                    Upload at least 3 products to help creators understand your
                    brand
                  </p>
                </div>

                {/* Upload Zone */}
                <div className="relative group mb-8">
                  <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent-primary/30 to-accent-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative border-2 border-dashed border-border rounded-2xl p-10 text-center hover:border-accent-primary/50 transition-all duration-300 cursor-pointer bg-bg-secondary/30">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Upload className="w-8 h-8 text-accent-primary" />
                    </div>
                    <p className="text-text-primary font-medium mb-1">
                      Drag and drop your product images
                    </p>
                    <p className="text-sm text-text-muted">
                      or{" "}
                      <span className="text-accent-primary cursor-pointer hover:underline">
                        browse files
                      </span>
                    </p>
                    <p className="text-xs text-text-muted mt-3">
                      PNG, JPG up to 10MB each
                    </p>
                  </div>
                </div>

                {/* Sample Products */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-4 h-4 text-accent-primary" />
                    <span className="text-sm font-medium text-text-secondary">
                      Sample products loaded for demo
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {sampleProducts.map((product, index) => (
                      <div
                        key={index}
                        className="group flex items-center gap-4 p-4 rounded-xl bg-bg-secondary/50 border border-border hover:border-accent-primary/30 hover:bg-bg-secondary transition-all duration-300 animate-fade-up"
                        style={{ animationDelay: `${index * 80}ms` }}
                      >
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 transition-transform duration-300 group-hover:scale-110"
                          style={{
                            backgroundColor: `${categoryColors[product.category]}20`,
                          }}
                        >
                          {product.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-text-muted">
                            ₹{product.price.toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success/15 text-success text-xs font-medium">
                          <Check className="w-3.5 h-3.5" />
                          Added
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Brand Profile */}
            {step === 3 && !showProfile && (
              <div className="animate-fade-up">
                <div className="text-center mb-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 mb-5">
                    <Palette className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white font-display heading-tight mb-3">
                    Define your brand personality
                  </h2>
                  <p className="text-text-secondary max-w-md mx-auto">
                    Help our AI understand your brand to find perfect creator
                    matches
                  </p>
                </div>

                <div className="space-y-8">
                  {/* Brand Tone */}
                  <div className="space-y-4">
                    <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                      <Heart className="w-4 h-4" />
                      Brand Tone
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      {brandTones.map((tone, idx) => (
                        <button
                          key={tone.label}
                          onClick={() => setBrandTone(tone.label)}
                          className={`
                            relative p-4 rounded-xl text-center transition-all duration-300 group
                            ${
                              brandTone === tone.label
                                ? "bg-gradient-to-br from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/30"
                                : "bg-bg-secondary/80 text-text-tertiary hover:text-text-secondary hover:bg-bg-tertiary border border-border"
                            }
                          `}
                          style={{ animationDelay: `${idx * 50}ms` }}
                        >
                          <tone.icon
                            className={`w-6 h-6 mx-auto mb-2 transition-transform duration-300 group-hover:scale-110 ${brandTone === tone.label ? "text-white" : "text-text-muted"}`}
                          />
                          <span className="text-xs font-medium">
                            {tone.label}
                          </span>
                          {brandTone === tone.label && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white flex items-center justify-center">
                              <Check className="w-3 h-3 text-accent-primary" />
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Target Audience */}
                  <div className="space-y-4">
                    <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                      <Users className="w-4 h-4" />
                      Target Audience
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {audiences.map((aud, idx) => (
                        <button
                          key={aud}
                          onClick={() => setTargetAudience(aud)}
                          className={`
                            relative px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300
                            ${
                              targetAudience === aud
                                ? "bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-lg shadow-violet-500/30"
                                : "bg-bg-secondary/80 text-text-tertiary hover:text-text-secondary hover:bg-bg-tertiary border border-border"
                            }
                          `}
                          style={{ animationDelay: `${idx * 50}ms` }}
                        >
                          {aud}
                          {targetAudience === aud && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white flex items-center justify-center">
                              <Check className="w-3 h-3 text-violet-500" />
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Analyzing State */}
                {isAnalyzing && (
                  <div className="mt-10 p-6 rounded-2xl bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 border border-accent-primary/20 animate-fade-up">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="relative">
                        <Loader2 className="w-8 h-8 text-accent-primary animate-spin" />
                        <div className="absolute inset-0 rounded-full border-2 border-accent-primary/30 animate-ping" />
                      </div>
                      <div>
                        <p className="font-medium text-white">
                          Analyzing your business...
                        </p>
                        <p className="text-sm text-text-secondary">
                          Our AI is creating your brand profile
                        </p>
                      </div>
                    </div>
                    <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary transition-all duration-300 ease-out"
                        style={{ width: `${analyzeProgress}%` }}
                      />
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-text-muted">
                      <span>Processing...</span>
                      <span>{analyzeProgress}%</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Brand Intelligence Profile Result */}
            {step === 3 && showProfile && (
              <div className="animate-scale-in">
                <div className="text-center mb-10">
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary blur-xl opacity-50 animate-pulse-soft" />
                    <div className="relative w-20 h-20 rounded-full gradient-primary-glow flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white font-display heading-tight mb-3">
                    Brand Intelligence Profile
                  </h2>
                  <p className="text-text-secondary">
                    AI has analyzed your business and created personalized
                    insights
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Summary Card */}
                  <div className="relative p-6 rounded-2xl bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 border border-accent-primary/20">
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent-primary/20 text-accent-primary">
                        AI Generated
                      </span>
                    </div>
                    <p className="text-text-primary leading-relaxed pr-20">
                      <span className="font-semibold gradient-text">
                        {businessName || "Your Brand"}
                      </span>{" "}
                      is a {brandTone.toLowerCase()}{" "}
                      {category?.toLowerCase() || "business"} brand based in{" "}
                      {location || "Mumbai"}, targeting{" "}
                      {targetAudience.toLowerCase()}. Your product range
                      suggests a focus on quality and authenticity that
                      resonates well with your audience.
                    </p>
                  </div>

                  {/* Insights Grid */}
                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      {
                        icon: Target,
                        title: "Content Themes",
                        description:
                          "Lifestyle, Product demos, Behind-the-scenes",
                        color: "indigo",
                        gradient: "from-indigo-500/20 to-violet-500/20",
                      },
                      {
                        icon: Users,
                        title: "Creator Types",
                        description:
                          "Micro-influencers, Niche experts, Local voices",
                        color: "violet",
                        gradient: "from-violet-500/20 to-pink-500/20",
                      },
                      {
                        icon: TrendingUp,
                        title: "Price Sweet Spot",
                        description: "₹300 - ₹900 optimal for your audience",
                        color: "emerald",
                        gradient: "from-emerald-500/20 to-cyan-500/20",
                      },
                    ].map((insight, idx) => (
                      <div
                        key={idx}
                        className={`group p-5 rounded-2xl bg-gradient-to-br ${insight.gradient} border border-${insight.color}-500/20 hover:border-${insight.color}-500/40 transition-all duration-300 hover:scale-[1.02] animate-fade-up`}
                        style={{ animationDelay: `${idx * 100}ms` }}
                      >
                        <div
                          className={`w-12 h-12 rounded-xl bg-${insight.color}-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                        >
                          <insight.icon
                            className={`w-6 h-6 text-${insight.color}-400`}
                          />
                        </div>
                        <p className="text-sm font-semibold text-white mb-1">
                          {insight.title}
                        </p>
                        <p className="text-xs text-text-secondary leading-relaxed">
                          {insight.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={handleFinish}
                    className="relative w-full py-4 rounded-2xl font-semibold text-white overflow-hidden group transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] mt-4"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-primary bg-[length:200%_100%] animate-gradient" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity">
                      <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    </div>
                    <span className="relative flex items-center justify-center gap-3">
                      Enter Your Dashboard
                      <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Navigation */}
            {!(step === 3 && showProfile) && (
              <div className="flex items-center justify-between mt-10 pt-8 border-t border-border">
                <button
                  onClick={() => setStep(step - 1)}
                  disabled={step === 1}
                  className={`
                    flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-text-secondary
                    hover:text-text-primary hover:bg-bg-secondary transition-all duration-300
                    ${step === 1 ? "opacity-0 pointer-events-none" : ""}
                  `}
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={!canProceed() || isAnalyzing}
                  className={`
                    relative flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-white
                    overflow-hidden group transition-all duration-300
                    ${
                      canProceed() && !isAnalyzing
                        ? "hover:scale-[1.02] active:scale-[0.98]"
                        : "opacity-50 cursor-not-allowed"
                    }
                  `}
                >
                  <div className="absolute inset-0 gradient-primary" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400" />
                  <span className="relative flex items-center gap-2">
                    {isAnalyzing ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        {step === totalSteps ? "Generate Profile" : "Continue"}
                        <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
