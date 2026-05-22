
import {use, useState,useEffect} from 'react'
import CartContext from '../../Context/CartContext'
import './CartItem.css'

const CartItem =  ({details}) =>{
    const {coverImage,Title,price,Id} = details
    const {deleteCartItem} = use(CartContext)

    const persistBook = JSON.parse(localStorage.getItem('bookQuantity')) || {}

    const [bookQuantity,setBookQuantity] = useState( persistBook[Id] || 1)

    const addQuantityCount = () =>{
        setBookQuantity((prevCount) => prevCount + 1)
    }

    const subQuantityCount = () =>{
        setBookQuantity((prevCount) => prevCount - 1)
    }

    useEffect(() => {
        const updatedQuantities = { ...persistBook, [Id]: bookQuantity };
        localStorage.setItem('bookQuantity',JSON.stringify(updatedQuantities))
    })
    

    return(
        <li className="cart-items">
            <img src={coverImage} alt="image" />
            <h3>{Title}</h3>
            <div className="quantity-count">
                <p onClick={subQuantityCount}>-</p>
                <p>{bookQuantity}</p>
                <p onClick={addQuantityCount}>+</p>
            </div>
            <h3>$ {price}</h3>
            <h3>$ {bookQuantity*price}</h3>
        </li>
    )
}

export default CartItem