
import { useState } from 'react'
import './LoginForm.css'

const LoginForm = () =>{

    const [userName,setUserName] = useState('')
    const [password,setpassword] = useState('')

    const submitForm = event =>{
        event.preventDefault()
        const userDetails = {userName,password}
        
        const url = "https://apis.ccbp.in/login"

        let options = {
            method: "POST",
            body: JSON.stringify(userDetails)
        }

        fetch(url,options)
        .then(function(response){
            return response.json()
        })
        .then(function(fetchedData){
            console.log(fetchedData)
        })
    }

    const onChangeUserName = event =>{
        setUserName(event.target.value)
    }

    const onChangePassword = event =>{
        setpassword(event.target.value)
    }
    

    return(
        <>
        <div className="login-container">
            <div className="login-image-container">
                <img src="https://img.magnific.com/premium-vector/global-data-security-concept-illustration_86047-604.jpg?ga=GA1.1.287847128.1778153169&semt=ais_hybrid&w=740&q=80" alt="" className="login-image"/>
            </div>
            <form action="" className="login-card" onSubmit={submitForm}>
                <h1 className="form-heading">Reading Corner</h1>
                <div className="user-name">
                    <label htmlFor="name">Username:</label>
                    <input type="text" id="name" className="user-name-input-field" value={userName} onChange={onChangeUserName} placeholder="Username"/>
                </div>
                <div className="password">
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" className="user-name-input-field" value={password} onChange={onChangePassword} placeholder="Password"/>
                </div>
                <button type='submit' className="login-button" >Login</button>
            </form>
        </div>
        </>
    )
}

export default LoginForm