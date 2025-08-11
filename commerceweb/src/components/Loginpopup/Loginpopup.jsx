import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from "axios"

const Loginpopup = ({setShowLogin}) => {

    const {url,setToken} = useContext(StoreContext);
    const [currState,setCurrState] = useState("Login")
    const [data,setData] = useState({
        name : "",
        email  : "",
        password : "",
    })
    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({...data, [name] : value}));
    }
 
    useEffect(()=>{            
        console.log(data);
    },[data])  

    const onLogin = async (event) => {
        event.preventDefault();
        let newUrl = url;
        if(currState === "Login"){
            newUrl += "/api/user/login"
        }else{
            newUrl += "/api/user/register"
        }
        const response = await axios.post(newUrl, data);

        if(response.data.success){ // means we are loggedin now we will get one token 
            setToken(response.data.token);
            localStorage.setItem("token",response.data.token);
            setShowLogin(false);
        }
        else{
            alert(response.data.message);
        }
    }

  return (
    <div className="login-popup absolute z-[1] w-full h-full bg-[#00000090] grid">
        <form onSubmit={onLogin} className="login-popup-container place-self-center animate-fadein w-[max(35vw,330px)] bg-white flex flex-col gap-[25px] py-[25px] px-[30px] rounded-[8px] text-[16px] text-[#808080]">
            <div className="login-popup-title flex justify-between text-black items-center font-extrabold text-[25px]">
                <h2>{currState}</h2>
                <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} className='w-[16px] cursor-pointer' alt='n'/>
            </div>

            <div className="login-popup-inputs flex flex-col gap-[20px]">
                {currState==="Login" ? <></> : <input type='text' name='name' onChange={onChangeHandler} value={data.name} placeholder='Your name' required className='p-[8px] border border-[#c9c9c9] '/>}
                <input name='email' onChange={onChangeHandler} value={data.email} type='email' placeholder='Your email' required  className='p-[8px] border border-[#c9c9c9] '/>
                <input name='password' onChange={onChangeHandler} value={data.password} type='password' placeholder='Password' required className='p-[8px] border border-[#c9c9c9] '/>
            </div>
            <button type='submit' className='bg-[tomato] p-2 cursor-pointer rounded text-[17px] text-white'>{currState==="Sign up"?"Create account":"Login"}</button>
            <div className="login-popup-condition flex gap-[8px] items-start mt-[-15px]">
                <input type="checkbox" className="checkbox mt-[7px]" required />
                <p>By continuing i agree to the terms and conditions and to the privacy policy.</p>
            </div>
            { 
                currState==="Login" ? 
                <p >Create a new account? <span className='text-red-500 cursor-pointer' onClick={()=>setCurrState("Sign Up") }>Click here</span></p> :
                <p >Already have an account? <span className='text-red-500 cursor-pointer' onClick={()=>setCurrState("Login")}>Login here</span></p>
            }
        </form> 
    </div>
  )
}

export default Loginpopup
