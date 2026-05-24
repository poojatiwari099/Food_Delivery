import foodModel from "../models/foodModels.js";
import fs from "fs";

// add food item
const addFood = async (req, res) => {
  try {
    let image_filename = `${req.file.filename}`;

    const food = new foodModel({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image: image_filename,
    });

    await food.save();

    res.send({ success: true, message: "Food Added Successfully" });
  } catch (error) {
    
      console.log("ERROR 👉", error);
    res.send({ success: false, message: "Error in adding food" });
  }
};


//all food list 

const listFood = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.send({ success: true, data: foods })

  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "error" })
  }
}

//remove food item
const removeFood = async (req, res) => {
  try {
    const food = await foodModel.findById(req.body.id);

    fs.unlink(`uploads/${food.image}`, () => { });

    await foodModel.findByIdAndDelete(req.body.id);
    res.send({ success: true, message: "Food Removed" })
    
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error" })
  }

}

const getFoodById = async (req, res) => {
  try {
    const food = await foodModel.findById(req.params.id);
    if (!food) {
      return res.status(404).send({ success: false, message: "Food not found" });
    }
    res.send({ success: true, data: food });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error fetching food details" });
  }
};

const listFoodByCategory = async (req, res) => {
  try {
    const category = req.query.category;
    const foods = await foodModel.find(category ? { category } : {});
    res.send({ success: true, data: foods });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error fetching food by category" });
  }
};

const addReview = async (req, res) => {
  try {
    const { productId, userName, rating, comment } = req.body;
    const food = await foodModel.findById(productId);
    
    if (!food) {
      return res.status(404).send({ success: false, message: "Food not found" });
    }

    const newReview = { userName, rating, comment };
    food.reviews.push(newReview);
    
    // Update average rating
    const totalRating = food.reviews.reduce((acc, rev) => acc + rev.rating, 0);
    food.ratings = totalRating / food.reviews.length;

    await food.save();
    res.send({ success: true, message: "Review added successfully", data: food });
  } catch (error) {
    console.log(error);
    res.send({ success: false, message: "Error adding review" });
  }
};

export { addFood, listFood, removeFood, getFoodById, listFoodByCategory, addReview };