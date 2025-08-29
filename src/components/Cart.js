import { useReducer, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { CartContext, DispatchContext } from "./Context";
import Product from './Products';
import CartItems from "./CartItems";
const cartArray = []
function Cart() {
    const [cart, dispatch] = useReducer(cartReducer, cartArray);
    return (
        <>
            <CartContext value={cart}>
                <DispatchContext value={dispatch}>
                    <Routes>
          <Route path="/" element={<Product />} />
          <Route path="/CartItems" element={<CartItems />} />
        </Routes>
                </DispatchContext>
            </CartContext>

        </>
    )
}
function cartReducer(cart, action) {
    switch (action.type) {
        case 'add':
            const existingItem = cart.find((item) => item.id === action.id);
            if (existingItem) {
                return cart.map(item =>
                    item.id === action.id
                        ? { ...item, Quantity: item.Quantity + 1 }
                        : item
                );
            }
            return [...cart, {
                id: action.id,
                Name: action.Name,
                Price: action.Price,
                Quantity: 1,
            }];
        case 'remove':
            return cart.filter((item) => item.id !== action.id);
        case 'increment':
            return cart.map(item =>
                item.id === action.id
                    ? { ...item, Quantity: item.Quantity + 1 }
                    : item
            );
        case 'decrement':
            return cart.map(item =>
                item.id === action.id
                    ? { ...item, Quantity: item.Quantity - 1 }
                    : item
            );
        default:
            return cart;
    }
}
export default Cart;