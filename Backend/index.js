import "dotenv/config.js";
import express from "express" ;
import dbconnection from "./config/db.js";

const app = express();
const port = 3000;


await dbconnection();
app.listen(port,()=>{
  console.log(`Running on port ${port}`);
})