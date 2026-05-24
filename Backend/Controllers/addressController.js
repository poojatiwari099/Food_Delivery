import addressModel from "../models/addressModel.js";

const addAddress = async (req, res) => {
    try {
        const { label, street, city, pincode, isDefault } = req.body;
        const userId = req.user.id;

        if (isDefault) {
            await addressModel.updateMany({ userId }, { isDefault: false });
        }

        const newAddress = new addressModel({
            userId,
            label,
            street,
            city,
            pincode,
            isDefault
        });

        await newAddress.save();
        res.send({ success: true, message: "Address added successfully" });
    } catch (error) {
        console.log(error);
        res.send({ success: false, message: "Error adding address" });
    }
}

const getAddresses = async (req, res) => {
    try {
        const userId = req.params.userId;
        const addresses = await addressModel.find({ userId });
        res.send({ success: true, addresses });
    } catch (error) {
        console.log(error);
        res.send({ success: false, message: "Error fetching addresses" });
    }
}

const updateAddress = async (req, res) => {
    try {
        const { label, street, city, pincode, isDefault } = req.body;
        const addressId = req.params.id;
        const userId = req.user.id;

        if (isDefault) {
            await addressModel.updateMany({ userId }, { isDefault: false });
        }

        await addressModel.findByIdAndUpdate(addressId, {
            label,
            street,
            city,
            pincode,
            isDefault
        });

        res.send({ success: true, message: "Address updated successfully" });
    } catch (error) {
        console.log(error);
        res.send({ success: false, message: "Error updating address" });
    }
}

const deleteAddress = async (req, res) => {
    try {
        const addressId = req.params.id;
        await addressModel.findByIdAndDelete(addressId);
        res.send({ success: true, message: "Address deleted successfully" });
    } catch (error) {
        console.log(error);
        res.send({ success: false, message: "Error deleting address" });
    }
}

export { addAddress, getAddresses, updateAddress, deleteAddress };
