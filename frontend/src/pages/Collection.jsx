import React, { useContext, useEffect, useState } from "react";
import "./Collection.css";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const Collection = () => {
  const { products, currency, searchResults, searchQuery } = useContext(ShopContext);
  console.log(products)
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState([]); // ✅ new state
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [sortOption, setSortOption] = useState("relevant");

  useEffect(() => {
    // If there's an active search query, show the searchResults directly
    if (searchQuery && String(searchQuery).trim() !== '') {
      setFilteredProducts(searchResults || []);
      return;
    }

    let filtered = products || [];

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) =>
        selectedCategories.includes(p.category.toLowerCase())
      );
    }

    if (selectedSubcategories.length > 0) {
      filtered = filtered.filter((p) =>
        selectedSubcategories.includes(p.subCategory?.toLowerCase())
      );
    }

   
    if (selectedPrice === "below500") {
      filtered = filtered.filter((p) => p.price < 500);
    } else if (selectedPrice === "500to1000") {
      filtered = filtered.filter((p) => p.price >= 500 && p.price <= 1000);
    } else if (selectedPrice === "above1000") {
      filtered = filtered.filter((p) => p.price > 1000);
    }

   
    if (sortOption === "lowtohigh") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortOption === "hightolow") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(filtered);
  }, [selectedCategories, selectedSubcategories, selectedPrice, sortOption, products,searchResults]);


  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };


  const handleSubcategoryChange = (subcategory) => {
    setSelectedSubcategories((prev) =>
      prev.includes(subcategory)
        ? prev.filter((s) => s !== subcategory)
        : [...prev, subcategory]
    );
  };


  return (
    <div className="collection-page">
     
      <div className="collection-header">
        <h3>ALL COLLECTIONS</h3>

        <div className="sort-box">
          <label>Sort by:</label>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="relevant">Relevant</option>
            <option value="lowtohigh">Price: Low to High</option>
            <option value="hightolow">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Active filters / search summary */}
      <div className="active-filters">
        {searchQuery && String(searchQuery).trim() !== '' && (
          <div className="filter-pill">Search: "{searchQuery}"</div>
        )}
        {selectedCategories.map((c) => (
          <div key={`cat-${c}`} className="filter-pill">{c}</div>
        ))}
        {selectedSubcategories.map((s) => (
          <div key={`sub-${s}`} className="filter-pill">{s}</div>
        ))}
        {selectedPrice !== 'all' && (
          <div className="filter-pill">Price: {selectedPrice}</div>
        )}
        {(searchQuery || selectedCategories.length || selectedSubcategories.length || selectedPrice !== 'all') && (
          <button className="clear-filters-inline" onClick={() => { setSelectedCategories([]); setSelectedSubcategories([]); setSelectedPrice('all'); }}>Clear</button>
        )}
      </div>

    
      <div className="collection-body">
       
        <aside className="sidebar">
          <h3>FILTERS</h3>
          <div className="filter-card">
            <h4>CATEGORIES</h4>

            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes("men")}
                onChange={() => handleCategoryChange("men")}
              />
              Men
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes("women")}
                onChange={() => handleCategoryChange("women")}
              />
              Women
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes("kids")}
                onChange={() => handleCategoryChange("kids")}
              />
              Kids
            </label>
          </div>


          <div className="filter-card">
            <h4>SUBCATEGORIES</h4>

            <label>
              <input
                type="checkbox"
                checked={selectedSubcategories.includes("topwear")}
                onChange={() => handleSubcategoryChange("topwear")}
              />
              Topwear
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedSubcategories.includes("bottomwear")}
                onChange={() => handleSubcategoryChange("bottomwear")}
              />
              Bottomwear
            </label>

            <label>
              <input
                type="checkbox"
                checked={selectedSubcategories.includes("winterwear")}
                onChange={() => handleSubcategoryChange("winterwear")}
              />
              Winterwear
            </label>
          </div>

        
          <div className="filter-card">
            <h4>PRICE</h4>

            <label>
              <input
                type="radio"
                name="price"
                value="all"
                checked={selectedPrice === "all"}
                onChange={(e) => setSelectedPrice(e.target.value)}
              />
              All
            </label>

            <label>
              <input
                type="radio"
                name="price"
                value="below500"
                checked={selectedPrice === "below500"}
                onChange={(e) => setSelectedPrice(e.target.value)}
              />
              Below ₹500
            </label>

            <label>
              <input
                type="radio"
                name="price"
                value="500to1000"
                checked={selectedPrice === "500to1000"}
                onChange={(e) => setSelectedPrice(e.target.value)}
              />
              ₹500 – ₹1000
            </label>

            <label>
              <input
                type="radio"
                name="price"
                value="above1000"
                checked={selectedPrice === "above1000"}
                onChange={(e) => setSelectedPrice(e.target.value)}
              />
              Above ₹1000
            </label>
          </div>

          <button
            className="clear-btn"
            onClick={() => {
              setSelectedCategories([]);
              setSelectedSubcategories([]);
              setSelectedPrice("all");
              setSortOption("relevant");
            }}
          >
            Clear Filters
          </button>
        </aside>

        <main className="products-area">
          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
              <Link key={product._id} to={`/product/${product._id}`} style={{textDecoration:'none',color:'black'}}>
                <div className="product-card">
                  <img src={Array.isArray(product.image) ? product.image[0] : product.image} alt={product.name} />
                  <h4>{product.name}</h4>
                  <p>
                    {currency}
                    {product.price}
                  </p>
                </div>
              </Link>
              ))
            ) : (
              <p style={{ textAlign: "center", width: "100%" }}>
                No products found for selected filters.
              </p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Collection;
