import Header from '../Header/Header'

import './NotFound.css'


const NotFound = () =>{
    return(
        <>
        <Header />
            <div className="not-found">
                <img src="https://cdni.iconscout.com/illustration/premium/thumb/error-illustration-svg-download-png-14658310.png" alt="" className="not-found-image" />
                <h1><span>404 - Page Not Found.</span><br/> OOPS, We couldn't find the page you were looking for.</h1>
            </div>
        </>
    )
}

export default NotFound