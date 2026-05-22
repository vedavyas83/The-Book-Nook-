import Header from "../Header/Header";
import { FaArrowRightLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import './Home.css'

const Home = () => {    
    const navigate = useNavigate();

    const onClickNavigate = () => {
        navigate("/books");
    }
    
    return (
        <div className="home">
            <Header className="for-fixed"/>
            <div className="banner">
                <div className="banner-text">
                <p className="offer" >Get Up to 50% Off on Selected Books</p>
                <h1>Expand <br />Your Mind.<br /> Reading a Book</h1>
                <p className="book-desc">Welcome to Reading Corner, a curated haven for book lovers in the heart of Hyderabad. We believe in the magic of turning physical pages. Explore our hand-picked selection of fiction, independent publishers, and local authors, or cozy up in our reading nook with a fresh coffee. Whether you're searching for a rare find or a best-seller, your next adventure is waiting on our shelves.</p>
                <button onClick={onClickNavigate}>Explore Books  <FaArrowRightLong style={{fontSize: '15px', marginLeft: '10px'}}/></button>
                </div>
                <div className="banner-image-container">
                    <img className="banner-image" src="https://www.pngall.com/wp-content/uploads/8/University-Student-PNG-Picture.png" alt="" />
                </div>
            </div>
        </div>
    )
}

export default Home