import React from 'react'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const Sidebar = () => {
  return (
    <div className='sidebar w-[18%] border border-[#a9a9a9] border[1.5px] min-h-screen border-t-0'>
        <div className="sidebar-options pt-[55px] pl-[20%] flex flex-col gap-[20px] ">
            <NavLink to='/add' className="sidebar-option border border-[#a9a9a9] flex items-center gap-[12px] px-[10px] py-[9px] border-r-0 cursor-pointer">
                <img src={assets.add_icon} alt="" />
                <p>Add Items</p>
            </NavLink>
            <NavLink to='/list' className="sidebar-option border border-[#a9a9a9] flex items-center gap-[12px] px-[10px] py-[9px] border-r-0 cursor-pointer">
                <img src={assets.order_icon} alt="" />
                <p>List Items</p>
            </NavLink>
            <NavLink to='/orders' className="sidebar-option border border-[#a9a9a9] flex items-center gap-[12px] px-[10px] py-[9px] border-r-0 cursor-pointer">
                <img src={assets.order_icon} alt="" />
                <p>Orders</p>
            </NavLink>
        </div>
    </div>
  )
}

export default Sidebar
