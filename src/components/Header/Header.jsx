
import {Link} from 'react-router-dom'
import './Header.css'
import { FaCartShopping } from 'react-icons/fa6'
import { MdOutlineFavoriteBorder } from 'react-icons/md'
import { CgProfile } from 'react-icons/cg'
import CartContext from '../../Context/CartContext'
import {use} from 'react'

const Header = () => {

  const value = use(CartContext)
  const {cartList} = value
  const cartLength = cartList.length

  const cartCount = () => {
    return (
      <>
        {cartLength > 0 ? <p className='cart-count'>{cartLength > 9 ? "9+" : cartLength}</p>: <p className='cart-count'>0</p>}
      </>
    )
  }

  return (
    <header>
      <nav>
        <Link className = "nav-logo" to = "/">
        <div className="logo-container">
        <img src="https://static.vecteezy.com/system/resources/thumbnails/055/143/231/small/open-book-with-blue-covers-and-visible-pages-symbolizing-knowledge-and-education-ideal-for-educational-and-literary-themes-png.png" alt="App Logo" /> 
        <p>The Book Nook </p>
        </div>
        </Link>
        <div>
        <ul className="nav-links">
          <li>
            <Link className = "nav-link" to = "/">Home</Link>
          </li>
          <li>
            <Link className = "nav-link" to = "/books">Books</Link>
          </li>
          <li>
            <Link className = "nav-link" to = "/cart">Cart</Link>
          </li>
        </ul>
        </div>
        <div className="icon-container">
          <Link to="/cart"><div className="icon-bg">
            {cartCount()}
            <FaCartShopping className='icon'/>
          </div></Link>
          <div className="icon-bg">
            <p className='cart-count'>0</p>
            <MdOutlineFavoriteBorder className='icon'/>
          </div>
          <div className="icon-bg">
            <CgProfile className='icon'/>
          </div>
        </div>

        </nav>
        </header>
  )
}

export default Header