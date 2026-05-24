import wishlistModel from "../models/wishlistModel.js";
import userModel from "../models/userModels.js";

// Add item to wishlist
const addToWishlist = async (req, res) => {
    try {
        const { userId, productId, name, price, image, description } = req.body;
        
        // Check if already in wishlist
        const exists = await wishlistModel.findOne({ userId, productId });
        if (exists) {
            return res.json({ success: false, message: "Already in wishlist" });
        }

        const newItem = new wishlistModel({
            userId,
            productId,
            name,
            price,
            image,
            description
        });

        await newItem.save();
        res.json({ success: true, message: "Added to wishlist" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error adding to wishlist" });
    }
};

// Remove item from wishlist
const removeFromWishlist = async (req, res) => {
    try {
        const { userId, productId } = req.body;
        await wishlistModel.findOneAndDelete({ userId, productId });
        res.json({ success: true, message: "Removed from wishlist" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error removing from wishlist" });
    }
};

// Get user wishlist
const getWishlist = async (req, res) => {
    try {
        const { userId } = req.body;
        const wishlist = await wishlistModel.find({ userId });
        res.json({ success: true, data: wishlist });
    } catch (error) {

        console.log(error);
        res.json({ success: false, message: "Error fetching wishlist" });
    }
};

export { addToWishlist, removeFromWishlist, getWishlist };
