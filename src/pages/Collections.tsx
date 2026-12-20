import { useEffect, useState } from "react";
import { BsXLg } from "react-icons/bs";
import ProductCard from "@/components/Products";
import { useStore } from "@/context/StoreContext";

export default function Collections() {
  const [searchQuery, setSearchQuery] = useState("");
  const { products, refetchProducts } = useStore();

  useEffect(() => {
    void refetchProducts();
  }, [refetchProducts]);

  const normalizedQuery = searchQuery.toLowerCase();
  const filteredProducts = products.filter((product) =>
    (product.name ?? "").toLowerCase().includes(normalizedQuery)
  );

  return (
    <div style={{ minHeight: "calc(100vh - 390px)" }}>
      <div id="searchContainer">
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="searchInput"
          placeholder="Search Product"
          type="text"
        />
        <button
          type="button"
          onClick={() => setSearchQuery("")}
          aria-label="Clear search"
        >
          <BsXLg className="clear_search_icon" />
        </button>
      </div>

      <div className="product_container">
        {filteredProducts.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </div>
  );
}
