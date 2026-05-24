import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { StoreContext } from "./storeContext";
import { toast } from "react-toastify";

export const WishlistContext = createContext(null);


const WishlistContextProvider = (props) => {
    const [wishlistItems, setWishlistItems] = useState([]);
    const { url, token } = useContext(StoreContext);

    const addToWishlist = async (product) => {
        // Optimistic UI update
        if (wishlistItems.find(item => item.productId === product._id)) return;
        
        const newWishlistItem = {
            productId: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            description: product.description
        };

        setWishlistItems((prev) => [...prev, newWishlistItem]);
        toast.success("Added to wishlist!");

        if (token) {

            try {
                await axios.post(url + "/api/wishlist/add", newWishlistItem, { headers: { token } });
            } catch (error) {
                console.error("Error adding to wishlist:", error);
            }
        }
    };

    const removeFromWishlist = async (productId) => {
        setWishlistItems((prev) => prev.filter((item) => item.productId !== productId));
        toast.info("Removed from wishlist");

        if (token) {

            try {
                await axios.post(url + "/api/wishlist/remove", { productId }, { headers: { token } });
            } catch (error) {
                console.error("Error removing from wishlist:", error);
            }
        }
    };

    const isInWishlist = (productId) => {
        return wishlistItems.some((item) => item.productId === productId);
    };

    const loadWishlistData = async () => {
        if (token) {
            try {
                // The backend uses authMiddleware to get userId from token
                const response = await axios.get(url + "/api/wishlist/get", { headers: { token } });

                if (response.data.success) {
                    setWishlistItems(response.data.data);
                }
            } catch (error) {
                console.error("Error loading wishlist:", error);
            }
        }
    };

    useEffect(() => {
        if (token) {
            loadWishlistData();
        }
    }, [token, url]);


    useEffect(() => {
        const storedWishlist = localStorage.getItem("wishlist");
        if (storedWishlist) {
            setWishlistItems(JSON.parse(storedWishlist));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
    }, [wishlistItems]);

    const contextValue = {
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        loadWishlistData
    };

    return (
        <WishlistContext.Provider value={contextValue}>
            {props.children}
        </WishlistContext.Provider>
    );
};

export default WishlistContextProvider;
