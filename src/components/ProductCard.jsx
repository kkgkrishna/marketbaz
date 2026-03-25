import { useState } from "react";

export default function ProductCard({ product, onClick }) {
  const [saved, setSaved] = useState(false);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const conditionColor =
    product.condition === "Like New"
      ? "bg-emerald-100 text-emerald-700"
      : product.condition === "Good"
      ? "bg-blue-100 text-blue-700"
      : "bg-gray-100 text-gray-600";

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-sm hover:shadow-lg border border-gray-100 overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 group"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
          {product.featured && (
            <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
              ⭐ Featured
            </span>
          )}
          {discount && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              -{discount}%
            </span>
          )}
        </div>
        {/* Save Button */}
        <button
          onClick={(e) => { e.stopPropagation(); setSaved(!saved); }}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center text-base transition-all shadow ${
            saved ? "bg-red-500 text-white" : "bg-white/90 text-gray-500 hover:text-red-500"
          }`}
        >
          {saved ? "❤️" : "🤍"}
        </button>
        {/* Condition */}
        <span className={`absolute bottom-2.5 left-2.5 text-[10px] font-bold px-2 py-0.5 rounded-full ${conditionColor}`}>
          {product.condition}
        </span>
      </div>

      {/* Body */}
      <div className="p-3.5">
        <p className="text-xs text-gray-400 mb-1 flex items-center gap-1">
          <span>📍</span> {product.location} · {product.date}
        </p>
        <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 leading-snug mb-2">
          {product.title}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-black text-orange-500">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
          {product.category === "property" && (
            <span className="text-xs text-gray-400">/mo</span>
          )}
        </div>

        {/* Broker */}
        <div className="flex items-center justify-between pt-2.5 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-[11px] font-bold flex-shrink-0">
              {product.broker.avatar}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700 leading-none">{product.broker.name}</p>
              <p className="text-[10px] text-amber-500 mt-0.5">{"★".repeat(Math.floor(product.broker.rating))} {product.broker.rating}</p>
            </div>
          </div>
          <span className="text-xs text-gray-400">{product.views} views</span>
        </div>
      </div>
    </div>
  );
}
