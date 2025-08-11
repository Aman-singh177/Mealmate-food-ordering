import React, { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({category}) => {
    const {food_list} = useContext(StoreContext);
  return (
    <div className='food-display mt-[30px]'>
        <h2 className='text-[26px] font-semibold'>Top dishes near you </h2>
        <div className="food-display-list  grid mt-[30px] gap-7 
                grid-cols-[repeat(auto-fill,minmax(240px,1fr))]">
            {
            //What if you want to show food items on another page? Like "Top Picks", "Offers", or "Favorites"?
                //✅ You can now just reuse <FoodItem /> everywhere, without duplicating UI code.
                food_list.map((item,index) => {
                  if(category==="All" || category === item.category){
                    return <FoodItem key={index} id={item._id} name={item.name} description={item.description} 
                                    price={item.price} image={item.image} />
                  }
                })
            }      
        </div>
    </div>
  )
}

export default FoodDisplay
