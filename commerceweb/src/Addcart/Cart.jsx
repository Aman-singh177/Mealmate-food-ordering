import React, { useContext } from 'react'
import { food_list } from '../assets/assets'
import { StoreContext } from '../context/StoreContext'
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cartItems, food_list, removeFromCart,getTotalCartAmount  } = useContext(StoreContext);
    const navigate = useNavigate(); 
    return (
        <div className='cart mt-[100px]'>
            <div className='cart-items '>
                <div className="cart-items-title grid grid-cols-[1fr_1.5fr_1fr_1fr_1fr_0.5fr] bg-[yellow] items-center text-[20px]">
                    <p>Items</p>
                    <p>Title</p>
                    <p>Price</p>
                    <p>Quantity</p>
                    <p>Total</p>
                    <p>Remove</p>
                </div>
                <br />
                <hr />
                {
                    food_list.map((item, index) => {
                        if (cartItems[item._id] > 0) {
                            return (
                                <div>
                                    <div className='cart-items-title cart-items-item grid grid-cols-[1fr_1.5fr_1fr_1fr_1fr_0.5fr]  my-[15px]'>
                                        <img src={item.image} alt=' ' className='w-[50px]' />
                                        <p>{item.name}</p>
                                        <p>${item.price}</p>
                                        <p>{cartItems[item._id]}</p>
                                        <p>${item.price * cartItems[item._id]}</p>
                                        <p onClick={()=>removeFromCart(item._id)} className='cursor-pointer'>X</p>
                                    </div>
                                    <hr className='h-[1px] bg-[#e2e2e2]'></hr>
                                </div>
                            )
                        }
                    })
                }
            </div>
            <div className="cart-bottom mt-[80px] flex justify-between gap-[150px] max-[750px]:flecol-reverse">
                <div className="cart-total flex flex-col gap-[20px] flex-1 ">
                    <h2>Cart Total</h2>
                    <div>
                        <div className="cart-total-details flex justify-between text-[#555]">
                            <p>Subtotal</p>
                            <p>${getTotalCartAmount()}</p>
                        </div> 
                        <hr className='my-[10px]'/>
                        <div className="cart-total-details flex justify-between text-[#555]">
                            <p>Delivery Fee</p>
                            <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
                        </div>
                        <hr className='my-[10px]'/>
                        <div className="cart-total-details flex justify-between text-[#555]">
                            <p>Total</p>
                            <p>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount()+2}</p>
                        </div>
                    </div> 
                    <button onClick={()=>navigate('/order')} className='text-white bg-[tomato] rounded py-[10px] border-none cursor-pointer w-[200px]'>Proceed to checkout</button>
                </div>
                <div className="cart-promocode">
                    <div >
                        <p className='text-[#555]'>If you have a promo code, Enter it here</p>
                        <div className="cart-promocode-input flex-1 mt-[10px] flex justify-between items-center bg-[#eaeaea] rounded-lg px-[20px]">
                            <input type="text" placeholder='promo code' className='bg-transparent '/>
                            <button className='border-[30px] bg-black text-white py-2 px-4 rounded-[35px]'>Submit</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart
