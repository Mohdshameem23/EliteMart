import React, { useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import "./LatestCollection.css";
import {Link} from 'react-router-dom'
const LatestCollection = () => {
  const { products, currency } = React.useContext(ShopContext);
  const [collection,setCollection]=React.useState([]);
  useEffect(()=>{   
    setCollection(products.slice(0,10));
  },[])
  // console.log(products);
  return (
    <div className="latest-collection">
      <h2>LATEST COLLECTIONS</h2>
      <div className="products">
        {collection.map((product) => (
          <Link to={`/product/${product._id}`} style={{textDecoration:'none', color:'black'}}><div className="product" key={product.id}>
            <img src={product.image} alt={product.name} />
            <p>{product.name}</p>
            <p>{currency} {product.price}</p>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LatestCollection;
