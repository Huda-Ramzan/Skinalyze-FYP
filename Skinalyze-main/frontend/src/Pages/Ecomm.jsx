import React from "react";
import { Link } from "react-router-dom";

const Ecomm = () => {
  return (
    <div className="ecommerce-container">
      <div className="ecommerce-box">
        <h2 className="ecommerce-title">Discover Your Perfect Product</h2>
        <h4 className="ecommerce-subtitle">Your Trusted Shopping Destination</h4>
        <p className="ecommerce-text">
          Explore a world of quality products handpicked just for you. Enjoy seamless shopping with 
          a reliable platform that delivers happiness to your doorstep. Click below to start your journey!
        </p>
        <p className="ecommerce-text">
          Whether you're looking for the latest fashion trends, top-notch electronics, or everyday essentials, 
          we have everything you need at unbeatable prices. Shop with confidence and convenience, knowing that
          we prioritize quality and customer satisfaction.
        </p>
        <p className="ecommerce-text">
          Join our community of happy customers who enjoy fast shipping, secure payments, and outstanding 
          customer service. Don't miss out on our exclusive deals and seasonal discounts—start exploring now!
        </p>
        <Link to="/ecommerce/home" className="ecommerce-button">
          Start Shopping
        </Link>
      </div>

      <style>
        {`
          .ecommerce-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
           
            padding: 20px;
          }

          .ecommerce-box {
            background-color: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.2);
            max-width: 700px;
            text-align: center;
            animation: fadeIn 1s ease-in-out;
          }

          .ecommerce-title {
            font-size: 32px;
            font-weight: bold;
            color: #1f2937;
          }

          .ecommerce-subtitle {
            font-size: 22px;
            color: #6b7280;
            margin-top: 12px;
          }

          .ecommerce-text {
            color: #374151;
            font-size: 18px;
            margin-top: 20px;
            line-height: 1.6;
          }

          .ecommerce-button {
            display: inline-block;
            margin-top: 24px;
            background-color:rgb(121, 117, 116);
            color: white;
            padding: 14px 28px;
            border-radius: 10px;
            text-decoration: none;
            font-weight: bold;
            font-size: 18px;
            transition: transform 0.2s, background 0.3s;
          }

          .ecommerce-button:hover {
            background-color: #333;
            transform: scale(1.05);
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
};

export default Ecomm;