import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Moisturizer, Serum, Night_Creams, Cleanser, Toner } from './productData';
import "./products.css";
import { Container } from "postcss";

const Pro = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Combine all local product categories
    const allProducts = [...Moisturizer, ...Serum, ...Night_Creams, ...Cleanser, ...Toner];
    setProducts(allProducts);
  }, []);

  return (
  
     
    <div className="row">
       <div className="hd"><h2>
            Latest Product
     
           </h2></div>
      {products.map((product) => (
        <div key={product.id} className="card">
          <img
            src={product.thumbnail || "https://via.placeholder.com/300"}
            alt={product.title}
            onClick={() => navigate(`/product/${product.id}`, { state: { product } })}  // ✅ Pass local product here
            style={{ cursor: "pointer" }}
          />
          <h5>{product.title}</h5>
          <p>{product.description.substring(0, 90)}...</p>
        </div>
      ))}
    </div>
    
  );
};

export default Pro;
