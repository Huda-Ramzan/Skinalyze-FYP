import React from "react";
import  Enavbar  from "../ecomponents/Enavbar";
import  Footer  from "../../components/footer";
import { useSelector, useDispatch } from "react-redux";
import { addCart, delCart } from "../Redux/Action";
import { Link } from "react-router-dom";

const Cart = () => {
  const state = useSelector((state) => state.handleCart);
  const dispatch = useDispatch();

  const EmptyCart = () => {
    return (
      <div className="empty-cart">
        <h4>Your Cart is Empty</h4>
        <Link to="/" className="checkout-btn">
          <i className="fa fa-arrow-left"></i> Continue Shopping
        </Link>
      </div>
    );
  };

  const addItem = (product) => {
    dispatch(addCart(product));
  };
  const removeItem = (product) => {
    dispatch(delCart(product));
  };

  const ShowCart = () => {
    let subtotal = 0;
    let shipping = 30.0;
    let totalItems = 0;

    state.forEach((item) => {
      subtotal += item.price * item.qty;
      totalItems += item.qty;
    });

    return (
      <section className="cart-container">
        <div className="cart-row">
          {/* Cart Items */}
          <div className="cart-items">
            <h5>Item List</h5>
            {state.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div className="cart-details">
                  <p><strong>{item.title}</strong></p>
                  <p>Price: ${item.price}</p>
                </div>
                <div className="quantity-controls">
                  <button className="quantity-btn" onClick={() => removeItem(item)}>-</button>
                  <p className="quantity-display">{item.qty}</p>
                  <button className="quantity-btn" onClick={() => addItem(item)}>+</button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h5>Order Summary</h5>
            <ul>
              <li>Products ({totalItems}) <span>${Math.round(subtotal)}</span></li>
              <li>Shipping <span>${shipping}</span></li>
              <li>Total Amount <span><strong>${Math.round(subtotal + shipping)}</strong></span></li>
            </ul>
            <Link to="/checkout" className="checkout-btn">Go to Checkout</Link>
          </div>
        </div>
      </section>
    );
  };

  return (
    <>
      <style>
        {`
          /* General container styling */
          .cart-container {
          
    width: 90%; /* Adjust width to be responsive */
    max-width: 1400px; /* Limits width for larger screens */
    margin: 0 auto; /* Centers the container */
    padding: 80px 3rem; /* Balanced padding */
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh; /* Ensures it takes full height */
    justify-content: center; /* Centers content vertically */
  
          }

          /* Cart row styling */
          .cart-row {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 20px;
            margin-top: 20px;
          }

          /* Cart item card */
          .cart-item {
            display: flex;
            align-items: center;
            background: #fff;
            padding: 15px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            width: 100%;
            max-width: 600px;
          }

          /* Item image */
          .cart-item img {
            width: 80px;
            height: 80px;
            object-fit: cover;
            border-radius: 8px;
            margin-right: 15px;
          }

          /* Item details */
          .cart-details {
            flex: 1;
            text-align: left;
          }

          /* Quantity buttons */
          .quantity-controls {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .quantity-btn {
            background: #333;
            color: white;
            border: none;
            padding: 5px 12px;
            cursor: pointer;
            font-size: 18px;
            border-radius: 5px;
            transition: 0.3s;
          }

          .quantity-btn:hover {
            background: #555;
          }

          .quantity-display {
            margin: 0 15px;
            font-size: 18px;
          }

          /* Order summary */
          .order-summary {
            background: #f8f8f8;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            max-width: 350px;
            width: 100%;
            text-align: left;
          }

          .order-summary h5 {
            font-size: 1.5rem;
            margin-bottom: 15px;
          }

          .order-summary ul {
            list-style: none;
            padding: 0;
          }

          .order-summary li {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #ddd;
          }

          .order-summary li:last-child {
            border-bottom: none;
            font-weight: bold;
          }

          /* Checkout button */
          .checkout-btn {
            display: block;
            width: 100%;
            background: #333;
            color: white;
            text-decoration: none;
            text-align: center;
            padding: 12px;
            border-radius: 5px;
            margin-top: 15px;
            font-size: 18px;
            transition: 0.3s;
          }

          .checkout-btn:hover {
            background: #555;
          }

          /* Empty cart styling */
          .empty-cart {
            padding: 50px;
            font-size: 1.5rem;
            font-weight: bold;
          }

          /* Responsive adjustments */
          @media (max-width: 768px) {
            .cart-item {
              flex-direction: column;
              align-items: center;
              text-align: center;
            }

            .cart-item img {
              margin-bottom: 10px;
            }

            .cart-details {
              text-align: center;
            }

            .quantity-controls {
              justify-content: center;
            }

            .order-summary {
              margin-top: 20px;
            }
          }
        `}
      </style>

      <Enavbar />
      <div className="cart-container">
        <h1>Cart</h1>
        <hr />
        {state.length > 0 ? <ShowCart /> : <EmptyCart />}
      </div>
      <Footer />
    </>
  );
};

export default Cart;
