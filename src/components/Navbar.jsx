import { useState } from "react";

export default function Navbar({ page, setPage, searchQuery, setSearchQuery }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { label: "Home", key: "home" },
    { label: "Products", key: "listing" },
    { label: "Categories", key: "categories" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setPage("listing");
      setMenuOpen(false);
      setSearchOpen(false);
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Main Row */}
          <div className="flex items-center h-16 gap-4">
            {/* Logo */}
            <button
              onClick={() => setPage("home")}
              className="flex items-center gap-2 flex-shrink-0"
            >
              <span className="text-3xl">🛍️</span>
              <span className="font-display text-xl font-black text-gray-900 tracking-tight">
                Market<span className="text-orange-500">Baz</span>
              </span>
            </button>

            {/* Desktop Search */}
            {/* <form
              onSubmit={handleSearch}
              className="flex-1 max-w-xl hidden md:flex"
            >
              <input
                type="text"
                placeholder="Search products, categories, locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 border-2 border-r-0 border-gray-200 rounded-l-xl px-4 py-2 text-sm focus:outline-none focus:border-orange-400 bg-gray-50 transition-colors"
              />
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-r-xl font-semibold text-sm transition-colors flex items-center gap-1.5"
              >
                <span>🔍</span> Search
              </button>
            </form> */}

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1 ml-auto">
              {navLinks.map((l) => (
                <button
                  key={l.key}
                  onClick={() => setPage(l.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    page === l.key
                      ? "bg-orange-50 text-orange-600"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => alert("Post Ad – Coming Soon!")}
                className="ml-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-colors shadow-sm"
              >
                + Post Ad
              </button>
            </div>

            {/* Mobile Icons */}
            <div className="flex items-center gap-2 ml-auto md:hidden">
              <button
                onClick={() => { setSearchOpen(!searchOpen); setMenuOpen(false); }}
                className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-lg text-base"
              >
                🔍
              </button>
              <button
                onClick={() => { setMenuOpen(!menuOpen); setSearchOpen(false); }}
                className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-lg text-base font-bold text-gray-700"
              >
                {menuOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          {searchOpen && (
            <div className="md:hidden px-0 pb-3">
              <form onSubmit={handleSearch} className="flex">
                <input
                  autoFocus
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 border-2 border-r-0 border-gray-200 rounded-l-xl px-4 py-2 text-sm focus:outline-none focus:border-orange-400 bg-gray-50"
                />
                <button
                  type="submit"
                  className="bg-orange-500 text-white px-4 py-2 rounded-r-xl font-semibold text-sm"
                >
                  Go
                </button>
              </form>
            </div>
          )}

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden border-t border-gray-100 py-3 flex flex-col gap-1">
              {navLinks.map((l) => (
                <button
                  key={l.key}
                  onClick={() => { setPage(l.key); setMenuOpen(false); }}
                  className={`text-left px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                    page === l.key
                      ? "bg-orange-50 text-orange-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => alert("Post Ad – Coming Soon!")}
                className="mt-1 bg-orange-500 text-white px-4 py-3 rounded-xl font-bold text-sm text-center"
              >
                + Post Free Ad
              </button>
            </div>
          )}
        </div>
      </nav>
      {/* Spacer */}
      <div className="h-16" />
    </>
  );
}
