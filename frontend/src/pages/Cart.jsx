import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import '../styles/cart.css'
import { removeFromCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';


function Cart() {
 const cartItems = useSelector((state) => state.cart.cartItems);
 const dispatch = useDispatch();
 const navigate = useNavigate();

 const tottalPrice = cartItems.reduce((acc,item) => acc + item.price * item.quantity ,0);


 const handleRemove = (id) =>{
  console.log("id",id)
      dispatch(removeFromCart(id));
 }

//  const handleUpdateQty = (item, qty) =>{
//   if(qty > 0){
//     dispatch(addToCart({...item,qty}))
//   }
//  }


  return (
    <div className='cart-container'>
        <div className='cart-con'>
            <h2>Shopping Cart</h2>

            <div className='cart-view'>
                <div className='cart-list'>
                    {cartItems.length !== 0 ? (
                      cartItems.map((i) => (
                        <div className='cart-list-item'>
                          <div>
                            <img src={i.imageUrl} alt={i.name} className='cart-item-image' />
                          </div>
                          <diV className="cart-item-info">
                            <h3>{i.name}</h3>
                            <h4>{i.price}</h4>
                            <div className='update-cart'>
                              <button>-</button>
                              <span>{i.quantity}</span>
                              <button>+</button>
                            </div>
                            <div className='btn' onClick={() => handleRemove(i._id)}>
                              Remove
                            </div>
                          </diV>
                        </div>
                      ))
                    ) : (
                      <div className='no-cart-items'>
                        No Cart Items
                      </div>
                    ) }
                </div>
                <div className='total-cost'>
                  <div>
                    <h3>Total Price: {tottalPrice} </h3>
                    <button className='btn' onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
                  </div>
                </div>


            </div>
        </div>

    </div>
  )
}

export default Cart