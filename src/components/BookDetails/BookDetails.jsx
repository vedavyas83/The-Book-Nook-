import { useParams } from "react-router-dom";
import { useEffect, useState,use } from "react";
import { FaStar } from "react-icons/fa";
import { IoMdShuffle } from "react-icons/io";
import { IoEyeOutline } from "react-icons/io5";
import { PiBasketFill } from "react-icons/pi";
import { MdFavoriteBorder } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import CartContext from "../../Context/CartContext";

import Header from '../Header/Header'
import './BookDetails.css'

const BookDetails = () => {
  const { id } = useParams();  
  const bookId = parseInt(id,10);
  const {addCartItem} = use(CartContext)

  const [specificBook, setSpecificBook] = useState({});
  const [bookQuantity,setBookQuantity] = useState(1)

    const addQuantityCount = () =>{
        setBookQuantity((prevCount) => prevCount + 1)
    }

    const subQuantityCount = () =>{
        setBookQuantity((prevCount) => prevCount - 1)
    }

  useEffect(() => {
    const getBookDetails = async () => {
      const response = await fetch("https://www.jsonkeeper.com/b/NGKNW");
      const data = await response.json();
      const book = data.find((b) => b.Id === bookId);
      console.log(book)
      setSpecificBook(book);
    };
    getBookDetails();
  }, [bookId]);

  const onClickAddToCart = () => {
    addCartItem(specificBook)
  }


  const { Title, Author, price, description, coverImage } = specificBook;

  return (
    <div>
    <Header />
    <div className="detail-search">
      <CiSearch  className="Ci-Search"/>
    <input type="search" className="detail-search-books" placeholder="Search Books..."/>
    </div>
    <div className="details-container">
      <article className="detail-card">
        <div className="img-container">
        <img className="detail-card-image" src={coverImage} alt={Title} />
        </div>
        <div className="detail-book-info">
          <div className="detail-card-text">
            <h1>{Title}</h1>
            <h3>by {Author}</h3>
            <p className="detail-book-price">${price}</p>
          </div>
          <div className="detail-stars-count">
            <FaStar className="detail-rating-star" />
            <FaStar className="detail-rating-star" />
            <FaStar className="detail-rating-star" />
            <FaStar className="detail-rating-star" />
          </div>
          <div className="book-quantity">
            <p onClick={subQuantityCount}>-</p>
            <p>{bookQuantity}</p>
            <p onClick={addQuantityCount}>+</p>
          </div>
          <div className="detail-button-icons">
            <button>
              Read a little
            </button>
            <button onClick={onClickAddToCart}>
              <PiBasketFill style={{ fontSize: "25px",marginRight: "15px" }} />
              Add to Cart
            </button>
            <span>
              <div className="detail-icons-bg">
                <MdFavoriteBorder />
              </div>
              <div className="detail-icons-bg">
                <IoMdShuffle style={{ rotate: "180deg" }} />
              </div>
            </span>
          </div>
        </div>
      </article>
    </div>
    <p>{description}</p>

    </div>
  );
};

export default BookDetails;
