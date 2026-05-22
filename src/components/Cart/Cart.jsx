import CartItem from '../CartItem/CartItem'
import CartContext from '../../Context/CartContext'
import Header from '../Header/Header'
import {use,useEffect} from 'react'
import {Link} from 'react-router-dom'

import './Cart.css'


const Cart = (props) =>{
    const {bookQuantity} = props

    const {cartList} = use(CartContext)

    const cartLength = cartList.length

    

    const noItems = () =>{
        return(
            <>
             <div className="no-image">
                <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-illustration-svg-download-png-14658274.png" alt="" className="no-cart-image" />
                <h2>Your Cart is Currently Empty</h2>
                <p>I think the below button is important. Hit this button and you will find a lot of interesting products on our "Shop" page</p>
                <Link to = "/books"><button className='no-books'>Shop Books</button></Link>
             </div>
            </>
        )
    }


    return(
        <>
        <Header />
        <div className="cart-content">
            <h1>Cart</h1>
            {cartLength === 0 ? noItems() :
            <ul>
                {cartList.map((bookObj) =>{
                    return <CartItem details={bookObj} key={bookObj.Id}/>
                })}
            </ul>
                }
        </div>
        </>
    )
    
}

export default Cart