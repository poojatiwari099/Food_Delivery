import "dotenv/config.js";

import dbconnection from "./config/db.js"


// import cors from "cors";
import express from "express";
// import foodRouter from "./Routes/foodRoute.js";


const app = express();
const port = 3000;


app.use(express.json())
// app.use(cors())

//db connection 


//api endpoints
// app.use("/api/food",foodRouter)
// app.use("/images",express.static("uploads"))

app.get("/geet",(req,res)=>{
  res.send("this my localhoat");
})

 
await dbconnection();
app.listen(port,()=>{
  console.log(`Running on port ${port}`);
})