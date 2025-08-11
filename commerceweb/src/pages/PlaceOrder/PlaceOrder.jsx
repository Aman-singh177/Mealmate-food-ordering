import React, { useContext, useEffect, useState } from 'react'
import { StoreContext } from '../../context/StoreContext'
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
  const { getTotalCartAmount,token, food_list, cartItems, url } = useContext(StoreContext);

  const [data, setData] = useState({
      firstName : "",
      lastName : "",
      email : "",
      street : "",
      city : "",
      state : "",
      zipcode : "",
      country : "",
      phone : "" 
  })

  const onChangeHandler = (event) =>{ 
      const name = event.target.name;
      const value = event.target.value;
      setData(data => ({...data,[name] : value}))
  }

  useEffect(() => {
    console.log(data);
  }, [data])
  
  const placeOrder = async (event) => {
    event.preventDefault();
    console.log("Submit clicked!");
    let orderItems = [];
    food_list.map((item) => {
      if(cartItems[item._id] > 0){
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo)
      }
    })  
    console.log(orderItems);
    let orderData = {
      address : data,
      items : orderItems,
      amount : getTotalCartAmount() + 2,
    }
    let response = await axios.post(url + "/api/order/place", orderData,{headers : {token}});
    if(response.data.success){
      const {session_url} = response.data;
      window.location.replace(session_url);
    }
    else{
      alert("Error"); 
    }
  }

  const navigate = useNavigate();

  useEffect(() =>{ 
    if(!token){
      navigate('/cart');
    }
    else if(getTotalCartAmount() == 0){
      navigate('/cart')
    }
  },[token])

  const inputClasses = "mb-[15px] w-full p-[10px] border border-[#c5c5c5] rounded outline-orange-500";
  return (
    <form onSubmit={placeOrder} className="place-order flex items-start justify-between gap-[50px] mt-[100px]">
      <div className="place-order-left w-full w-[500px]">
        <p className="title text-[30px] mb-[50px] font-semibold text-center">Delivery Information</p>
        <div className="multi-fields flex gap-[10px]">
          <input required type="text" name='firstName' className={inputClasses} value={data.firstName} onChange={onChangeHandler} placeholder="First name" />
          <input required type="text" name='lastName' className={inputClasses} value={data.lastName} onChange={onChangeHandler} placeholder="Last name" />
        </div>
        <input required name='email' value={data.email} onChange={onChangeHandler} type="email" className={inputClasses} placeholder='Email Address' />
        <input required name='street' value={data.street} onChange={onChangeHandler} type="text" className={inputClasses} placeholder='Street' />
        <div className="multi-fields">
          <input required name='city' value={data.city} onChange={onChangeHandler} type="text" className={inputClasses} placeholder="City" />
          <input required name='state' value={data.state} onChange={onChangeHandler} type="text" className={inputClasses} placeholder="State" />
        </div>
        <div className="multi-fields flex gap-[10px]">
          <input required name='zipcode' value={data.zipcode} onChange={onChangeHandler} type="text" className={inputClasses} placeholder="Zip code" />
          <input required name='country' value={data.country} onChange={onChangeHandler} type="text" className={inputClasses} placeholder="Country" />
        </div>
        <input required name='phone' value={data.phone} onChange={onChangeHandler} type="text" className={inputClasses} placeholder='Phone' />
      </div>
      <div className="place-order-right bg-[pink] w-[500px]">
        <h2>Cart Total</h2>
        <div>
          <div className="cart-total-deta ils flex justify-between text-[#555]">
            <p>Subtotal</p>
            <p>${getTotalCartAmount()}</p>
          </div>
          <hr className='my-[10px]' />
          <div className="cart-total-details flex justify-between text-[#555]">
            <p>Delivery Fee</p>
            <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
          </div>
          <hr className='my-[10px]' />
          <div className="cart-total-details flex justify-between text-[#555]">
            <p>Total</p>
            <p>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</p>
          </div>
        </div>
        <button type='submit' className='mt-[30px] text-white bg-[tomato] rounded py-[10px] border-none cursor-pointer w-[200px]'>Proceed to Payment</button>
      </div>
    </form>
  )
}

export default PlaceOrder
