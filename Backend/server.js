import "dotenv/config.js";

import dbconnection from "./config/db.js"
import cors from "cors";
import express from "express";
import http from "http";
import { Server } from "socket.io";
import foodRouter from "./Routes/foodRoute.js";
import userRouter from "./Routes/userRoute.js";
import cartRoute from "./Routes/cartRoute.js";
import orderRoute from "./Routes/orderRoute.js";
import contactRouter from "./Routes/contactRoute.js";
import wishlistRouter from "./Routes/wishlistRoute.js";
import addressRouter from "./Routes/addressRoute.js";
import adminRouter from "./Routes/adminRoute.js";
import notificationRouter from "./Routes/notificationRoute.js";


const app = express();
const port = 5000;


app.use(express.json())
app.use(cors())

// Socket.IO Server Setup
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Bind io to Express app instance
app.set("io", io);

io.on("connection", (socket) => {
  console.log(`Socket client connected: ${socket.id}`);
  
  socket.on("disconnect", () => {
    console.log(`Socket client disconnected: ${socket.id}`);
  });
});

dbconnection()


//api endpoints
app.use("/api/food",foodRouter)
app.use("/images",express.static("uploads"))
app.use("/api/user",userRouter)
app.use("/api/cart",cartRoute)
app.use("/api/order",orderRoute)
app.use("/api/contact", contactRouter)
app.use("/api/wishlist", wishlistRouter)
app.use("/api/address", addressRouter)
app.use("/api/admin", adminRouter)
app.use("/api/notifications", notificationRouter)


app.get("/geet",(req,res)=>{
  res.send("this my localhoat");
})

 

server.listen(port,()=>{
  console.log(`Running on port ${port} with Socket.IO support`);
})