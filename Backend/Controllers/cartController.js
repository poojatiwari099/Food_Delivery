import userModels from "../models/userModels.js";

// Add items to user cart
const addToCart = async (req, res) => {
  try {
    let userData = await userModels.findById(req.user.id);

    let cartData = userData.cartData || {};

    if (!cartData[req.body.itemId]) {
      cartData[req.body.itemId] = 1;
    } else {
      cartData[req.body.itemId] += 1;
    }

    await userModels.findByIdAndUpdate(req.user.id, { cartData });

    res.status(200).send({ message: "Item added to cart successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};

// Remove items
const removeFromCart = async (req, res) => {
  try {
    let userData = await userModels.findById(req.user.id);

    let cartData = userData.cartData || {};

    if (cartData[req.body.itemId] > 0) {
      cartData[req.body.itemId] -= 1;
    }

    await userModels.findByIdAndUpdate(req.user.id, { cartData });

    res.status(200).send({ message: "Item removed successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};

// Get cart
const getCart = async (req, res) => {
  try {
    let userData = await userModels.findById(req.user.id);

    let cartData = userData.cartData || {};

    res.status(200).send({ success: true, cartData });

  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};

export { addToCart, removeFromCart, getCart };