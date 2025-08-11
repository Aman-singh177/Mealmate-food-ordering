import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';

const Navbar = ({setShowLogin}) => {
    const [menu,setMenu] = useState("home"); 
    const {getTotalCartAmount,token,setToken} = useContext(StoreContext);

    const navigate = useNavigate();

    const logout = () => {
      localStorage.removeItem("token");
      setToken("");
      navigate("/");
    }

  return (
    <div className='navbar flex justify-between items-center py-5'>
        <Link to='/'> <img src={assets.logo} alt='' className='logo w-[150px] max-[1050px]:w-[140px] max-[900px]:w-[120px]' /> </Link>
        <ul className="navbar-menu flex gap-5 text-[#49557e] text-[18px] cursor-pointer max-[1050px]:gap-[20px] max-[1050px]:text-[17px] max-[900px]: gap-[15px] max-[900px]:gap-[15px] max-[750px]:hidden">
            <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"pb-[2px] border-red-500 border-b-2":""}>Home</Link>
            <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"pb-[2px] border-red-500 border-b-2":""}>Menu</a>
            <a href='#app-download' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"pb-[2px] border-red-500 border-b-2":""}>mobile-app</a>
            <a href='#footer' onClick={()=>setMenu("contact us")} className={menu==="contact us"?"pb-[2px] border-red-500 border-b-2":""}>contact us</a>
        </ul>
        <div className="navbar-right flex gap-10 items-center max-[1050px]:gap-[20px] max-[900px]:gap-[20px]">
            <img src={assets.search_icon} alt="" className='max-[1050px]:w-[22px] max-[900px]:w-[20px]'/>
            <div className="navbar-search-icon relative">
                <Link to='/cart'> <img src={assets.basket_icon} alt="" /> </Link> 
                <div className={` absolute h-[10px] w-[10px] bg-orange-500 rounded-[5px] top-[-8px] right-[-8px] ${getTotalCartAmount()===0 ? 'hidden' : 'dot'}`}></div>
            </div> 
            {
                !token ? <button className='border border-tomato rounded-[30px] text-[#49557e] py-[6px] px-[20px] 
            cursor-pointer hover:bg-[#fff4f2] transition duration-900 max-[1050px]:px-[22px] max-[1050px]:py-[8px] max-[900px]:px-[20px] max-[900px]:py-[7px]
  ' onClick={()=>setShowLogin(true)}>Sign in</button> : 
                <div className='navbar-profile relative group'> 
                  <img src={assets.profile_icon} alt='' />
                  <ul className='absolute hidden right-0 z-[1] flex-col gap-[10px] bg-[#fff2ef] px-[25px] py-[12px] border border-[tomato] list-none group-hover:flex'>
                    <li onClick={()=> navigate('myorders')} className='flex gap-[10px] items-center cursor-pointer mr-[15px]'> <img src={assets.bag_icon} alt='' /> <p>Orders</p> </li>
                    <hr/>
                    <li onClick={logout} className='flex gap-[10px] items-center cursor-pointer mr-[15px]'> <img src={assets.logout_icon} alt='' /> <p>Log out</p> </li>
                  </ul>
                </div> 
            } 
        </div>
    </div>
  )
}

export default Navbar 
