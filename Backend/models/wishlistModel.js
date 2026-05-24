import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    productId: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    description: { type: String }
}, { timestamps: true });

const wishlistModel = mongoose.models.wishlist || mongoose.model("wishlist", wishlistSchema);

export default wishlistModel;
