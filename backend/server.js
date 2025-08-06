import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodroute.js"
import 'dotenv/config.js'
import userRouter from "./routes/userRoute.js"; 
import cardRouter from "./routes/cardRoute.js"
import orderRoute from "./routes/orderRoute.js"


// app config
const app = express()
const port = 4000

// middlewares
app.use(express.json())
// using this middlewares wheneverr we get request from frontend to backend
// that will be passed using this json.

// db connection
connectDB();

app.use(cors()) 
// using this we can access backend from any frontend

// api endpoints
app.use("/api/food",foodRouter);
app.use("/images", express.static('uploads'));
app.use("/api/user",userRouter);
app.use("/api/cart",cardRouter);
app.use("/api/order",orderRoute);

// get method is an HTTP  method using which we get the data from server
app.get("/",(req,res) =>{
    res.send("api working ")
})

// run the express server
app.listen(port,()=>{
    console.log(`Server started on http://localhost:${port}`)
})
 