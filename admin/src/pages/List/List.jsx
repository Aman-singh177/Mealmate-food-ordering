import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

const List = ({url}) => { 
    const [list,setList] = useState([]);

    const fetchList = async () => {
      const response = await axios.get(`${url}/api/food/list`);
      console.log(response.data);
      if(response.data.success){
        setList(response.data.data);
      }
      else{
        toast.error("Error");
      }
    }

    const removeitem = async (foodId) => {
      // post becuase in backend we created using post 
      const response = await axios.post(`${url}/api/food/remove`,{id:foodId});
      await fetchList();
      if(response.data.success){
        toast.success(response.data.message);
      }
      else{
        toast.error("Error ");
      }
    }

    useEffect(() => {
      fetchList();  // when componete loaded this function will be executed once
    },[])

  return (
    <div className='mt-[50px] ml-[120px]'>
      <p>All Food List</p>
      <div>
        <div className='bg-[#f9f9f9] grid  grid-cols-[0.5fr_2fr_1fr_1fr_0.5fr] items-center gap-[10px] px-[15px] 
        py-[12px] border-[1.5px] text-[20px] max-[600px]:grid-cols-[1fr_3fr_1fr] max-[600px]:gap-[15px] '> 
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {
          list.map((item,index) =>{
            return (
              <div key={index} className='grid  grid-cols-[0.5fr_2fr_1fr_1fr_0.5fr] items-center gap-[30px] px-[15px] py-[12px] 
              border-[1.5px] text-[20px] max-[600px]:grid-cols-[1fr_3fr_1fr] ' >
                <img src={`${url}/images/`+item.image} alt='' className='w-[100px]' />
                <p>{item.name}</p>
                <p>{item.category}</p> 
                <p>${item.price}</p>
                <p onClick={()=>removeitem(item._id)} className='cursor-pointer'>X</p> 
              </div>  
            )
          })
        }
      </div>
    </div>
  )
}

export default List
