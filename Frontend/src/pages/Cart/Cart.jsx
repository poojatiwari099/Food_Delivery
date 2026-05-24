import React, { useContext } from 'react'
import "./cart.css"
import { StoreContext } from '../../context/storeContext'
import { useNavigate } from 'react-router-dom';

const Cart = () => {

  const { cartItems, food_list, removeFromCart,getTotalCartAmount,url } = useContext(StoreContext);

  const navigate = useNavigate();

  return (
    <>
      <div className="cart">
        <div className="cart-items">
          <div className="cart-items-title">
            <p>Items</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
          </div>
          <br />
          <hr />

          {Object.keys(cartItems).map((key, index) => {
            const cartItem = cartItems[key];
            const quantity = typeof cartItem === 'object' ? cartItem.quantity : cartItem;
            
            if (quantity > 0) {
              const itemId = typeof cartItem === 'object' ? cartItem.itemId : key;
              const item = food_list.find(f => f._id === itemId);
              if (!item) return null;
              
              const size = typeof cartItem === 'object' ? cartItem.size : "small";
              const toppings = typeof cartItem === 'object' ? cartItem.toppings : [];
              
              const sizePrice = item.sizes ? (item.sizes[size] || item.price) : item.price;
              const toppingsPrice = toppings ? toppings.length * 10 : 0;
              const unitPrice = sizePrice + toppingsPrice;

              return (
                <div key={key}>
                  <div className='cart-items-title cart-items-item'>
                    <img src={url+"/images/"+item.image} alt='' />
                    <div>
                      <p>{item.name}</p>
                      {typeof cartItem === 'object' && (
                        <small>{cartItem.size.toUpperCase()} | {cartItem.toppings.join(", ") || "No extra toppings"}</small>
                      )}
                    </div>
                    <p>₹{unitPrice}</p>
                    <p>{quantity}</p>
                    <p>₹{unitPrice * quantity}</p>
                    <p onClick={() => removeFromCart(key)} className="cross">x</p>
                  </div>
                  <hr />
                </div>
              )
            }
            return null;
          })}

        </div>

        <div className="cart-bottom">
          <div className="cart-total">
            <h2>Cart Totals</h2>
            <div>
              <div className="cart-total-details">
                <p>Subtotal</p>
                <p>₹{getTotalCartAmount()}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <p>Delivery Fee</p>
                <p>₹{getTotalCartAmount()===0?0:20}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <b>Total</b>
                <b>₹{ getTotalCartAmount()===0?0:getTotalCartAmount() + 20}</b>
              </div>
            </div>
            <button onClick={()=>navigate("/order")}>PROCEED To CHECKOUT</button>
          </div>

          <div className="cart-promocode">
            <div>
              <p>if you have a promo code, Enter it here</p>
              <div className="cart-promocode-input">
                <input type='text' placeholder='promo code' />
                <button>Submit</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Cart
