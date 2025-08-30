import React, {useState}from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';  


const Kart = () => {

  
  const originalPrice = 4999;
  const discountedPrice = 2000;
  const platformFee = 4;

  const [quantity, setQuantity] = useState(1);
  const [itemInCart, setItemInCart] = useState(true);

  const increaseQty = () => setQuantity(prev => prev + 1);
  const decreaseQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  const removeItem = () => setItemInCart(true);

  if (!itemInCart) return <p className="text-danger">Item removed from cart.</p>;

  const totalAmount = quantity * discountedPrice + platformFee;
  const totalSavings = quantity * (originalPrice - discountedPrice);

  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-light bg-primary px-4">
      <a className="navbar-brand text-white fw-bold" href="#">
        Flipkart <span style={{ fontSize: '10px', display: 'block' }}>Explore Plus <span style={{ color: 'gold' }}>+</span></span>
      </a>

      <form className="d-flex mx-auto w-50">
        <input
          className="form-control me-2"
          type="search"
          placeholder="Search for products, brands and more"
          aria-label="Search"
        />
      </form>

      <button className="btn btn-outline-light ms-2">Login</button>
    </nav>
    


  <div className="container my-4">
      {/* Address Section */}
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="mb-0">From Saved Addresses</h6>
        </div>
      </div>

      {/* Main Content */}
      <div className="row">

        {/* Product Details */}

        <div className="col-md-8">
          <div className="card mb-3">
            <div className="card-body d-flex">
              <img
                src="https://rukminim2.flixcart.com/image/832/832/xif0q/shoe/2/7/n/6-397173-6-puma-warm-white-red-racing-blue-original-imagwhg8urwpjbn6.jpeg?q=70&crop=false"
                alt="PUMA Shoes"
                className="img-thumbnail me-3"
                style={{ width: '100px', height: '100px' }}
              />
              <div className="flex-grow-1">
                <h6>PUMA Rungryp Running Shoes For Men</h6>
                <p className="mb-1 text-muted">Size: 7, White</p>
                <p className="mb-1 text-muted">
                  Seller: HSAtlastradeFashion 
                </p>
                <div className="d-flex align-items-center">
                  <span className="text-decoration-line-through text-muted me-2">₹4,999</span>
                  <span className="fw-bold me-2">₹2,000</span>
                  <span className="text-success">59% Off</span>
                </div>

                {/* Quantity and Actions */}
                <div className="mt-3 d-flex align-items-center">

                   <button className="btn btn-outline-secondary btn-sm" onClick={decreaseQty}>-</button>
                   <span className="mx-2">{quantity}</span>
                   <button className="btn btn-outline-secondary btn-sm" onClick={increaseQty}>+</button>
               </div>
                  <button className="btn btn-link text-danger p-0 me-3" onClick={removeItem}>Remove</button>
                  <button className="btn btn-link p-0">Save for later</button>
                         {/* <button className="btn btn-outline-secondary btn-sm">+</button>
                         <button className="btn btn-link ms-4">Save For Later</button>
                         <button className="btn btn-link text-danger">Remove</button> */}
                </div>
              
            </div>
          </div>
          
          {/* Place Order Button */}

          <div className="d-grid">
            <button className="btn btn-warning fw-bold">PLACE ORDER</button>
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
    </>
  );
};

export default Kart;
