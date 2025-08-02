import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";  // ✅ Added useNavigate
import Marquee from "react-fast-marquee";
import { useDispatch } from "react-redux";
import { addCart } from "../Redux/Action";
import  Enavbar from "../ecomponents/Enavbar";
import  Footer  from "../../components/footer"
import { Moisturizer, Serum, Night_Creams, Cleanser, Toner } from "../ecomponents/productData";
import "./Product.css";

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();  // ✅ Added for navigation
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const topImage = "https://typsybeauty.com/cdn/shop/articles/types_of_skin_care_products.jpg?v=1723619039";

  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  useEffect(() => {
    setLoading(true);
    const allProducts = [...Moisturizer, ...Serum, ...Night_Creams, ...Cleanser, ...Toner];
    const selectedProduct = allProducts.find((p) => p.id === parseInt(id));
    setProduct(selectedProduct || null);
    setSimilarProducts(allProducts);
    setLoading(false);
  }, [id]);

  const ShowProduct = () => {
    if (!product) {
      return <p>Product not found.</p>;
    }

    return (
      <div>
        <div className="top-image-container">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="top-product-image"
          />
        </div>

        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <p>Price: ${product.price}</p>
        <button onClick={() => addProduct(product)}>Add to Cart</button>
      </div>
    );
  };

  const ShowSimilarProduct = () => {
    return (
      <div>
        <div className="product-grid">
          {similarProducts.map((item, index) => (  // ✅ Unique key using index
            <div key={`${item.id}-${index}`} className="product-card">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="similar-product-image"
                onClick={() => navigate(`/product/${item.id}`, { state: { product: item } })}  // ✅ Pass product data
                style={{ cursor: "pointer" }}
              />
              <h5>{item.title}</h5>
              <p>${item.price}</p>
              <Link to={`/product/${item.id}`} state={{ product: item }} className="btn">View Details</Link>
              <button onClick={() => addProduct(item)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <Enavbar />
      <div className="product_container">
        <div className="top-image-container">
          <img src={topImage} alt="Top Product" className="top-product-image" />
        </div>

        {loading ? <p>Loading...</p> : <ShowProduct />}
        <h2>You may also like</h2>
        <ShowSimilarProduct />
      </div>
      <Footer />
    </>
  );
};

export default Product;
