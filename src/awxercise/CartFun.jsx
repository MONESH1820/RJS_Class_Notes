import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const CartItem = () => {
  const originalPrice = 4999;
  const discountedPrice = 2000;
  const platformFee = 4;

  const [quantity, setQuantity] = useState(1);
  const [itemInCart, setItemInCart] = useState(true);

  const increaseQty = () => setQuantity(prev => prev + 1);
  const decreaseQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  const removeItem = () => setItemInCart(false);

  if (!itemInCart) return <p className="text-danger">Item removed from cart.</p>;

  const totalAmount = quantity * discountedPrice + platformFee;
  const totalSavings = quantity * (originalPrice - discountedPrice);

  return (
    <div className="container mt-4 border p-3 rounded">
      <div className="row">
        {/* Product Info */}
        <div className="col-md-8 d-flex">
          <img src="https://via.placeholder.com/100" alt="Product" className="me-3" />
          <div>
            <h5>PUMA Rungryp Running Shoes</h5>
            <p>Size: 7, White</p>

            <p>Price: ₹{discountedPrice} <span className="text-muted text-decoration-line-through">₹{originalPrice}</span></p>
            <div className="d-flex align-items-center my-2">
              <button className="btn btn-outline-secondary btn-sm" onClick={decreaseQty}>-</button>
              <span className="mx-2">{quantity}</span>
              <button className="btn btn-outline-secondary btn-sm" onClick={increaseQty}>+</button>
            </div>
            <button className="btn btn-link text-danger p-0 me-3" onClick={removeItem}>Remove</button>
            <button className="btn btn-link p-0">Save for later</button>
          </div>
        </div>
        

        {/* Price Summary */}
        <div className="col-md-4">
          <div className="border p-3 rounded">
            <h6>PRICE DETAILS</h6>
            <div className="d-flex justify-content-between">
              <span>Price ({quantity} item)</span>
              <span>₹{originalPrice * quantity}</span>
            </div>
            <div className="d-flex justify-content-between">
              <span>Discount</span>
              <span className="text-success">- ₹{(originalPrice - discountedPrice) * quantity}</span>
            </div>
            <div className="d-flex justify-content-between">
              <span>Platform Fee</span>
              <span>₹{platformFee}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold">
              <span>Total Amount</span>
              <span>₹{totalAmount}</span>
            </div>
            <p className="text-success mt-2">You will save ₹{totalSavings} on this order</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
