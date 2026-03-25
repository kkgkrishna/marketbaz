export default function Footer({ setPage }) {
  const cols = [
    {
      title: "Quick Links",
      links: [
        { label: "Home", action: () => setPage("home") },
        { label: "All Products", action: () => setPage("listing") },
        { label: "Categories", action: () => setPage("categories") },
        { label: "Post Free Ad", action: () => alert("Coming Soon!") },
        { label: "My Account", action: () => alert("Coming Soon!") },
      ],
    },
    {
      title: "Top Categories",
      links: [
        { label: "💻 Electronics", action: () => setPage("categories") },
        { label: "🚗 Vehicles", action: () => setPage("categories") },
        { label: "🏠 Property", action: () => setPage("categories") },
        { label: "👗 Fashion", action: () => setPage("categories") },
        { label: "📚 Books", action: () => setPage("categories") },
      ],
    },
    {
      title: "Help & Support",
      links: [
        { label: "How it Works", action: () => {} },
        { label: "Safety Tips", action: () => {} },
        { label: "Report Abuse", action: () => {} },
        { label: "FAQs", action: () => {} },
        { label: "Contact Us", action: () => {} },
      ],
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top CTA Band */}
      <div className="bg-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-display text-xl font-black text-white">Ready to sell something?</p>
            <p className="text-orange-100 text-sm mt-0.5">Join 10 lakh+ sellers on MarketBaz – it's completely free.</p>
          </div>
          <button
            onClick={() => alert("Post Ad – Coming Soon!")}
            className="bg-white text-orange-500 font-bold px-6 py-2.5 rounded-xl hover:bg-orange-50 transition-colors text-sm flex-shrink-0"
          >
            Post Free Ad Now →
          </button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🛍️</span>
              <span className="font-display text-2xl font-black text-white">
                Market<span className="text-orange-400">Baz</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              India's fastest-growing marketplace. Buy, sell, and discover amazing deals in your city.
            </p>
            {/* Socials */}
            <div className="flex gap-2 flex-wrap">
              {[
                { icon: "📘", label: "FB" },
                { icon: "📸", label: "IG" },
                { icon: "🐦", label: "TW" },
                { icon: "▶️", label: "YT" },
              ].map((s) => (
                <button
                  key={s.label}
                  className="w-9 h-9 bg-gray-800 hover:bg-orange-500 rounded-lg flex items-center justify-center text-sm transition-colors"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={l.action}
                      className="text-gray-400 hover:text-orange-400 text-sm transition-colors text-left"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-10 pt-8 border-t border-gray-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <span>📍</span> 123 Bazaar Street, New Delhi – 110001
          </div>
          <div className="flex items-center gap-2">
            <span>📞</span> +91 98765 43210
          </div>
          <div className="flex items-center gap-2">
            <span>✉️</span> support@marketbaz.in
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>© 2025 MarketBaz. All rights reserved.</p>
          <div className="flex gap-4">
            <button className="hover:text-orange-400 transition-colors">Privacy Policy</button>
            <button className="hover:text-orange-400 transition-colors">Terms of Service</button>
            <button className="hover:text-orange-400 transition-colors">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
