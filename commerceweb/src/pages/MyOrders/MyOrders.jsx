import React, { useContext, useEffect, useState, useCallback } from 'react'
import { StoreContext } from '../../context/StoreContext'
import { assets } from '../../assets/assets';
import axios from 'axios';

const MyOrders = () => {

    const {url, token} = useContext(StoreContext);
    const [data, setData] = useState([]);

    const fetchOrders = useCallback(async () => {
        const response = await axios.post(url + "/api/order/userorders", {}, {
            headers: { token }
        });
        setData(response.data.data);
        console.log(response.data.data);
    }, [url, token]);
    
    useEffect(() => {
        if(token) {
            fetchOrders();
        }
    },[token,fetchOrders])

  return (
    <div className='my-orders my-[50px] mx-0'>
        <h2>My Orders</h2>
        <div className='container flex flex-col gap-[20px] mt-[30px]'>
            {
                data.map((order,index) => {
                    return (
                        <div key={index} className='my-orders-order grid grid-cols-[0.5fr_2fr_1fr_1fr_2fr_1fr] items-center gap-[30px] 
                        py-[10px] px-[20px] border border-[tomato] max-[900px]:[grid-template-columns:1fr_2fr_1fr] max-[900px]:gap-y-[5px] max-[900px]:text-[12px]'>
                            <img src={assets.parcel_icon} alt='' className='w-[50px]'/>
                            <p>{order.items.map((item,index) => {
                                if(index === order.items.length-1){
                                    return item.name + "x"+ item.quantity
                                }
                                else{
                                    return item.name + " x "+item.quantity+", "
                                }
                            })}</p>
                            <p>${order.amount}.00</p>
                            <p>Items : {order.items.length}</p>
                            <p className='text-[#454545]'><span className='text-[tomato]'>&#x25cf;</span><b>{order.status}</b></p>
                            <button onClick={fetchOrders} className='border-0 py-[12px] bg-[#ffe1e1] rounded cursor-pointer max-[900px]:text-['>Track Order</button>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}

export default MyOrders
