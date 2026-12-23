
import React from "react";
import { Link } from "react-router-dom";
import useCartStore from "../store/cartStore";
import "../styles/Cart.css";

function Cart() {
  const cartItems = useCartStore((state) => state.cartItems);
  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );
  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );
  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );
  const clearCart = useCartStore((state) => state.clearCart);

  const itemTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = cartItems.length > 0 ? 30 : 0;
  const platformFee = cartItems.length > 0 ? 5 : 0;
  const grandTotal = itemTotal + deliveryFee + platformFee;

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h2>Your Cart is Empty!</h2>
        <p>Add your favourite food from our restaurant menu.</p>
        <Link to="/restaurants" className="continue-shopping">
          Explore Restaurants →
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <div>
          <span>FOODIE SHOPPING CART</span>
          <h1>My Cart 🛒</h1>
          <p>{cartItems.length} different food items selected</p>
        </div>

        <button className="clear-cart" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items-section">
          <h2>Your Selected Food</h2>

          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>{item.restaurantName}</p>
                <span>
                  {item.type === "Veg" ? "🟢 Veg" : "🔴 Non-Veg"}
                </span>
                <strong>₹{item.price}</strong>

                <div className="quantity-control">
                  <button onClick={() => decreaseQuantity(item.id)}>
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.id)}>
                    +
                  </button>
                </div>

                <button
                  className="remove-item"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>

              <strong className="item-total">
                ₹{item.price * item.quantity}
              </strong>
            </div>
          ))}

          <Link to="/restaurants" className="continue-link">
            ← Continue Shopping
          </Link>
        </div>

        <div className="cart-summary">
          <h2>Bill Details</h2>

          <div>
            <span>Item Total</span>
            <span>₹{itemTotal}</span>
          </div>

          <div>
            <span>Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>

          <div>
            <span>Platform Fee</span>
            <span>₹{platformFee}</span>
          </div>

          <hr />

          <div className="grand-total">
            <strong>Grand Total</strong>
            <strong>₹{grandTotal}</strong>
          </div>

          <Link to="/payment" className="checkout-button">
            Proceed to Checkout →
          </Link>

          <p>🍴 Fresh food, delivered with love!</p>
        </div>
      </div>
    </div>
  );
}

export default Cart;
