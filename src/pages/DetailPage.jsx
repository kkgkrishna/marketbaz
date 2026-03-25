import { useState } from "react";
import { PRODUCTS } from "../data";
import ProductCard from "../components/ProductCard";

export default function DetailPage({ product, setPage, setSelectedProduct }) {
  const [activeImg, setActiveImg] = useState(0);
  const [showContact, setShowContact] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!product) return null;

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-5">
          <button onClick={() => setPage("home")} className="hover:text-orange-500 font-medium">Home</button>
          <span>/</span>
          <button onClick={() => setPage("listing")} className="hover:text-orange-500 font-medium">Products</button>
          <span>/</span>
          <span className="text-gray-800 font-semibold line-clamp-1">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Images + Description */}
          <div className="lg:col-span-2 space-y-5">
            {/* Image Gallery */}
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={product.images[activeImg]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-2 p-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                        i === activeImg ? "border-orange-500" : "border-gray-200 hover:border-orange-300"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {product.category}
                </span>
                <span className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full">
                  {product.condition}
                </span>
                {product.featured && (
                  <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full">
                    ⭐ Featured
                  </span>
                )}
              </div>

              <h1 className="font-display text-2xl md:text-3xl font-black text-gray-900 mb-3">
                {product.title}
              </h1>

              <div className="flex items-center gap-3 text-sm text-gray-500 mb-5">
                <span className="flex items-center gap-1">📍 {product.location}</span>
                <span>•</span>
                <span>🕐 {product.date}</span>
                <span>•</span>
                <span>👁 {product.views} views</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6 p-4 bg-orange-50 rounded-xl">
                <span className="font-display text-3xl md:text-4xl font-black text-orange-500">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                {product.category === "property" && (
                  <span className="text-gray-500 text-sm">/month</span>
                )}
                {product.originalPrice && (
                  <>
                    <span className="text-gray-400 line-through text-base">
                      ₹{product.originalPrice.toLocaleString("en-IN")}
                    </span>
                    <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full">
                      -{discount}% OFF
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>
              </div>
            </div>
          </div>

          {/* Right: Broker + Actions */}
          <div className="space-y-4">
            {/* Broker Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Seller Information</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-black text-lg shadow-md">
                  {product.broker.avatar}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{product.broker.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-amber-400 text-sm">{"★".repeat(Math.floor(product.broker.rating))}</span>
                    <span className="text-sm font-semibold text-gray-700">{product.broker.rating}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{product.broker.member}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600 mb-5">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-400">Total Sales</span>
                  <span className="font-semibold text-gray-800">{product.broker.sales} deals</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-400">Response</span>
                  <span className="font-semibold text-green-600">✓ Usually within 1hr</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-400">Verified</span>
                  <span className="font-semibold text-green-600">✓ KYC Done</span>
                </div>
              </div>

              {/* Contact */}
              {!showContact ? (
                <button
                  onClick={() => setShowContact(true)}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors text-sm shadow-md"
                >
                  📞 Show Contact Number
                </button>
              ) : (
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center">
                  <p className="text-xs text-gray-500 mb-1">Contact Number</p>
                  <p className="font-black text-orange-500 text-xl">{product.broker.phone}</p>
                </div>
              )}

              <button
                onClick={() => alert("Chat feature coming soon!")}
                className="w-full mt-2 border-2 border-gray-200 hover:border-orange-300 text-gray-700 font-bold py-3 rounded-xl transition-colors text-sm"
              >
                💬 Chat with Seller
              </button>

              <button
                onClick={() => setSaved(!saved)}
                className={`w-full mt-2 py-3 rounded-xl text-sm font-bold transition-colors border-2 ${
                  saved
                    ? "bg-red-50 border-red-200 text-red-500"
                    : "border-gray-200 hover:border-red-300 text-gray-600"
                }`}
              >
                {saved ? "❤️ Saved" : "🤍 Save Listing"}
              </button>
            </div>

            {/* Safety Tips */}
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
              <h4 className="font-bold text-amber-800 text-sm mb-2">🛡️ Safety Tips</h4>
              <ul className="text-xs text-amber-700 space-y-1 list-disc list-inside">
                <li>Meet in a safe, public location</li>
                <li>Don't pay before inspecting the item</li>
                <li>Verify seller ID before large payments</li>
                <li>Use our escrow service for extra safety</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-black text-gray-900 mb-5">
              More in {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onClick={() => { setSelectedProduct(p); window.scrollTo(0, 0); }}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
