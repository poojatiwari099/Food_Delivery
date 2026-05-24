import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});

  const url = "http://localhost:5000"

  const [food_list, setFoodlist] = useState([])
  const [search, setSearch] = useState("");
  const [token,setToken] = useState("");
  const [userData, setUserData] = useState(null);
  const [category, setCategory] = useState("All");



  const addToCart = async (itemId, size = "small", toppings = []) => {
    const cartKey = `${itemId}_${size}_${toppings.sort().join(",")}`;
    
    setCartItems((prev) => {
      const currentItem = prev[cartKey];
      let newQty;
      
      if (typeof currentItem === 'object' && currentItem !== null) {
        newQty = (currentItem.quantity || 0) + 1;
      } else {
        newQty = (currentItem || 0) + 1;
      }

      return {
        ...prev,
        [cartKey]: {
          itemId,
          size,
          toppings,
          quantity: newQty
        }
      };
    });

    if (token) {
      await axios.post(url + "/api/cart/add", { itemId, size, toppings }, { headers: { token } });
    }
  };

  const removeFromCart = async (cartKey) => {
    setCartItems((prev) => {
      const currentItem = prev[cartKey];
      if (!currentItem) return prev;
      
      let newQty;
      if (typeof currentItem === 'object' && currentItem !== null) {
        newQty = (currentItem.quantity || 0) - 1;
      } else {
        newQty = currentItem - 1;
      }

      if (newQty <= 0) {
        const { [cartKey]: _, ...rest } = prev;
        return rest;
      }

      if (typeof currentItem === 'object' && currentItem !== null) {
        return {
          ...prev,
          [cartKey]: { ...currentItem, quantity: newQty }
        };
      } else {
        return {
          ...prev,
          [cartKey]: newQty
        };
      }
    });

    if (token) {
      const itemId = typeof cartKey === 'string' && cartKey.includes('_') ? cartKey.split("_")[0] : cartKey;
      await axios.post(url + "/api/cart/remove", { itemId }, { headers: { token } });
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const key in cartItems) {
      const item = cartItems[key];
      const quantity = typeof item === 'object' ? item.quantity : item;
      
      if (quantity > 0) {
        const itemId = typeof item === 'object' ? item.itemId : key;
        const itemInfo = food_list.find((product) => product._id === itemId);
        
        if (itemInfo) {
          const size = typeof item === 'object' ? item.size : "small";
          const toppings = typeof item === 'object' ? item.toppings : [];
          
          const sizePrice = itemInfo.sizes ? (itemInfo.sizes[size] || itemInfo.price) : itemInfo.price;
          const toppingsPrice = toppings ? toppings.length * 10 : 0;
          totalAmount += (sizePrice + toppingsPrice) * quantity;
        }
      }
    }
    return totalAmount;
  };

  const getCartCount = () => {
    let count = 0;
    for (const key in cartItems) {
      const item = cartItems[key];
      count += (typeof item === 'object' ? item.quantity : item) || 0;
    }
    return count;
  };

  const fetchFoodList = async () => {
    const response = await axios.get(url + "/api/food/list");
    setFoodlist(response.data.data);
  };

  const loadCartItems = async (token) => {
    const response = await axios.get(url + "/api/cart/get", { headers: { token } });
    // Assuming backend returns advanced cart data, if not, fallback to simple mapping
    setCartItems(response.data.cartData || {});
  };

  const fetchUserData = async (token) => {
    try {
      const response = await axios.get(url + "/api/user/profile", { headers: { token } });
      if (response.data.success) {
        setUserData(response.data.user);
      }
    } catch (error) {
      console.error("Error fetching user data", error);
    }
  };

  useEffect(() => {
    async function loadData() {
      await fetchFoodList();
      if (localStorage.getItem("token")) {
        setToken(localStorage.getItem("token"));
        await loadCartItems(localStorage.getItem("token"));
        await fetchUserData(localStorage.getItem("token"));
      }
    }
    loadData();
  }, []);

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getCartCount,
    url,
    token,
    setToken,
    search,
    setSearch,
    userData,
    setUserData,
    fetchUserData,
    category,
    setCategory
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
