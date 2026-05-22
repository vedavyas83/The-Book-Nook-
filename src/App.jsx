import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { GridLoader } from "react-spinners";
import {useState, useEffect} from 'react'
import Home from './components/Home/Home'
import BookList from './components/BookList/BookList'
import BookDetails from './components/BookDetails/BookDetails'
import Cart from './components/Cart/Cart'
import NotFound from './components/NotFound/NotFound'
import Header from './components/Header/Header'
import CartContext from './Context/CartContext';
import LoginForm from './components/LoginForm/LoginForm'

function App() {

   const getCartList = JSON.parse(localStorage.getItem('cartList'))

  const [homeLoad,setHomeLoad] = useState(true)
  const [cartList,setCartList] = useState(getCartList !== null ? getCartList:[])

 

  useEffect(() =>{
        localStorage.setItem('cartList', JSON.stringify(cartList))
    })


  const addCartItem = (product) =>{
    setCartList(prev =>[...prev,product])
  }
  const deleteCartItem = (id) =>{
    let newCartList = cartList.filter((eachObj)=>{
      return eachObj.Id !== id;
    })
    serCartList(newCartList)
  }

        useEffect(() =>{
            const timer = setTimeout(() => setHomeLoad(false), 1000);
    return () => clearTimeout(timer);
        },[])

        const renderHome=()=>(
            <div className="render-loader">
            <GridLoader color='#576a8f'/>
            </div>
        )

  return (
    <BrowserRouter>
    <CartContext value={{cartList, addCartItem, deleteCartItem}}>
    {/* <Header /> */}
    {homeLoad ? (renderHome()):(
      <Routes>
        <Route path = "/" element={<Home />} />
        <Route path = "/books" element={<BookList />} />
        <Route path = "/books/:id" element = {<BookDetails /> } /> 
        <Route path = "/cart" element = {<Cart /> } /> 
        {/* <Route path = "/checkout" element = {<Checkout /> } />  */}
        <Route path = "/login" element = {<LoginForm /> } />
        <Route path = "*" element = {<NotFound /> } />
      </Routes>
      )}
      </CartContext>
    </BrowserRouter>
  )
}

export default App
