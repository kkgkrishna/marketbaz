import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ListingPage from "./pages/ListingPage";
import DetailPage from "./pages/DetailPage";
import CategoriesPage from "./pages/CategoriesPage";

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSetPage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col font-body">
      <Navbar
        page={page}
        setPage={handleSetPage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main className="flex-1">
        {page === "home" && (
          <HomePage
            setPage={handleSetPage}
            setSelectedProduct={setSelectedProduct}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}
        {page === "listing" && (
          <ListingPage
            setPage={handleSetPage}
            setSelectedProduct={setSelectedProduct}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}
        {page === "detail" && (
          <DetailPage
            product={selectedProduct}
            setPage={handleSetPage}
            setSelectedProduct={setSelectedProduct}
          />
        )}
        {page === "categories" && (
          <CategoriesPage
            setPage={handleSetPage}
            setSearchQuery={setSearchQuery}
          />
        )}
      </main>

      <Footer setPage={handleSetPage} />
    </div>
  );
}
