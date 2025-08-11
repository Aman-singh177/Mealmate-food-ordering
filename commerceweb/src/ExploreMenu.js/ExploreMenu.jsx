import React from 'react'
import { menu_list } from '../assets/assets'
const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className='explore-menu flex flex-col gap-[20px]' id='explore-menu'>
      <h1 className='text-[#262626] font-medium text-[40px]'>Expolore our menu</h1>
      <p className='explore-menu-text max-w-[60%] max-[1050px]:max-w-[100%] max-[1050px]:text-[14px]'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eius explicabo autem beatae vero aspernatur omnis quod assumenda, dolorem quas fugit sapiente, blanditiis vel</p>
      <div className="explore-menu-list flex  justify-between items-center text-center gap-[35px] my-5 overflow-x-scroll scrollbar-hide">
        {
            menu_list.map((item,index)=>{
                return (
                    <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All": item.menu_name)} key={index} className='explore-menu-list-item'>
                        <img src={item.menu_image} alt='' className={`cursor-pointer w-[120px] h-[110px] rounded-full object-cover transition duration-1000
                          ${ category === item.menu_name ? 'border-[4px] border-[tomato] p-[3px]' : '' }`} />
                        <p className='mt-2 cursor-pointer text-[16px]'>{item.menu_name}</p>
                    </div> 
                )
            })  
        } 
      </div> 
      <hr className='my-[10px] h-[2px] bg-[#e2e2e2] border-none'/>
    </div>
  )
}
export default ExploreMenu

