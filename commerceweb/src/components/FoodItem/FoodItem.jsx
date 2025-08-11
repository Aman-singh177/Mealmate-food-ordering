import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const FoodItem = ({id,name,description,price,image}) => { 
  const {cartItems,addToCart,removeFromCart,url} = useContext(StoreContext);

  return (
    <div className='food-item w-full mx-auto overflow-hidden rounded-[14px] shadow-lg transition duration-0.3 animate-fadein'>
        <div className="food-item-img-container relative">
            <img src={image} alt="" className="food-item-image " />
            {!cartItems[id] // if not zero  
                  ? <img className='w-[35px] absolute bottom-[14px] cursor-pointer right-[15px]' onClick={()=>addToCart(id)} src={assets.add_icon_white} alt='' /> 
                  : <div className='absolute bottom-[12px] right-[6px] flex items-center gap-[10px] p-1 rounded-[50px] bg-[white]'>
                    <img className={'w-[30px]'} onClick={()=>removeFromCart(id)} src={assets.add_icon_green} alt='' />
                    <p>{cartItems[id]}</p>
                    <img className={'w-[30px]'} onClick={()=>addToCart(id)} src={assets.remove_icon_red} alt='' />
                    </div>
            }
        </div>
        <div className="food-item-info p-[12px]">  
            <div className="food-item-name-rating flex justify-between items-center mb-[10px]">
                <p className='text-[20px] font-medium'>{name}</p>
                <img src={assets.rating_starts} alt='' className='w-[80px]' />
            </div>
            <p className="food-item-desc text-[#676767] text-[13px]">{description}</p>
            <p className="food-item-price text-[18px] font-medium text-[tomato] my-2">${price}</p>
        </div>
    </div>
  )
}

export default FoodItem
