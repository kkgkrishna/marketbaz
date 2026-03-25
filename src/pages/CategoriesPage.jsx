import { CATEGORIES, PRODUCTS } from "../data";

export default function CategoriesPage({ setPage, setSearchQuery }) {
  const getCatProducts = (id) => PRODUCTS.filter((p) => p.category === id);

  const handleCategoryClick = (cat) => {
    setSearchQuery(cat.name);
    setPage("listing");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-3">
            Browse by Category
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto text-base">
            Discover thousands of listings across every category — from gadgets to real estate.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: "🗂️", value: CATEGORIES.length, label: "Categories" },
            { icon: "📋", value: `${PRODUCTS.length}+`, label: "Live Listings" },
            { icon: "👥", value: "10L+", label: "Active Buyers" },
            { icon: "📍", value: "200+", label: "Cities" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-4 text-center shadow-sm">
              <span className="text-3xl">{s.icon}</span>
              <p className="font-display text-2xl font-black text-orange-500 mt-1">{s.value}</p>
              <p className="text-xs text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((cat) => {
            const products = getCatProducts(cat.id);
            const preview = products.slice(0, 3);

            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat)}
                className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg overflow-hidden text-left transition-all hover:-translate-y-1 hover:border-orange-200"
              >
                {/* Header */}
                <div className={`${cat.light} p-6 flex items-center justify-between`}>
                  <div>
                    <span className="text-5xl group-hover:scale-110 transition-transform inline-block">{cat.icon}</span>
                    <h3 className={`font-display text-xl font-black mt-2 ${cat.text}`}>{cat.name}</h3>
                    <p className="text-gray-500 text-xs mt-0.5">{cat.count} listings</p>
                  </div>
                  <div className={`w-12 h-12 ${cat.color} rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-md`}>
                    {cat.count}
                  </div>
                </div>

                {/* Preview items */}
                <div className="p-4 space-y-2.5">
                  {preview.length > 0 ? (
                    preview.map((p) => (
                      <div key={p.id} className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-800 truncate">{p.title}</p>
                          <p className="text-xs text-orange-500 font-bold">₹{p.price.toLocaleString("en-IN")}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-400 text-center py-3">No listings yet</p>
                  )}
                </div>

                {/* CTA */}
                <div className="px-4 pb-4">
                  <div className={`w-full py-2 rounded-xl text-xs font-bold text-center ${cat.text} ${cat.light} group-hover:opacity-90`}>
                    Browse {cat.name} →
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-10 bg-gradient-to-r from-slate-900 to-gray-900 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="font-display text-2xl font-black text-white">Don't see your category?</h3>
            <p className="text-gray-400 text-sm mt-1">Post a free listing in any niche – we cover everything.</p>
          </div>
          <button
            onClick={() => alert("Post Ad – Coming Soon!")}
            className="bg-orange-500 hover:bg-orange-600 text-white font-black px-8 py-3 rounded-xl transition-colors shadow-lg flex-shrink-0"
          >
            + Post Free Ad
          </button>
        </div>
      </div>
    </div>
  );
}
