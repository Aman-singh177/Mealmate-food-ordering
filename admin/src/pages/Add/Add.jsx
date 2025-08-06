import React, {  useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify';

const Add = ({url}) => {
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
      name : "",
      description : "",
      price : "",
      category : "Salad",
    })
    const onChangeHandler = (event) =>{
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({...data,[name] : value}));
    }
    // to make api call
    const onSubmitHandler = async (event) => {
        event.preventDefault();
        const formData = new FormData();
        formData.append("name",data.name);
        formData.append("description",data.description);
        formData.append("price",Number(data.price));
        formData.append("category",data.category);
        formData.append("image",image);   
        const response = await axios.post(`${url}/api/food/add`,formData);
        if(response.data.success){
          setData({
              name : "",
              description : "",
              price : "",
              category : "Salad" 
          })
          setImage(false) 
          toast.success(response.data.message) // which we add in backend
         }
        else{
          toast.error(response.data.message) 
        }
    }
    useEffect(()=>{
      console.log(data);
    },[data])
  return (
    <div className="add w-[70%] ml-[max(5vw,25px)] mt-[56px] text-[19px] text-[#6d6d6d]">
        <form className="flex-col" onSubmit={onSubmitHandler}>
            <div className="add-img-upload w-[120px]">
                <p>Upload Image</p>
                <label htmlFor='image'>
                    <img src={image? URL.createObjectURL(image): assets.upload_area} alt=''/>
                </label>
                <input onChange={(e)=>setImage(e.target.files[0])} type='file' id="image" hidden required/>
            </div>
            <div className="add-product-name flex-col w-[max(40%,280px)] ">
              <p>Product name</p>
              <input onChange={onChangeHandler} value={data.name} type='text' name='name' placeholder='Type here' className='p-[10px]' />
            </div> 
            <div className="add-product-description flex-col w-[max(40%,280px)] ">
              <p>Product description</p>
              <textarea onChange={onChangeHandler} value={data.description} name="description" rows="6" placeholder="Write content here" className='p-[10px]' required></textarea>
            </div>
            <div className="add-category-price flex gap-[30px]">
              <div className="add-category flex-col">
                <p>Product category</p>
                <select onChange={onChangeHandler} value={data.category} name='category' className='max-w-[120px] p-[10px]'>
                  <option value="Salad">Salad</option>
                  <option value="Rolls">Rolls</option>
                  <option value="Deserts">Deserts</option>
                  <option value="Pure veg">Pure veg</option>
                  <option value="Pasta">Pasta</option>
                  <option value="Noodles">Noodles</option>
                </select>
              </div>
              <div className="add-price flex-col"> 
                <p>Product price</p>
                <input onChange={onChangeHandler} value={data.price} type='Number' name='price' placeholder='$20' className='max-w-[120px] p-[10px] border border-[grey]' />
              </div>
            </div>
            <button type='submit' className='add-btn max-w-[120px] p-[10px] bg-[black] text-[white] '>Add</button>
        </form>
    </div>
  )
}

export default Add
