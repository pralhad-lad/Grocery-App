import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {useNavigate} from 'react-router-dom';
import { dummyProducts } from  '../assets/assets';
import axios from 'axios';

axios.defaults.withCredentials = true; //cookies also to aoi request
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;
//this backend url set as default baseURL for any api call made throuh this axios

export const AppContext = createContext();

//provider function
export const AppContextProvider = ({children})=>{

    const currency = import.meta.env.VITE_CURRENCY;

    const navigate = useNavigate();
    const [user, SetUser] = useState(null)
    // jar user already login asel tr state true honar so menu madhe my orders section he display honar
    const [isSeller, SetIsSeller] = useState(false)
    const [showUserLogin, setShowUserLogin] = useState(false)
    const [products, setProducts] = useState([])
    const [cartItems, setCartItems] = useState({})
    const [searchQuery, setSearchQuery] = useState({})

    //fetch seller status 
    const fetchSeller = async ()=>{
        try {
            const {data} = await axios.get('/api/seller/is-auth');
            if(data.success){
                SetIsSeller(true)
            } else{
                SetIsSeller(false)
            }
        } catch (error) {
            SetIsSeller(false)
        }
    }

    //fetch User auth status, user data also the cart items
    const fetchUser = async ()=>{
        try {
            const {data} = await axios.get('/api/user/is-auth');
            if(data.success){
                SetUser(data.user)
                setCartItems(data.user.cartItems)
            }
        } catch (error) {
            SetUser(null)
        }
    }


    //fetch all product
    const fetchProducts = async()=>{
        // setProducts(dummyProducts);
        try {
            const { data } = await axios.get('/api/product/list');

            if(data.success){
                setProducts(data.products)
            } else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    //fetch all product and update the data in cart
    const addToCart = (itemId)=>{
        let CartData = structuredClone(cartItems);

        if(CartData[itemId]){
            CartData[itemId] += 1;
        } else{
            CartData[itemId] = 1;
        } 
        setCartItems(CartData);
        toast.success("Added to Cart")
    }

    //update cart Item Quantity
    const updateCartItems = (itemId,Quantity)=>{
        let cartData = structuredClone(cartItems);
        cartData[itemId] = Quantity;
        setCartItems(cartData);
        toast.success("Cart Updated");
    }

    //Remove Product from cart
    const removeFromCart = (itemId)=>{
        let cartData = structuredClone(cartItems);
        if(cartData[itemId]){
            cartData[itemId] -= 1;
            if(cartData[itemId] === 0){
                delete cartData[itemId];
            }
        }
        toast.success("Removed From Cart")
        setCartItems(cartData)
    }

    useEffect(()=>{
        fetchSeller();
        fetchProducts();
        fetchUser()
    },[])



    //Total cart Items section
    const getCartCount = ()=>{
        let totalCount = 0;
        for(const item in cartItems){
            totalCount += cartItems[item]
        }
        return totalCount
    }

    //return total cart amount section
    const getCartAmount = ()=>{
        let totalAmount = 0;
        for(const items in cartItems){
            let itemInfo = products.find((product)=> product._id === items);
            if(cartItems[items] > 0){
                totalAmount += itemInfo.offerPrice * cartItems[items]
            }
        }
        return Math.floor(totalAmount * 100) / 100;
    }


    useEffect(()=>{
        const updateCart = async ()=>{
            try {
                const {data } = await axios.post('/api/cart/update',{cartItems})

                if(!data.success){
                    toast.error(data.message)
                }
            } catch (error) {
                toast.error(error.message)
            }
        }

        if(user){
           updateCart()
        }
    },[cartItems])

    const value = {navigate, user, SetUser, isSeller, SetIsSeller, showUserLogin, setShowUserLogin , products , currency ,addToCart, updateCartItems, removeFromCart, cartItems, setSearchQuery, searchQuery, getCartAmount, getCartCount, axios, fetchProducts, setCartItems}
    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}

export const useAppContext = ()=>{
    return useContext(AppContext)
}