import { FaStar } from "react-icons/fa";
import { IoMdShuffle } from "react-icons/io";
import { IoEyeOutline } from "react-icons/io5";
import { PiBasketFill } from "react-icons/pi";
import { MdFavoriteBorder } from "react-icons/md";
import BookList from "../BookList/BookList";
import CartContext from '../../Context/CartContext'
import {use} from 'react'

import './BookItem.css'
import { Link } from "react-router-dom";



const BookItem= (props) => {
  const {bookObj} = props
  const{Id,Title,Author,price,description,coverImage} = bookObj
  const {addCartItem} = use(CartContext)

  const onClickAddToCart = () =>{
    addCartItem(bookObj)
  }

    return(
      <Link to = {`/books/${Id}`} className="list-style">
        <li>
        <article className="card">
            <img className="card-image" src={coverImage} alt="" />
            <div className="book-info">
            <div className="card-text">
                <h1>{Title}</h1>
                <h3>{Author}</h3>
                <p className="book-price">${price}</p>
            </div>
            <div className="stars-count">
                <FaStar className="rating-star"/>
                <FaStar className="rating-star"/>
                <FaStar className="rating-star"/>
                <FaStar className="rating-star"/>
            </div>
            <p>{description}</p>
            <div className="button-icons">
            <button onClick={(e) => {e.preventDefault(); e.stopPropagation(); onClickAddToCart();}}><PiBasketFill style={{fontSize: '25px', marginRight: '15px'}}/>Add to Cart</button>
            <span>
                <div className="icons-bg">
                    <MdFavoriteBorder />
                </div>
                <div className="icons-bg">
                    <IoMdShuffle style={{rotate:"180deg"}}/>
                </div>
                <div className="icons-bg">
                    <IoEyeOutline />
                </div>
            </span>
            </div>
            </div>
        </article>
        </li>
        </Link>
        
        
    )
}


export default BookItem