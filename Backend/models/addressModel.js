import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true
    },
    label: {
        type: String,
        required: true // e.g. Home, Office
    },
    street: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    pincode: {
        type: String,
        required: true
    },
    isDefault: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const addressModel = mongoose.models.address || mongoose.model("address", addressSchema);
export default addressModel;
