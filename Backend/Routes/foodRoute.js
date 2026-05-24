import express from "express"
import { addFood, listFood, removeFood, getFoodById, listFoodByCategory, addReview } from "../Controllers/foodController.js";
import adminAuthMiddleware from "../middleware/adminAuth.js";
import multer from "multer"

const foodRouter = express.Router(); 
const storage = multer.diskStorage({
    destination:"uploads",
    filename:(req,file,cb)=>{
        return cb(null,`${Date.now()}${file.originalname}`) 
    }
})
const upload = multer({storage:storage})

foodRouter.post("/add", adminAuthMiddleware, upload.single("image"), addFood)
foodRouter.get("/list", listFood) // Public (used by frontend)
foodRouter.post("/remove", adminAuthMiddleware, removeFood)
foodRouter.get("/:id", getFoodById)
foodRouter.get("/category", listFoodByCategory)
foodRouter.post("/review", addReview)

export default foodRouter ;