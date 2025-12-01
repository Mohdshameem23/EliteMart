import React, { useState, useContext, useEffect } from 'react';
import search_icon from '../assets/search_icon.png';
import cross_icon from '../assets/cross_icon.png';
import { ShopContext } from '../context/ShopContext';
import { useLocation } from 'react-router-dom';
import './SearchBar.css';

const SearchBar = () => {
  const [search, setSearch] = useState("");
  console.log(search)
  const { showSearchBar, setShowSearchBar, products, performSearch, clearSearch } = useContext(ShopContext);
  
  const location = useLocation();

  // Filtered products ko store karne ke liye
  // const [filteredProducts, setFilteredProducts] = useState([]);

  const getFilteredProducts = () => {
    if (!search.trim()) {
      setFilteredProducts(products);
      return;
    }

    const filterData = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredProducts(filterData);
  };
  if (!showSearchBar || location.pathname !== "/collection") return null;

  return (
    <div className="search-bar-wrap">
      <div className="search-bar-container">
        <div className='search-bar'>
          <input
            type="text"
            placeholder='Search'
            value={search}
            onChange={(e)=>{setSearch(e.target.value);
            performSearch(e.target.value);
            }}
          />
          <img
            className="search-icon"
            src={search_icon}
            alt="Search"
            onClick={getFilteredProducts}
          />
          <img
            className="clear-icon"
            src={cross_icon}
            alt="Clear"
            onClick={() => { setSearch(''); clearSearch(); setShowSearchBar(false); }}
          />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
