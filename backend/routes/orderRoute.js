import express from "express"
import authMiddleware from "../middlewares/auth.js"
import { placeOrder } from "../controllers/orderControllers.js"

const orderRoute = express.Router();

orderRoute.post("/place",authMiddleware,placeOrder);

export default orderRoute