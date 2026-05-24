import contactModel from "../models/contactModel.js";

const submitContactForm = async (req, res) => {
    try {
        const { name, email, message } = req.body;
        
        if (!name || !email || !message) {
            return res.send({ success: false, message: "Please fill all fields" });
        }

        const newMessage = new contactModel({ name, email, message });
        await newMessage.save();

        res.send({ success: true, message: "Message sent successfully!" });
    } catch (error) {
        console.log(error);
        res.send({ success: false, message: "Error in sending message" });
    }
};

export { submitContactForm };
