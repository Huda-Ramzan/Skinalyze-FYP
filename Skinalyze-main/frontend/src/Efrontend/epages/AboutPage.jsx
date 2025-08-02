import React from 'react';
import  Enavbar  from "../ecomponents/Enavbar";
import  Footer  from "../../components/footer";
import { Moisturizer, Serum, Night_Creams, Cleanser } from "../ecomponents/productData";

const AboutPage = () => {
  // Ensure the products exist before accessing them
  const categorySamples = [
    Moisturizer?.length > 1 ? Moisturizer[1] : null,
    Serum?.length > 1 ? Serum[1] : null,
    Night_Creams?.length > 1 ? Night_Creams[1] : null,
    Cleanser?.length > 1 ? Cleanser[1] : null
  ].filter(Boolean); // Removes any null values

  console.log("Category Samples:", categorySamples); // Debugging

  return (
    <>
      <style>
        {`
          .about_container {
            padding-top: 2rem;
            width: 79%;
            max-width: 1400px;
            margin: 0 auto;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            min-height: 100vh;
            justify-content: center;
          }
          h1 {
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 15px;
          }
          p {
            font-size: 1.2rem;
            color: #444;
            margin-bottom: 30px;
            max-width: 800px;
          }
          .row {
            display: flex;
            justify-content: center;
            gap: 5rem; /* Added gap between columns */
            flex-wrap: wrap;
            width: 100%;
            margin-top: 20px;
          }
          .col {
            flex: 1;
            min-width: 150px;
            max-width: 250px;
          }
          .card {
            border: 1px solid #ddd;
            border-radius: 10px;
            overflow: hidden;
            text-align: center;
            background: #fff;
            transition: transform 0.3s;
          }
          .card:hover {
            transform: scale(1.05);
          }
          .card img {
            width: 100%;
            height: 180px;
            object-fit: cover;
          }
          .card-body {
            padding: 10px;
          }
          @media (max-width: 768px) {
            .row {
              flex-direction: row;
              flex-wrap: wrap;
              justify-content: center;
            }
          }
        `}
      </style>

      <Enavbar />
      <div className="about_container">
        <h1>About Us</h1>
        <p className="lead">
          Welcome to our eCommerce platform, where we bring you the best products across multiple categories.
          We aim to provide high-quality items with an exceptional shopping experience.With the increasing popularity of self care regimes, specifically skincare, more and more people are becoming interested in improving their skincare routines. However, 
        many people who are new to skincare might 
        find themselves overwhelmed by the sheer
         number of sites promoting various products
         , and underwhelmed by the lack of resources 
         catered to building a free, comprehensive
          skincare routine. Sifting through various social media ads,
           or diving through outdated internet forums takes time, effort, 
           and often yields less than satisfactory results.
            After experiencing many of these pitfalls ourselves, 
            we set out to create a simple, intuitive, 
            and free solution for those seeking personalized skincare routines
             in a timely and efficient manner: introducing Skinalyze.
        </p>

        <h2 className="text-center py-4">Our Products</h2>
        <div className="row">
          {categorySamples.map((product, index) => (
            product ? (
              <div key={index} className="col">
                <div className="card">
                  <img 
                    className="card-img-top" 
                    src={product.thumbnail || product.image || "https://via.placeholder.com/200"} 
                    alt={product.name || product.title || "Product Image"} 
                    onError={(e) => e.target.src = "https://via.placeholder.com/200"}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{product.name || product.title || "No Name Available"}</h5>
                    <p className="card-text">{product.description || "No description available."}</p>
                    <p className="card-text"><strong>Price:</strong> ${product.price || "N/A"}</p>
                  </div>
                </div>
              </div>
            ) : null
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AboutPage;
