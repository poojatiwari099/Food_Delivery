import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    sizes: {
        small: { type: Number, default: 0 },
        medium: { type: Number, default: 0 },
        large: { type: Number, default: 0 }
    },
    ratings: {
        type: Number,
        default: 0
    },
    reviews: [{
        userName: String,
        rating: Number,
        comment: String,
        date: { type: Date, default: Date.now }
    }]
})
const foodModel = mongoose.model("food", foodSchema)
export default foodModel;