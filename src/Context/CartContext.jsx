import {createContext} from 'react'

const CartContext = createContext({
    cartList: [],
    addCartItem: () => {},
    deleteCartItem: () => {},

    favouriteList: [],
    addFavourite: () => {},
    deleteFavourite: () =>{}
});

export default CartContext