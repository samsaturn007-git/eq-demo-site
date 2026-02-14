"use client";

import { useState, useEffect } from "react";
import {
  products,
  categoryColors,
  categoryIcons,
  type Category,
  type Product,
} from "@/data/products";
import { ProductCardSkeleton } from "@/components/Skeleton";
import { Modal } from "@/components/Modal";
import { useApp } from "@/context/AppContext";
import { renderProductIcon } from "@/lib/domain-icons";
import {
  Plus,
  Search,
  ChevronDown,
  TrendingUp,
  Users,
  Package,
  Sparkles,
  Filter,
  Grid3X3,
  List,
  ArrowUpRight,
  Eye,
  Star,
  MoreHorizontal,
  X,
  SlidersHorizontal,
} from "@/lib/icons";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";

const categories: (Category | "All")[] = [
  "All",
  "Fashion",
  "Food & Bev",
  "Beauty",
  "Home & Living",
  "Wellness",
  "Accessories",
  "Street Food",
  "Crafts",
];

const performanceColors = {
  High: {
    bg: "bg-emerald-500/15",
    text: "text-emerald-400",
    border: "border-emerald-500/30",
  },
  Mid: {
    bg: "bg-amber-500/15",
    text: "text-amber-400",
    border: "border-amber-500/30",
  },
  Low: {
    bg: "bg-red-500/15",
    text: "text-red-400",
    border: "border-red-500/30",
  },
};

const generateSalesData = () => {
  return Array.from({ length: 14 }, (_, i) => ({
    day: `${i + 1}`,
    sales: Math.floor(Math.random() * 800) + 200,
  }));
};

export function Products() {
  const { addToast } = useApp();
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">(
    "All",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"sales" | "date" | "price">("sales");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mounted, setMounted] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = products
    .filter(
      (p) => selectedCategory === "All" || p.category === selectedCategory,
    )
    .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "sales") return b.salesMonth - a.salesMonth;
      if (sortBy === "price") return b.price - a.price;
      return 0;
    });

  const totalRevenue = products.reduce((acc, p) => acc + p.salesMonth, 0);
  const totalCreators = products.reduce((acc, p) => acc + p.creators, 0);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white font-display heading-tight mb-2">
            My Products
          </h1>
          <p className="text-text-secondary flex items-center gap-2">
            <Package className="w-4 h-4" />
            {products.length} products in your catalog
          </p>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 rounded-xl bg-bg-secondary border border-border">
            <p className="text-xs text-text-muted mb-1">This Month</p>
            <p className="text-lg font-bold text-white">
              ₹{totalRevenue.toLocaleString()}
            </p>
          </div>
          <div className="px-4 py-2 rounded-xl bg-bg-secondary border border-border">
            <p className="text-xs text-text-muted mb-1">Active Creators</p>
            <p className="text-lg font-bold text-white">{totalCreators}</p>
          </div>
          <button
            onClick={() => addToast("Product upload coming soon!", "info")}
            className="btn btn-primary group"
          >
            <Plus className="w-5 h-5" />
            Add Product
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Filters Section */}
      <div
        className={`space-y-4 mb-8 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        role="search"
        aria-label="Filter products"
      >
        {/* Active filters indicator */}
        {(selectedCategory !== "All" || searchQuery) && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-text-muted flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Active filters:
            </span>
            {selectedCategory !== "All" && (
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-white"
                style={{ backgroundColor: categoryColors[selectedCategory as Category] }}
              >
                {renderProductIcon(categoryIcons[selectedCategory as Category], "w-4 h-4")}
                {selectedCategory}
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="ml-1 p-0.5 rounded hover:bg-white/20 transition-colors"
                  aria-label={`Remove ${selectedCategory} filter`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {searchQuery && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-accent-primary/20 text-accent-primary border border-accent-primary/30">
                Search: &quot;{searchQuery}&quot;
                <button
                  onClick={() => setSearchQuery("")}
                  className="ml-1 p-0.5 rounded hover:bg-accent-primary/20 transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="text-sm text-text-muted hover:text-text-primary transition-colors underline underline-offset-2"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((cat, idx) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={isSelected}
                className={`
                  relative px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary
                  ${
                    isSelected
                      ? "text-white shadow-lg"
                      : "bg-bg-secondary text-text-tertiary hover:text-text-secondary hover:bg-bg-tertiary border border-border"
                  }
                `}
                style={{
                  backgroundColor:
                    isSelected && cat !== "All"
                      ? categoryColors[cat as Category]
                      : isSelected
                        ? "#6366f1"
                        : undefined,
                  boxShadow: isSelected
                    ? `0 4px 20px ${cat !== "All" ? categoryColors[cat as Category] : "#6366f1"}40`
                    : undefined,
                }}
              >
                <span className="flex items-center gap-2">
                  {cat !== "All" && (
                    <span aria-hidden="true">
                      {renderProductIcon(categoryIcons[cat as Category], "w-4 h-4")}
                    </span>
                  )}
                  {cat}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search and Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md group">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-primary/20 to-accent-secondary/20 opacity-0 group-focus-within:opacity-100 blur-lg transition-opacity" />
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent-primary transition-colors" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input pl-11 pr-10 py-3 rounded-xl bg-bg-secondary border-border focus:border-accent-primary w-full"
                aria-label="Search products"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Sort & View Controls */}
          <div className="flex gap-3">
            <div className="relative">
              <label htmlFor="sort-select" className="sr-only">Sort products</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "sales" | "date" | "price")
                }
                className="input pr-10 py-3 rounded-xl bg-bg-secondary border-border appearance-none cursor-pointer min-w-[160px]"
              >
                <option value="sales">Sort by Sales</option>
                <option value="price">Sort by Price</option>
                <option value="date">Sort by Date</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" aria-hidden="true" />
            </div>

            {/* View Toggle */}
            <div className="flex rounded-xl border border-border bg-bg-secondary p-1" role="group" aria-label="View mode">
              <button
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                aria-label="Grid view"
                className={`p-2.5 rounded-lg transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${viewMode === "grid" ? "bg-accent-primary text-white" : "text-text-muted hover:text-text-primary"}`}
              >
                <Grid3X3 className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                aria-pressed={viewMode === "list"}
                aria-label="List view"
                className={`p-2.5 rounded-lg transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${viewMode === "list" ? "bg-accent-primary text-white" : "text-text-muted hover:text-text-primary"}`}
              >
                <List className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between text-sm text-text-muted">
          <p>
            Showing <span className="font-medium text-text-primary">{filteredProducts.length}</span> of{" "}
            <span className="font-medium text-text-primary">{products.length}</span> products
          </p>
          {filteredProducts.length > 0 && (
            <p className="hidden sm:block">
              Sorted by <span className="text-text-secondary">{sortBy === "sales" ? "highest sales" : sortBy === "price" ? "highest price" : "date"}</span>
            </p>
          )}
        </div>
      </div>

      {/* Products Grid */}
      <div
        className={`
        ${
          viewMode === "grid"
            ? "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            : "flex flex-col gap-3"
        }
        transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
      `}
      >
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))
          : viewMode === "grid"
            ? // Grid View
              filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                  className="group relative glass-card rounded-2xl p-6 cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-xl animate-fade-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Hover Glow */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${categoryColors[product.category] ? "" : "from-accent-primary/10 to-accent-secondary/10"} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    style={{
                      background:
                        hoveredProduct === product.id
                          ? `linear-gradient(135deg, ${categoryColors[product.category]}10, ${categoryColors[product.category]}05)`
                          : undefined,
                    }}
                  />

                  {/* Performance Badge */}
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${performanceColors[product.performance].bg} ${performanceColors[product.performance].text} border ${performanceColors[product.performance].border}`}
                    >
                      {product.performance}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="relative flex justify-center mb-5">
                    <div
                      className="relative w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
                      style={{
                        backgroundColor: `${categoryColors[product.category]}20`,
                      }}
                    >
                      {renderProductIcon(product.icon, "w-10 h-10 text-text-primary")}
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                        style={{
                          backgroundColor: `${categoryColors[product.category]}40`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Name & Price */}
                  <div className="relative text-center mb-4">
                    <h3 className="font-semibold text-white mb-2 group-hover:text-accent-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-2xl font-bold gradient-text">
                      ₹{product.price.toLocaleString()}
                    </p>
                  </div>

                  {/* Category Tag */}
                  <div className="relative flex justify-center mb-4">
                    <span
                      className="px-3 py-1.5 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${categoryColors[product.category]}20`,
                        color: categoryColors[product.category],
                      }}
                    >
                      {product.category}
                    </span>
                  </div>

                  {/* Status */}
                  <div className="relative flex justify-center mb-4">
                    <span
                      className={`badge ${product.status === "Active" ? "badge-success" : product.status === "Low Stock" ? "badge-warning" : "badge-error"}`}
                    >
                      {product.status}
                    </span>
                  </div>

                  {/* Stats Row */}
                  <div className="relative flex items-center justify-center gap-4 text-sm text-text-tertiary mb-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>{product.creators}</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-text-muted" />
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-success" />
                      <span>₹{product.salesMonth.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Quick Actions on Hover */}
                  <div
                    className={`absolute bottom-6 left-6 right-6 flex gap-2 transition-all duration-300 ${hoveredProduct === product.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProduct(product);
                      }}
                      className="flex-1 py-2.5 rounded-xl bg-accent-primary/20 text-accent-primary text-sm font-medium hover:bg-accent-primary hover:text-white transition-all duration-300"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))
            : // List View
              filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className="group flex items-center gap-6 glass-card rounded-xl p-5 cursor-pointer transition-all duration-300 hover:bg-bg-elevated animate-fade-up"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  {/* Icon */}
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${categoryColors[product.category]}20`,
                    }}
                  >
                    {renderProductIcon(product.icon, "w-8 h-8 text-text-primary")}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-white group-hover:text-accent-primary transition-colors">
                        {product.name}
                      </h3>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: `${categoryColors[product.category]}20`,
                          color: categoryColors[product.category],
                        }}
                      >
                        {product.category}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary line-clamp-1">
                      {product.description}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-8 text-sm">
                    <div className="text-center">
                      <p className="text-lg font-bold text-white">
                        ₹{product.price.toLocaleString()}
                      </p>
                      <p className="text-xs text-text-muted">Price</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-success">
                        ₹{product.salesMonth.toLocaleString()}
                      </p>
                      <p className="text-xs text-text-muted">This month</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-accent-primary">
                        {product.creators}
                      </p>
                      <p className="text-xs text-text-muted">Creators</p>
                    </div>
                  </div>

                  {/* Status & Action */}
                  <div className="flex items-center gap-4">
                    <span
                      className={`badge ${product.status === "Active" ? "badge-success" : product.status === "Low Stock" ? "badge-warning" : "badge-error"}`}
                    >
                      {product.status}
                    </span>
                    <button className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
      </div>

      {/* Empty State */}
      {!isLoading && filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <div className="w-20 h-20 rounded-2xl bg-bg-secondary flex items-center justify-center mx-auto mb-6">
            <Package className="w-10 h-10 text-text-muted" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            No products found
          </h3>
          <p className="text-text-secondary mb-6">
            Try adjusting your filters or search query
          </p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="btn btn-secondary"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Product Detail Modal */}
      <Modal
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        title={selectedProduct?.name}
        size="lg"
      >
        {selectedProduct && (
          <div className="p-6">
            {/* Header */}
            <div className="flex items-start gap-6 mb-8">
              <div
                className="w-24 h-24 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                style={{
                  backgroundColor: `${categoryColors[selectedProduct.category]}20`,
                }}
              >
                {renderProductIcon(selectedProduct.icon, "w-12 h-12 text-text-primary")}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${categoryColors[selectedProduct.category]}20`,
                      color: categoryColors[selectedProduct.category],
                    }}
                  >
                    {selectedProduct.category}
                  </span>
                  <span
                    className={`badge ${selectedProduct.status === "Active" ? "badge-success" : "badge-warning"}`}
                  >
                    {selectedProduct.status}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${performanceColors[selectedProduct.performance].bg} ${performanceColors[selectedProduct.performance].text}`}
                  >
                    {selectedProduct.performance} Performance
                  </span>
                </div>
                <p className="text-3xl font-bold gradient-text mb-3">
                  ₹{selectedProduct.price.toLocaleString()}
                </p>
                <p className="text-text-secondary leading-relaxed">
                  {selectedProduct.description}
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                {
                  icon: Package,
                  label: "In Stock",
                  value: selectedProduct.inventory,
                  color: "indigo",
                },
                {
                  icon: Users,
                  label: "Active Creators",
                  value: selectedProduct.creators,
                  color: "violet",
                },
                {
                  icon: TrendingUp,
                  label: "This Month",
                  value: `₹${selectedProduct.salesMonth.toLocaleString()}`,
                  color: "emerald",
                },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-xl bg-gradient-to-br from-${stat.color}-500/10 to-${stat.color}-500/5 border border-${stat.color}-500/20 text-center`}
                >
                  <stat.icon
                    className={`w-6 h-6 text-${stat.color}-400 mx-auto mb-3`}
                  />
                  <p className="text-2xl font-bold text-white mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs text-text-muted">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Sales Chart */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-text-secondary mb-4">
                Sales Trend (14 Days)
              </h3>
              <div className="h-52 p-4 rounded-xl bg-bg-secondary border border-border">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={generateSalesData()}>
                    <defs>
                      <linearGradient
                        id="salesGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#6366f1"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#6366f1"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(148,163,184,0.1)"
                    />
                    <XAxis
                      dataKey="day"
                      stroke="#64748b"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#64748b"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "1px solid rgba(148,163,184,0.2)",
                        borderRadius: "12px",
                        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                      }}
                      labelStyle={{ color: "#f8fafc" }}
                    />
                    <Area
                      type="monotone"
                      dataKey="sales"
                      stroke="#6366f1"
                      strokeWidth={2}
                      fill="url(#salesGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Suggestion */}
            <div className="relative overflow-hidden rounded-xl p-5 bg-gradient-to-br from-accent-primary/10 via-accent-secondary/10 to-accent-primary/5 border border-accent-primary/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/20 rounded-full blur-3xl" />
              <div className="relative flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-primary/20 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-accent-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-accent-primary uppercase tracking-wider mb-2">
                    AI Recommendation
                  </p>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    AI suggests pairing this with{" "}
                    {selectedProduct.category === "Fashion"
                      ? "Lifestyle & Beauty"
                      : "Home Decor"}{" "}
                    creators for{" "}
                    <span className="text-success font-semibold">
                      30% higher conversion
                    </span>{" "}
                    based on audience overlap analysis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
