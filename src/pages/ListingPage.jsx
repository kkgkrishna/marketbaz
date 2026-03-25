import { useState, useMemo } from "react";
import { PRODUCTS, CATEGORIES } from "../data";
import ProductCard from "../components/ProductCard";

const LOCATIONS = ["All Locations", "Delhi", "Mumbai", "Bangalore", "Pune", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad"];
const CONDITIONS = ["All", "Like New", "Good", "Fair"];
const SORTS = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Most Viewed", value: "views" },
];

export default function ListingPage({ setPage, setSelectedProduct, searchQuery, setSearchQuery }) {
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("All Locations");
  const [condition, setCondition] = useState("All");
  const [sort, setSort] = useState("newest");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (location !== "All Locations") list = list.filter((p) => p.location === location);
    if (condition !== "All") list = list.filter((p) => p.condition === condition);
    if (priceMin) list = list.filter((p) => p.price >= Number(priceMin));
    if (priceMax) list = list.filter((p) => p.price <= Number(priceMax));
    if (sort === "price_asc")  list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sort === "views")      list.sort((a, b) => b.views - a.views);
    return list;
  }, [searchQuery, category, location, condition, priceMin, priceMax, sort]);

  const clearFilters = () => {
    setCategory("all");
    setLocation("All Locations");
    setCondition("All");
    setPriceMin("");
    setPriceMax("");
    setSearchQuery("");
    setSort("newest");
  };

  const FilterPanel = () => (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-bold text-gray-900 text-sm mb-3 uppercase tracking-wide">Category</h3>
        <div className="space-y-1">
          <button
            onClick={() => setCategory("all")}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              category === "all" ? "bg-orange-50 text-orange-600" : "hover:bg-gray-50 text-gray-700"
            }`}
          >
            All Categories ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                category === c.id ? "bg-orange-50 text-orange-600" : "hover:bg-gray-50 text-gray-700"
              }`}
            >
              <span>{c.icon} {c.name}</span>
              <span className="text-xs text-gray-400">{PRODUCTS.filter(p => p.category === c.id).length}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-bold text-gray-900 text-sm mb-3 uppercase tracking-wide">Price Range (₹)</h3>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
          />
          <input
            type="number"
            placeholder="Max"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
          />
        </div>
      </div>

      {/* Location */}
      <div>
        <h3 className="font-bold text-gray-900 text-sm mb-3 uppercase tracking-wide">Location</h3>
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400 bg-white"
        >
          {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>

      {/* Condition */}
      <div>
        <h3 className="font-bold text-gray-900 text-sm mb-3 uppercase tracking-wide">Condition</h3>
        <div className="flex flex-wrap gap-2">
          {CONDITIONS.map((c) => (
            <button
              key={c}
              onClick={() => setCondition(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                condition === c
                  ? "bg-orange-500 text-white border-orange-500"
                  : "border-gray-200 text-gray-600 hover:border-orange-300"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={clearFilters}
        className="w-full border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-black text-gray-900">
              {searchQuery ? `Results for "${searchQuery}"` : "All Products"}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {filtered.length} listing{filtered.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {/* Sort + Mobile Filter Toggle */}
          <div className="flex gap-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-400 bg-white font-medium"
            >
              {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 text-sm font-semibold bg-white hover:bg-gray-50"
            >
              🔧 Filters
            </button>
          </div>
        </div>

        {/* Mobile Filter Panel */}
        {showFilters && (
          <div className="lg:hidden mb-5">
            <FilterPanel />
          </div>
        )}

        <div className="flex gap-6">
          {/* Sidebar – Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <FilterPanel />
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <span className="text-5xl">🔍</span>
                <p className="font-bold text-gray-900 mt-4 text-lg">No listings found</p>
                <p className="text-gray-500 text-sm mt-1">Try adjusting your filters or search term</p>
                <button onClick={clearFilters} className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold text-sm">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onClick={() => { setSelectedProduct(p); setPage("detail"); }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
