import React from "react";
import  Enavbar from "../ecomponents/Enavbar";
import  Footer  from "../../components/footer";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Checkout = () => {
  const state = useSelector((state) => state.handleCart);

  const EmptyCart = () => {
    return (
      <div className="empty-cart">
        <h4>No items in the cart</h4>
        <Link to="/" className="continue-shopping">
          <i className="fa fa-arrow-left"></i> Continue Shopping
        </Link>
      </div>
    );
  };

  const ShowCheckout = () => {
    let subtotal = 0;
    let shipping = 30.0;
    let totalItems = 0;

    state.forEach((item) => {
      subtotal += item.price * item.qty;
      totalItems += item.qty;
    });

    return (
      <section className="checkout-container">
        <div className="checkout-row">
          {/* Order Summary */}
          <div className="order-summary">
            <h5>Order Summary</h5>
            <ul>
              <li>Products ({totalItems}) <span>${Math.round(subtotal)}</span></li>
              <li>Shipping <span>${shipping}</span></li>
              <li>Total Amount <span><strong>${Math.round(subtotal + shipping)}</strong></span></li>
            </ul>
          </div>

          {/* Billing Form */}
          <div className="billing-form">
            <h4>Billing Address</h4>
            <form>
              <div className="form-group">
                <label>First Name</label>
                <input type="text" required />
              </div>

              <div className="form-group">
                <label>Last Name</label>
                <input type="text" required />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="you@example.com" required />
              </div>

              <div className="form-group">
                <label>Address</label>
                <input type="text" placeholder="1234 Main St" required />
              </div>

              <div className="form-group">
                <label>Address 2 (Optional)</label>
                <input type="text" placeholder="Apartment or suite" />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Country</label>
                  <select required>
                    <option value="">Choose...</option>
                    <option>India</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>State</label>
                  <select required>
                    <option value="">Choose...</option>
                    <option>Punjab</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Zip</label>
                  <input type="text" required />
                </div>
              </div>

              <h4>Payment</h4>
              <div className="form-group">
                <label>Name on Card</label>
                <input type="text" required />
              </div>

              <div className="form-group">
                <label>Credit Card Number</label>
                <input type="text" required />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Expiration</label>
                  <input type="text" required />
                </div>

                <div className="form-group">
                  <label>CVV</label>
                  <input type="text" required />
                </div>
              </div>

              <button type="submit" disabled>Continue to Checkout</button>
            </form>
          </div>
        </div>
      </section>
    );
  };

  return (
    <>
      <style>
        {`
          /* Checkout container */
          .checkout-container {
            width: 90%;
            max-width: 1200px;
            margin: 0 auto;
            padding: 40px 20px;
          }

          /* Checkout row */
          .checkout-row {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 20px;
          }

          /* Order summary */
          .order-summary {
            background: #f8f8f8;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            max-width: 350px;
            width: 100%;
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

          /* Billing form */
          .billing-form {
            flex: 1;
            padding: 20px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          }

          .billing-form h4 {
            font-size: 1.5rem;
            margin-bottom: 15px;
          }

          .form-group {
            margin-bottom: 15px;
          }

          .form-group label {
            display: block;
            font-weight: bold;
            margin-bottom: 5px;
          }

          .form-group input, .form-group select {
            width: 100%;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 5px;
          }

          .form-row {
            display: flex;
            gap: 15px;
          }

          .form-row .form-group {
            flex: 1;
          }

          /* Checkout button */
          button {
            display: block;
            width: 100%;
            background: #333;
            color: white;
            text-decoration: none;
            text-align: center;
            padding: 12px;
            border-radius: 5px;
            font-size: 18px;
            transition: 0.3s;
            border: none;
            cursor: pointer;
          }

          button:disabled {
            background: #ccc;
            cursor: not-allowed;
          }

          button:hover {
            background: #555;
          }

          /* Empty cart styling */
          .empty-cart {
            text-align: center;
            padding: 50px;
            font-size: 1.5rem;
            font-weight: bold;
          }

          /* Continue Shopping button */
          .continue-shopping {
            display: inline-block;
            background: #333;
            color: white;
            padding: 10px 20px;
            border-radius: 5px;
            text-decoration: none;
            margin-top: 10px;
            font-size: 18px;
            transition: 0.3s;
          }

          .continue-shopping:hover {
            background: #555;
          }

          /* Responsive adjustments */
          @media (max-width: 768px) {
            .checkout-row {
              flex-direction: column;
              align-items: center;
            }

            .order-summary {
              width: 100%;
            }
          }
        `}
      </style>

      <Enavbar />
      <div className="checkout-container">
        <h1>Checkout</h1>
        <hr />
        {state.length ? <ShowCheckout /> : <EmptyCart />}
      </div>
      <Footer />
    </>
  );
};

export default Checkout;
