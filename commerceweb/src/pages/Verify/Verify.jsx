import React, { useContext, useEffect } from 'react'
import {useNavigate, useSearchParams} from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext';
import axios from "axios";

const Verify = () => {

    const [searchParams,setSearchParams] = useSearchParams();
    const success = searchParams.get("success");
    const orderId = searchParams.get("orderId");
    const navigate = useNavigate();

    console.log(success,orderId);
    const {url} = useContext(StoreContext);

    const verifyPayment = async () => {
      const response = await axios.post(url+"/api/order/verify",{success,orderId});
      if(response.data.success){   // when we hit this api we will navigate the user to differnt route
        navigate("/myorders");
      }
      else{
        navigate("/");
      }
    }
    useEffect(() => {
      verifyPayment();
    },[])

  return (
    <div className='verify min-h-[60vh] grid '>
        <div className='spinner w-[100px] h-[100px] place-self-center border-[5px] 
            border-[#bdbdbd] border-t-[tomato] rounded-full animate-spin duration-1000' >
                      
        </div>
    </div>
  )
}

export default Verify
