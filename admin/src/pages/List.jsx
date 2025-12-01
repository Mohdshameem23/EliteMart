import React, { useState, useEffect } from "react";
import "./list.css";
import axios from "axios";

const List = () => {
  const [products, setProducts] = useState([]);
  const url = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await axios(`${url}/api/product/allProduct`, {
        headers: {
          Authorization: localStorage.getItem('adminToken')
        }
      });
      setProducts(data.data.allProduct||[]);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${url}/api/product/remove/${id}`, {
        headers: {
          Authorization: localStorage.getItem('adminToken')
        }
      });
      // Refresh the list after deletion
      loadProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };
  console.log(products)

  return (
    <div className="admin-list">
      <h2>All Products List</h2>

      <div className="product-list">
        <div className="list-header">
          <div className="col-image">Image</div>
          <div className="col-name">Name</div>
          <div className="col-category">Category</div>
          <div className="col-price">Price</div>
          <div className="col-action">Action</div>
        </div>

        {products.map((product) => (
          <div key={product._id} className="list-row">
            <div className="col-image">
              <img
                src={product.image}
                alt={product.name}
                className="product-thumb"
                onError={(e) => {
                  e.target.src = "/placeholder.png"; // Add a placeholder image
                }}
              />
            </div>
            <div className="col-name">{product.name}</div>
            <div className="col-category">{product.category}</div>
            <div className="col-price">${product.price}</div>
            <div className="col-action">
              <button
                onClick={() => handleDelete(product._id)}
                className="delete-btn"
                title="Delete product"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;
