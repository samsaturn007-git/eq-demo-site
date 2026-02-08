"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import {
  User,
  Link2,
  Brain,
  Bell,
  CreditCard,
  Shield,
  Check,
  Phone,
  Instagram,
  Wallet,
  ChevronRight,
  Save,
  Sparkles,
  Lock,
  Globe,
  Zap,
  ArrowUpRight,
} from "lucide-react";

type SettingsSection =
  | "profile"
  | "integrations"
  | "ai"
  | "notifications"
  | "payments"
  | "security";

const sections: {
  id: SettingsSection;
  label: string;
  icon: React.ElementType;
  description: string;
}[] = [
  {
    id: "profile",
    label: "Profile",
    icon: User,
    description: "Manage your business info",
  },
  {
    id: "integrations",
    label: "Integrations",
    icon: Link2,
    description: "Connect your platforms",
  },
  {
    id: "ai",
    label: "AI Preferences",
    icon: Brain,
    description: "Customize AI behavior",
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
    description: "Control alerts",
  },
  {
    id: "payments",
    label: "Payments",
    icon: CreditCard,
    description: "Billing & payouts",
  },
  {
    id: "security",
    label: "Security",
    icon: Shield,
    description: "Account protection",
  },
];

export function Settings() {
  const { user, addToast } = useApp();
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("profile");
  const [mounted, setMounted] = useState(false);

  // Form states
  const [businessName, setBusinessName] = useState(
    user?.businessName || "Mumbai Ethnic Wear",
  );
  const [ownerName, setOwnerName] = useState(user?.name || "Demo User");
  const [category, setCategory] = useState("Fashion");
  const [location, setLocation] = useState("Andheri, Mumbai");
  const [whatsapp, setWhatsapp] = useState("+91 98765 43210");
  const [instagramHandle, setInstagram] = useState("@mumbai_ethnic");

  // AI Preferences
  const [autoRespond, setAutoRespond] = useState(true);
  const [contentApproval, setContentApproval] = useState(true);
  const [confidenceThreshold, setConfidenceThreshold] = useState(70);
  const [language, setLanguage] = useState("hinglish");
  const [notificationFrequency, setNotificationFrequency] =
    useState("realtime");

  // Security
  const [twoFactor, setTwoFactor] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSave = () => {
    addToast("Settings saved successfully!", "success");
  };

  const Toggle = ({
    enabled,
    onChange,
    label,
  }: {
    enabled: boolean;
    onChange: () => void;
    label?: string;
  }) => (
    <button
      onClick={onChange}
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      className={`relative w-14 h-7 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary ${enabled ? "bg-gradient-to-r from-accent-primary to-accent-secondary" : "bg-bg-tertiary"}`}
    >
      <div
        className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-lg transition-all duration-300 ${enabled ? "left-8" : "left-1"}`}
      />
      <span className="sr-only">{enabled ? "Enabled" : "Disabled"}</span>
    </button>
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      <div
        className={`mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-white font-display heading-tight mb-2">
          Settings
        </h1>
        <p className="text-text-secondary">
          Manage your account and preferences
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Settings Navigation */}
        <div
          className={`lg:w-72 flex-shrink-0 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <nav className="glass-card rounded-2xl p-3 space-y-1" aria-label="Settings sections">
            {sections.map((section, idx) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                    w-full flex items-center gap-4 px-4 py-4 rounded-xl text-left transition-all duration-300 cursor-pointer
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-inset
                    ${
                      isActive
                        ? "bg-gradient-to-r from-accent-primary/15 to-accent-secondary/10 text-white"
                        : "text-text-tertiary hover:bg-bg-secondary hover:text-text-primary"
                    }
                  `}
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${isActive ? "bg-gradient-to-br from-accent-primary to-accent-secondary shadow-lg" : "bg-bg-tertiary"}`}
                  >
                    <Icon
                      className={`w-5 h-5 ${isActive ? "text-white" : ""}`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{section.label}</p>
                    <p className="text-xs text-text-muted truncate">
                      {section.description}
                    </p>
                  </div>
                  {isActive && (
                    <ChevronRight className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick tip */}
          <div className="mt-4 p-4 rounded-xl bg-bg-secondary/50 border border-border">
            <p className="text-xs text-text-muted leading-relaxed">
              <span className="font-medium text-text-secondary">Tip:</span> Changes are saved automatically when you click the Save button in each section.
            </p>
          </div>
        </div>

        {/* Settings Content */}
        <div
          className={`flex-1 transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            {/* Profile Section */}
            {activeSection === "profile" && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-xl font-semibold text-white font-display">
                      Profile Settings
                    </h2>
                    <p className="text-sm text-text-muted mt-1">
                      Manage your business information
                    </p>
                  </div>
                  <button onClick={handleSave} className="btn btn-primary cursor-pointer">
                    <Save className="w-4 h-4" aria-hidden="true" />
                    Save Changes
                  </button>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-6">
                  <fieldset>
                    <legend className="text-sm font-semibold text-text-primary mb-4">Business Information</legend>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="business-name" className="text-sm font-medium text-text-secondary">
                          Business Name <span className="text-accent-primary">*</span>
                        </label>
                        <input
                          id="business-name"
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          required
                          className="input py-3.5 rounded-xl bg-bg-secondary border-border focus:border-accent-primary w-full"
                          placeholder="Enter your business name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="owner-name" className="text-sm font-medium text-text-secondary">
                          Owner Name <span className="text-accent-primary">*</span>
                        </label>
                        <input
                          id="owner-name"
                          type="text"
                          value={ownerName}
                          onChange={(e) => setOwnerName(e.target.value)}
                          required
                          className="input py-3.5 rounded-xl bg-bg-secondary border-border focus:border-accent-primary w-full"
                          placeholder="Enter your name"
                        />
                      </div>
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="text-sm font-semibold text-text-primary mb-4">Business Details</legend>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="category" className="text-sm font-medium text-text-secondary">
                          Category
                        </label>
                        <select
                          id="category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="input py-3.5 rounded-xl bg-bg-secondary border-border focus:border-accent-primary w-full cursor-pointer"
                        >
                          <option value="Fashion">Fashion</option>
                          <option value="Food & Bev">Food & Beverages</option>
                          <option value="Beauty">Beauty</option>
                          <option value="Home & Living">Home & Living</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="location" className="text-sm font-medium text-text-secondary">
                          Location
                        </label>
                        <input
                          id="location"
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="input py-3.5 rounded-xl bg-bg-secondary border-border focus:border-accent-primary w-full"
                          placeholder="City, State"
                        />
                      </div>
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="text-sm font-semibold text-text-primary mb-4">Contact Information</legend>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="whatsapp" className="text-sm font-medium text-text-secondary">
                          WhatsApp Number
                        </label>
                        <input
                          id="whatsapp"
                          type="tel"
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          className="input py-3.5 rounded-xl bg-bg-secondary border-border focus:border-accent-primary w-full"
                          placeholder="+91 98765 43210"
                        />
                        <p className="text-xs text-text-muted">Used for customer communication</p>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="instagram" className="text-sm font-medium text-text-secondary">
                          Instagram Handle
                        </label>
                        <input
                          id="instagram"
                          type="text"
                          value={instagramHandle}
                          onChange={(e) => setInstagram(e.target.value)}
                          className="input py-3.5 rounded-xl bg-bg-secondary border-border focus:border-accent-primary w-full"
                          placeholder="@yourbusiness"
                        />
                        <p className="text-xs text-text-muted">For social media integration</p>
                      </div>
                    </div>
                  </fieldset>
                </form>
              </div>
            )}

            {/* Integrations Section */}
            {activeSection === "integrations" && (
              <div className="space-y-6 animate-fade-in">
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-white font-display">
                    Integrations
                  </h2>
                  <p className="text-sm text-text-muted mt-1">
                    Connect your business platforms
                  </p>
                </div>

                {[
                  {
                    name: "WhatsApp Business",
                    desc: "Receive and respond to customer inquiries",
                    icon: Phone,
                    color: "green",
                    connected: true,
                  },
                  {
                    name: "Instagram",
                    desc: "Sync messages and track content performance",
                    icon: Instagram,
                    color: "pink",
                    connected: true,
                  },
                  {
                    name: "Razorpay",
                    desc: "Process payments and manage payouts",
                    icon: Wallet,
                    color: "blue",
                    connected: true,
                  },
                ].map((integration, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-5 rounded-xl bg-bg-secondary/80 border border-border hover:border-border-light transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-14 h-14 rounded-xl bg-${integration.color}-500/15 flex items-center justify-center`}
                      >
                        <integration.icon
                          className={`w-7 h-7 text-${integration.color}-400`}
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">
                          {integration.name}
                        </h3>
                        <p className="text-sm text-text-secondary">
                          {integration.desc}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 text-success text-xs font-medium border border-success/20">
                        <Check className="w-3.5 h-3.5" />
                        Connected
                      </span>
                      <button className="text-sm text-text-muted hover:text-error transition-colors">
                        Disconnect
                      </button>
                    </div>
                  </div>
                ))}

                <button className="btn btn-secondary mt-4">
                  <Link2 className="w-4 h-4" />
                  Add New Integration
                </button>
              </div>
            )}

            {/* AI Preferences Section */}
            {activeSection === "ai" && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-xl font-semibold text-text-primary font-display">
                      AI Preferences
                    </h2>
                    <p className="text-sm text-text-muted mt-1 flex items-center gap-1">
                      Customize how
                      <Image
                        src="/images/eq_long_logo.jpeg"
                        alt="Equator"
                        width={55}
                        height={16}
                        className="object-contain mx-1"
                      />
                      AI works for you
                    </p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-medium text-emerald-400">
                      AI Powered
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-5 rounded-xl bg-bg-secondary/80 border border-border hover:border-border-light transition-colors">
                  <div>
                    <h3 className="font-semibold text-white">
                      Auto-respond to inquiries
                    </h3>
                    <p className="text-sm text-text-secondary">
                      AI will automatically reply to customer messages
                    </p>
                  </div>
                  <Toggle
                    enabled={autoRespond}
                    onChange={() => setAutoRespond(!autoRespond)}
                    label="Toggle auto-respond to inquiries"
                  />
                </div>

                <div className="flex items-center justify-between p-5 rounded-xl bg-bg-secondary/80 border border-border hover:border-border-light transition-colors">
                  <div>
                    <h3 className="font-semibold text-white">
                      Content approval required
                    </h3>
                    <p className="text-sm text-text-secondary">
                      Review creator content before posting
                    </p>
                  </div>
                  <Toggle
                    enabled={contentApproval}
                    onChange={() => setContentApproval(!contentApproval)}
                    label="Toggle content approval requirement"
                  />
                </div>

                <div className="p-5 rounded-xl bg-bg-secondary/80 border border-border">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="font-semibold text-white">
                        AI Confidence Threshold
                      </h3>
                      <p className="text-sm text-text-secondary">
                        Below this, escalate to human
                      </p>
                    </div>
                    <span className="text-xl font-bold gradient-text">
                      {confidenceThreshold}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="95"
                    value={confidenceThreshold}
                    onChange={(e) =>
                      setConfidenceThreshold(parseInt(e.target.value))
                    }
                    className="w-full h-2 bg-bg-tertiary rounded-lg appearance-none cursor-pointer accent-accent-primary"
                    style={{
                      background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${((confidenceThreshold - 50) / 45) * 100}%, rgba(148,163,184,0.1) ${((confidenceThreshold - 50) / 45) * 100}%, rgba(148,163,184,0.1) 100%)`,
                    }}
                  />
                </div>

                <div className="p-5 rounded-xl bg-bg-secondary/80 border border-border">
                  <h3 className="font-semibold text-white mb-4">
                    Language Preference
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "hinglish", label: "Hindi-English (Hinglish)" },
                      { id: "english", label: "English Only" },
                      { id: "hindi", label: "Hindi Only" },
                    ].map((lang) => (
                      <button
                        key={lang.id}
                        onClick={() => setLanguage(lang.id)}
                        className={`px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                          language === lang.id
                            ? "bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/30"
                            : "bg-bg-tertiary text-text-secondary hover:text-text-primary border border-border"
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={handleSave} className="btn btn-primary">
                  <Save className="w-4 h-4" />
                  Save Preferences
                </button>
              </div>
            )}

            {/* Notifications Section */}
            {activeSection === "notifications" && (
              <div className="space-y-6 animate-fade-in">
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-white font-display">
                    Notification Settings
                  </h2>
                  <p className="text-sm text-text-muted mt-1">
                    Control how and when you receive alerts
                  </p>
                </div>

                {[
                  {
                    label: "New customer inquiries",
                    desc: "Get notified when customers message you",
                    enabled: true,
                  },
                  {
                    label: "Creator matches",
                    desc: "New AI-matched creators for your products",
                    enabled: true,
                  },
                  {
                    label: "Campaign updates",
                    desc: "Progress updates on active campaigns",
                    enabled: true,
                  },
                  {
                    label: "Sales notifications",
                    desc: "Real-time alerts for new sales",
                    enabled: false,
                  },
                  {
                    label: "Weekly reports",
                    desc: "Summary of your weekly performance",
                    enabled: true,
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-5 rounded-xl bg-bg-secondary/80 border border-border"
                  >
                    <div>
                      <h3 className="font-semibold text-white">{item.label}</h3>
                      <p className="text-sm text-text-secondary">{item.desc}</p>
                    </div>
                    <Toggle enabled={item.enabled} onChange={() => {}} />
                  </div>
                ))}

                <button onClick={handleSave} className="btn btn-primary">
                  <Save className="w-4 h-4" />
                  Save Settings
                </button>
              </div>
            )}

            {/* Payments Section */}
            {activeSection === "payments" && (
              <div className="space-y-6 animate-fade-in">
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-white font-display">
                    Payment Settings
                  </h2>
                  <p className="text-sm text-text-muted mt-1">
                    Manage billing and payouts
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-gradient-to-br from-accent-primary/10 to-accent-secondary/5 border border-accent-primary/20">
                    <p className="text-sm text-text-muted mb-2">
                      Connected Gateway
                    </p>
                    <p className="text-lg font-semibold text-white">Razorpay</p>
                  </div>
                  <div className="p-5 rounded-xl bg-bg-secondary/80 border border-border">
                    <p className="text-sm text-text-muted mb-2">
                      Payout Schedule
                    </p>
                    <p className="text-lg font-semibold text-white">
                      Weekly (Every Monday)
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-bg-secondary/80 border border-border">
                  <p className="text-sm text-text-muted mb-2">Bank Account</p>
                  <p className="text-lg font-semibold text-white">
                    HDFC Bank ****4521
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-4">
                    Recent Transactions
                  </h3>
                  <div className="space-y-2">
                    {[
                      {
                        date: "Jan 27, 2025",
                        amount: "₹4,200",
                        type: "Creator Payout",
                        status: "Completed",
                      },
                      {
                        date: "Jan 25, 2025",
                        amount: "₹8,400",
                        type: "Sales Revenue",
                        status: "Completed",
                      },
                      {
                        date: "Jan 20, 2025",
                        amount: "₹3,100",
                        type: "Creator Payout",
                        status: "Completed",
                      },
                    ].map((tx, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 rounded-xl bg-bg-tertiary/50 border border-border"
                      >
                        <div>
                          <p className="text-sm font-medium text-white">
                            {tx.type}
                          </p>
                          <p className="text-xs text-text-muted">{tx.date}</p>
                        </div>
                        <div className="text-right">
                          <p
                            className={`font-semibold ${tx.type.includes("Revenue") ? "text-success" : "text-text-primary"}`}
                          >
                            {tx.type.includes("Revenue") ? "+" : "-"}
                            {tx.amount}
                          </p>
                          <p className="text-xs text-text-muted">{tx.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Security Section */}
            {activeSection === "security" && (
              <div className="space-y-6 animate-fade-in">
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-white font-display">
                    Security Settings
                  </h2>
                  <p className="text-sm text-text-muted mt-1">
                    Protect your account
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-bg-secondary/80 border border-border">
                  <h3 className="font-semibold text-white mb-5">
                    Change Password
                  </h3>
                  <div className="space-y-4">
                    <input
                      type="password"
                      placeholder="Current Password"
                      className="input py-3.5 rounded-xl bg-bg-tertiary border-border focus:border-accent-primary"
                    />
                    <input
                      type="password"
                      placeholder="New Password"
                      className="input py-3.5 rounded-xl bg-bg-tertiary border-border focus:border-accent-primary"
                    />
                    <input
                      type="password"
                      placeholder="Confirm New Password"
                      className="input py-3.5 rounded-xl bg-bg-tertiary border-border focus:border-accent-primary"
                    />
                    <button onClick={handleSave} className="btn btn-primary">
                      Update Password
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-5 rounded-xl bg-bg-secondary/80 border border-border">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent-primary/15 flex items-center justify-center">
                      <Lock className="w-6 h-6 text-accent-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">
                        Two-Factor Authentication
                      </h3>
                      <p className="text-sm text-text-secondary">
                        Add an extra layer of security
                      </p>
                    </div>
                  </div>
                  <Toggle
                    enabled={twoFactor}
                    onChange={() => setTwoFactor(!twoFactor)}
                  />
                </div>

                <div className="p-5 rounded-xl bg-bg-secondary/80 border border-border">
                  <h3 className="font-semibold text-white mb-4">
                    Active Sessions
                  </h3>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-bg-tertiary/50 border border-border">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-text-muted" />
                      <div>
                        <p className="text-sm font-medium text-white">
                          Chrome on MacOS
                        </p>
                        <p className="text-xs text-text-muted">Mumbai, India</p>
                      </div>
                    </div>
                    <span className="px-3 py-1.5 rounded-full bg-success/10 text-success text-xs font-medium border border-success/20">
                      Current
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
