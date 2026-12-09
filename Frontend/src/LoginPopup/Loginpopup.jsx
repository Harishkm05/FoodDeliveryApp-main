import React, { useContext, useState } from 'react'
import './Loginpopup.css'
import { assets } from '../assets/assets';
import axios from 'axios';
import { StoreContext } from '../Context/StoreContext';
const Loginpopup = ({ setShowLogin }) => {
    const {url,setToken} = useContext(StoreContext);
    const [currState, setCurrState] = useState("Login");
    const [data,setData] = useState({
        name:"",
        email:"",
        password:""
    })

    const addData = (event)=>{
        const name = event.target.name;
        const value = event.target.value;
        setData(data =>({
           ...data,[name]:value
        })
        )};

        const onSubmitHandler = async (event)=>{
        event.preventDefault();
         let newUrl;
        if(currState==='Login'){
            newUrl = `${url}/api/user/login`
        }else{
            newUrl =  `${url}/api/user/register`;
        }

      
   const response = await axios.post(newUrl,data);
   if(response.data.success){
    setToken(response.data.token);
    localStorage.setItem("token",response.data.token);
       setShowLogin(false);
        }
    else{
        alert(response.data.message);
    }}
    return (
        <div className='login-popup'>
            <form onSubmit={onSubmitHandler} action="" className='login-popup-container'>
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="cross icon" />
                </div>
                <div className="login-popup-inputs">
                    {currState === "Login" ? <></> : <input type='text' onChange={addData} name='name' value={data.name} placeholder='Enter Your Name' required />}

                    <input type='email' onChange={addData} name='email' value={data.email} placeholder='Enter Your Email' required />
                    <input type='password' onChange={addData} name='password' value={data.password} placeholder='Enter Strong Password' required />

                </div>
                <button type='submit'>{currState === "Sign Up" ? "Create account" : "Login"}</button>
                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>By continuing, i agree to the terms of use & privacy policy.</p>
                </div>
                {currState === "Login" ? <p onClick={()=>setCurrState("Sign Up")}>Create a new account? <span>Click here</span></p>:
<p onClick={()=>setCurrState("Login")}>Already have an account? <span>Login here</span></p>}
                    
            </form>
        </div>
    )
}

export default Loginpopup;
