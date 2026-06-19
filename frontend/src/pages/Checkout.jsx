

import React, { useContext, useState } from 'react'
import {  useNavigate } from 'react-router-dom';
import '../styles/auth.css'
import { useDispatch, useSelector } from 'react-redux';
import { AuthenticationContext } from '../context/AuthContext';
import { clearCart } from '../redux/cartSlice';

function Checkout() {

    const { user } = useContext(AuthenticationContext);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const cartItems = useSelector((state) => state.cart.cartItems);
    const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const [addressForm, setAddressForm] = useState({
        fullName: '',
        street: '',
        city: '',
        postalCode: '',
        country: ''
    });
    //   const [loading, setLoading] = useState(false);

    const changeEventHandler = (e) => {
        const { name, value } = e.target;
        setAddressForm((prev) => ({
            ...prev,
            [name]: value
        }));

    }

    const handlePayment = async () => {
        try {
            const orderRes = await fetch('/api/payment/order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: totalPrice })
            })

            const orderData = await orderRes.json();

            if (!orderRes.ok) {
                const fallback = window.confirm("Razorpay keys unconfigured on backend. Use Student Mode to place test order?")
                if (fallback) {
                    return bypassPayment();
                } else {
                    return alert("Payment failed to initialize")
                }



            }

            const options = {
                key: 'rzp_test_dummykey123',
                amount: orderData.amount,
                currency: orderData.currency,
                name: 'ShopNest',
                description: 'Test Transaction',
                order_id: orderData.id,
                handler: async function (response) {
                    const verifyRes = await fetch('/api/payment/verify', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(response)
                    })

                    if (verifyRes.ok) {
                        const saveOrderRes = await fetch('/api/orders', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                Authorization: `Bearer ${user.token}`
                            },
                            body: JSON.stringify({
                                items: cartItems,
                                totalAmount: totalPrice,
                                addressForm,
                                paymentId: response.razorpay_payment_id
                            })
                        });

                        if (saveOrderRes.ok) {
                            dispatch(clearCart());
                            navigate('/ordersuccess')
                        } else {
                            alert('Order saving failed')
                        }

                    }



                },
                profill: {
                    name: addressForm.fullName,
                    email: user?.email,
                    contact: '9666110767'
                },
                theme: {
                    color: '#f97316'
                }

            }

            const rzp1 = new window.Razorpay(options);
            rzp1.open();
        } catch (error) {
            console.error(error)
        }
    }

    const bypassPayment = async () => {
        const saveOrderRes = await fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${user.token}`
            },
            body: JSON.stringify({
                items: cartItems,
                totalAmount: totalPrice,
                addressForm,
                paymentId: 'bypass_txn_' + Date.now()
            })

        })

        if(saveOrderRes.ok){
            dispatch(clearCart());
            navigate('/ordersuccess')
        }
    }



    const handleSubmit = (e) =>{
        e.preventDefault();

        if(!user){
            alert('Please login first');
            navigate('/login');
            return;
        }
        handlePayment();
    }






    return (
        <div className='auth-container'>
            <div className='auth-con'>
                <h2>Checkout</h2>
                <form action="" onSubmit={handleSubmit}>
                    <div className='auth-form-div'>
                        <label htmlFor="" >Full Name</label>
                        <input type='text' name="fullName" placeholder='Enter your name' value={addressForm.fullName} required onChange={(e) => changeEventHandler(e)} />
                    </div>
                    <div className='auth-form-div'>
                        <label htmlFor="">Street</label>
                        <input type='text' name="street" placeholder='Enter Street' value={addressForm.street} required onChange={(e) => changeEventHandler(e)} />
                    </div>
                    <div className='auth-form-div'>
                        <label htmlFor="" name="email">City</label>
                        <input type='text' name='city' placeholder='Enter your city' required value={addressForm.city} onChange={(e) => changeEventHandler(e)} />
                    </div>
                    <div className='auth-form-div'>
                        <label htmlFor="" name="email">Postal Code</label>
                        <input type='text' name='postalCode' placeholder='Enter your Postal code' required value={addressForm.postalCode} onChange={(e) => changeEventHandler(e)} />
                    </div>
                    <div className='auth-form-div'>
                        <label htmlFor="" name="email">Country</label>
                        <input type='text' name='country' placeholder='Enter your country' required value={addressForm.country} onChange={(e) => changeEventHandler(e)} />
                    </div>

                    <div className='cheeckout-summary'>
                        <h4>Total Pay : {totalPrice.toFixed()} </h4>
                        <button type='submit' className='btn'>Pay Now
                        </button>

                    </div>



                </form>
            </div>

        </div>
    )
}

export default Checkout