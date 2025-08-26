import {addCart,getAllCarts,getCart,deleteProduct,deleteProductFromCart} from "../controller/cartController.js";
import { Router } from "express";

const cart = Router();

cart.post("/add",addCart);
cart.get ("/",getAllCarts);
cart.get("/:id",getCart);
cart.delete("/cart/:cartId/product/:productId",deleteProductFromCart);
cart.delete("/:id",deleteProduct);


export default cart;