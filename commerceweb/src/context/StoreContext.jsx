import { createContext, useEffect, useState } from "react"; 
import { food_list } from "../assets/assets";
import axios from "axios";
// import axios from "axios";  

/*
    food_list is not hardcoded
It’s coming from the global app state (shared data)
You are using React Context (StoreContext) to access and share data across components
🔍 Why use context for food_list?
Because food_list might be:
Fetched from an API
Updated when users interact (e.g. add to cart, filter items)
Shared across many components
React Context lets you:
Store it once globally in a StoreContext.Provider
Access it anywhere using useContext(StoreContext)
*/ 
export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {
    const url = "http://localhost:4000";
    const [token,setToken] = useState("");
    const [cartItems, setCartItems] = useState({});
    //const [food_list, setFoodList] = useState([]);

    // cartItems conatins the key value of cartItems  "item1_id": 2,
    const addToCart = async (itemId) => {
        if(!cartItems[itemId]){
            // if item is not in cart, add it with quantity 1
            setCartItems((prev)=>({...prev,[itemId] : 1}))
            // hum ne yaha ..prev isliye liya hai taki all other items in cart untouched jinko previouly slect kiya hai
        }else{
            // if item already in cart, increase its quantity by 1
            setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
        }
        console.log(itemId);
        if(token){
            await axios.post(url + "/api/cart/add",{itemId},{headers:{token}})
        }
    }
    const removeFromCart = async (itemId) => {
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
        if(token){
            await axios.post(url + "/api/cart/remove", {itemId}, {headers:{token}});
        }
    }

    const loadCartData = async (token) =>{
        const response = await axios.post(url + "/api/cart/get",{},{headers:{token}});
        setCartItems(response.data.cartData);
    }

    const getTotalCartAmount = () => {
        let totalAmount = 0; 
        for(const item in cartItems){
            if(cartItems[item] > 0){
                let itemInfo = food_list.find((product) => product._id ===item);
                // here for each item in cartitem food_list search each product in it  
                // here (product) which is represent is representing each item in food_list
                // product is a temporary name we give to each item in the array food_list while looping over it.
                totalAmount += itemInfo.price * cartItems[item];
            }
        }
        return totalAmount;
    }
    // when taking data from bakcend 6 : 52
    // const fetchFoodList = async () => {
    //     // we created food list api using get method thats why we are using get method 
    //     const response = await axios.get(url + "/api/food/list");
    //     setFoodList(response.data.data);
    // }
       
    useEffect(() =>{
        // async function loadData(){
        //     await fetchFoodList();
            if(localStorage.getItem("token")){ // if this is there
                setToken(localStorage.getItem("token")); 
                loadCartData(localStorage.getItem("token"));
            }
        // }
        // loadData();
    },[])

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken
    }
    return (
        <StoreContext.Provider value={contextValue} >
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;