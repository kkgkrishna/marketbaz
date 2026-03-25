import { useState } from "react";
import { CATEGORIES, PRODUCTS } from "../data";
import HeroSlider from "../components/HeroSlider";
import ProductCard from "../components/ProductCard";

export default function HomePage({ setPage, setSelectedProduct, setSearchQuery, searchQuery }) {
  const featured = PRODUCTS.filter((p) => p.featured);
  const recent   = PRODUCTS.slice().sort(() => 0.5 - Math.random()).slice(0, 4);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) setPage("listing");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Hero ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Slider */}
            <div className="lg:col-span-2">
              <HeroSlider setPage={setPage} />
            </div>

            {/* Side Panels */}
            <div className="flex flex-row lg:flex-col gap-3">
              {[
                { emoji: "🔥", title: "Today's Hot Deals", sub: "Prices slashed today", bg: "from-orange-500 to-red-500" },
                { emoji: "🛡️", title: "Verified Sellers", sub: "KYC checked brokers", bg: "from-emerald-500 to-teal-600" },
                { emoji: "📦", title: "Free Listings", sub: "Post ads at zero cost", bg: "from-blue-500 to-indigo-600" },
              ].map((card) => (
                <button
                  key={card.title}
                  onClick={() => setPage("listing")}
                  className={`flex-1 lg:flex-none bg-gradient-to-r ${card.bg} text-white rounded-xl p-4 text-left hover:scale-[1.02] transition-transform flex items-center gap-3`}
                >
                  <span className="text-3xl">{card.emoji}</span>
                  <div>
                    <p className="font-bold text-sm leading-tight">{card.title}</p>
                    <p className="text-white/80 text-xs mt-0.5">{card.sub}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile search */}
          <form onSubmit={handleSearch} className="mt-5 flex md:hidden">
            <input
              type="text"
              placeholder="Search products, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 border-2 border-r-0 border-gray-200 rounded-l-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-400 bg-gray-50"
            />
            <button type="submit" className="bg-orange-500 text-white px-5 py-3 rounded-r-xl font-bold text-sm">
              🔍
            </button>
          </form>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-gray-100">
            {[
              { value: "10L+", label: "Active Users" },
              { value: "50K+", label: "Live Listings" },
              { value: "200+", label: "Cities Covered" },
              { value: "4.9★", label: "App Rating" },
            ].map((s) => (
              <div key={s.label} className="text-center px-4 py-1">
                <p className="font-display text-2xl font-black text-orange-500">{s.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl md:text-3xl font-black text-gray-900">
              Browse Categories
            </h2>
            <button
              onClick={() => setPage("categories")}
              className="text-orange-500 font-semibold text-sm hover:underline"
            >
              View All →
            </button>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { setSearchQuery(cat.name); setPage("listing"); }}
                className="group flex flex-col items-center gap-2 p-3 rounded-2xl bg-white border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div className={`w-12 h-12 ${cat.light} rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <span className="text-xs font-semibold text-gray-700 text-center leading-tight">{cat.name}</span>
                <span className={`text-[10px] font-bold ${cat.text}`}>{cat.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-4 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-black text-gray-900">
                ⭐ Featured Listings
              </h2>
              <p className="text-gray-500 text-sm mt-1">Hand-picked top deals from verified sellers</p>
            </div>
            <button
              onClick={() => setPage("listing")}
              className="text-orange-500 font-semibold text-sm hover:underline"
            >
              See All →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {featured.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onClick={() => { setSelectedProduct(p); setPage("detail"); }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Offers Banner ── */}
      <section className="py-6 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: "🚚", title: "Meet Locally", desc: "Safe meetup spots in 200+ cities" },
              { icon: "🔒", title: "Secure Deals", desc: "Escrow payment protection available" },
              { icon: "📞", title: "24/7 Support", desc: "Help centre always open for you" },
            ].map((f) => (
              <div key={f.title} className="flex items-center gap-4 p-4 rounded-xl bg-orange-50 border border-orange-100">
                <span className="text-3xl">{f.icon}</span>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{f.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Recently Added ── */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl md:text-3xl font-black text-gray-900">
              🕐 Recently Added
            </h2>
            <button
              onClick={() => setPage("listing")}
              className="text-orange-500 font-semibold text-sm hover:underline"
            >
              Browse All →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {recent.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onClick={() => { setSelectedProduct(p); setPage("detail"); }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-10 bg-gradient-to-br from-orange-500 to-red-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-3">
            Have something to sell?
          </h2>
          <p className="text-orange-100 mb-6 text-base">
            Post your ad for free and reach millions of buyers across India.
          </p>
          <button
            onClick={() => alert("Post Ad – Coming Soon!")}
            className="bg-white text-orange-500 font-black px-8 py-3 rounded-2xl text-base hover:bg-orange-50 transition-colors shadow-xl"
          >
            Post Free Ad Now 🚀
          </button>
        </div>
      </section>
    </div>
  );
}
