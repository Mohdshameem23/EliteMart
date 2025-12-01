import React, { useEffect, useState, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import "./BestSeller.css";
import { Link } from "react-router-dom";
const BestSeller = () => {
  const { products, currency } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    // Filter products marked as bestsellers
    const bestProducts = products.filter((product) => product.bestseller);
    setBestSeller(bestProducts);
  }, [products]);

  return (
    <div className="bestseller">
      <h2>BEST SELLERS</h2>

      <div className="bestseller-products">
        {bestSeller.map((product) => (
          <Link to={`/product/${product._id}`} style={{textDecoration:'none',color:'black'} }>
          <div className="bestseller-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <p className="bestseller-name">{product.name}</p>
            <p className="bestseller-price">
              {currency} {product.price}
            </p>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BestSeller;
