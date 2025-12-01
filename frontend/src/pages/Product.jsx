import React from "react";
import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import './Product.css'

const Product = () => {
  const { id } = useParams();
  const { products, addToCart } = useContext(ShopContext);
  console.log(products)
  const [productDetails, setProductDetails] = useState(null);
  const [image, setImage] = useState("");
  const [selectedSize, setSelectedSize] = useState(null);

  useEffect(() => {
    const p = products.find((prod) => prod._id === id);
    if (p) {
      setProductDetails(p);
      console.log(p)
      setImage(p.image && p.image[0]);
    }
  }, [id, products]);
//   console.log(productDetails)
useEffect(() => {
  console.log("Product details updated:", productDetails);
}, [productDetails]);

  if (!productDetails) return <div />;

  return (
    <div className="product-page">
      <div className="thumbs">
        {productDetails.image.map((img, idx) => (
          <img key={idx} src={img} alt={`${productDetails.name}-${idx}`} onClick={() => setImage(img)} />
        ))}
      </div>

      <div className="main-image">
        <img src={image} alt={productDetails.name} />
      </div>

      <div className="product-info">
        <h1>{productDetails.name}</h1>
        <div className="rating">★★★★☆ <span>({productDetails._id ? 122 : 0})</span></div>
        <div className="price">${productDetails.price}</div>
        <div className="description">{productDetails.description}</div>

        <div>
          <h4>Select Size</h4>
          <div className="sizes">
            {productDetails.sizes.map((s) => (
              <button
                key={s}
                className={`size-btn ${selectedSize === s ? 'active' : ''}`}
                onClick={() => setSelectedSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          className="add-cart"
          onClick={() => addToCart(productDetails, selectedSize || productDetails.sizes[0], 1)}
        >
          ADD TO CART
        </button>

        <div className="policies">
          <p>100% Original product.</p>
          <p>Cash on delivery is available on this product.</p>
          <p>Easy return and exchange policy within 7 days.</p>
        </div>
      </div>
    </div>
  );
};

export default Product;
