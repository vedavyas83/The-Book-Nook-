import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import Header from "../Header/Header";
import BookItem from "../BookItem/BookItem";
import { useState, useEffect } from 'react';
import { GridLoader } from "react-spinners";
import { IoSearch } from "react-icons/io5";
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';


import './BookList.css'
import { RiGhost2Fill } from 'react-icons/ri';

const BookList = () =>{

    const [booksList, setBookList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [userInput,setUserInput] = useState("")


    useEffect(() =>{
        const getBookList = async () => {
            const apiUrl = "https://www.jsonkeeper.com/b/NGKNW";
            const response = await fetch(apiUrl);
            const fetchedData = await response.json();
            console.log(fetchedData);
            setBookList(fetchedData);
            setIsLoading(false)
        };

        getBookList()
    }, [])

    const onChangeSearchInput=(event) =>(
        setUserInput(event.target.value)
    )

    const renderLoader= () =>(
        <div className="render-loader">
             <GridLoader color='#576a8f' /> 
        </div>
    )

    const searchBooks = booksList.filter((eachObj) =>(
        eachObj.Title.toLowerCase().includes(userInput.toLowerCase())
    ))

    return(
        <div>
            <Header/>
            <div className="search-input">
            {<IoSearch style={{backgroundColor:"#ff8a36",fontSize:"35px",marginRight:"10px",padding:"5px",borderRadius:"5px"}}/>} 
            <input type="search" placeholder="Search books..."  className='search-books' id='searchInput' value={userInput} onChange={onChangeSearchInput}/>
            </div>
            <ul className="book-item-map">
                {searchBooks.map((eachBook) => (
                <BookItem key={eachBook.Id} bookObj={eachBook} />
                ))}
            </ul>
             {isLoading ? renderLoader():null}
        </div>
    )
    
}


export default BookList