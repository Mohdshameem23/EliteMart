import React, { useState } from "react";
import axios from "axios";
import upload_area from "../assets/upload_area.png";
import "./Add.css"; // ✅ Include custom CSS file

const Add = () => {
  const [image, setImage] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [price, setPrice] = useState("");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const url = import.meta.env.VITE_BACKEND_URL;

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("bestseller", bestseller);
    formData.append("category", category);
    formData.append("subCategory", subCategory);
    formData.append("sizes",sizes);
    formData.append("image", image);

    try {
      // const token = localStorage.getItem("adminToken");
      const { data } = await axios.post(`${url}/api/product/upload`, formData, {headers: {
        Authorization: localStorage.getItem("adminToken")}
      });
      console.log(localStorage.getItem('adminToken'))
      alert("✅ Product added successfully!");
      console.log(data);
    } catch (err) {
      console.error("❌ Upload failed:", err);
      alert("Failed to upload product.");
    }
  };
  console.log(sizes);

  return (
    <div className="admin-add-page">
      <h2 className="section-title">Add Product</h2>
      <form onSubmit={handleSubmit}>
        <div className="upload-row">
          <label htmlFor="image" className="upload-box">
            <img
              src={!image ? upload_area : URL.createObjectURL(image)}
              alt="upload"
              className="upload-preview"
            />
            <span className="upload-text">Upload</span>
            <input
              onChange={(e) => setImage(e.target.files[0])}
              type="file"
              id="image"
              hidden
            />
          </label>
        </div>

        <div className="form-grid">
          <label>Product name</label>
          <input
            type="text"
            placeholder="Type here"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Product description</label>
          <textarea
            placeholder="Write content here"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>

          <div className="row">
            <div className="col">
              <label>Product category</label>
              <select onChange={(e) => setCategory(e.target.value)}>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Kids">Kids</option>
              </select>
            </div>

            <div className="col">
              <label>Sub category</label>
              <select onChange={(e) => setSubCategory(e.target.value)}>
                <option value="Topwear">Topwear</option>
                <option value="Bottomwear">Bottomwear</option>
                <option value="Winterwear">Winterwear</option>
              </select>
            </div>

            <div className="col small">
              <label>Product price</label>
              <input
                type="number"
                placeholder="25"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>

          <label>Product Sizes</label>
          <div className="sizes-row">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                type="button"
                key={size}
                onClick={() =>
                  setSizes((prev) =>
                    prev.includes(size)
                      ? prev.filter((item) => item !== size)
                      : [...prev, size]
                  )
                }
                className={`size-btn ${sizes.includes(size) ? "active" : ""}`}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="checkbox-row">
            <input
              type="checkbox"
              id="bestseller"
              onChange={() => setBestseller(!bestseller)}
            />
            <label htmlFor="bestseller">Add to bestseller</label>
          </div>

          <div className="submit-row">
            <button type="submit" className="add-btn">
              ADD
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Add;
