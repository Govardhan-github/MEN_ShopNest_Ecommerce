import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    cartItems: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : []
}
const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        // addToCart

        addToCartItems: (state, action) => {
            console.log(state.cartItems, action);

            const product = action.payload;


            const checkCartItemExist = state.cartItems.find((item) => item._id === product._id);


            if (checkCartItemExist) {
                checkCartItemExist.quantity += 1;
            } else {
                state.cartItems.push({
                    ...product,
                    quantity: 1
                })
            }
            localStorage.setItem('cartItems', JSON.stringify(state.cartItems))
        },

        removeFromCart: (state, action) => {

            const index = state.cartItems.findIndex((i) => i._id === action.payload._id)

            if (index !== -1) {
                state.cartItems.splice(index, 1);
            }

            localStorage.setItem(
                "cartItems",
                JSON.stringify(state.cartItems)
            );

        },


        clearCart: (state) => {
            state.cartItems = [];
            localStorage.removeItem('cartItems')
        }

    }
})

export const { clearCart, addToCartItems, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer