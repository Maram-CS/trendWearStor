import {addProduct,getAll,getProduct,getProductByName,changeProduct,deleteProduct,deleteProductByName} from "../controller/productController.js";
import { Router } from "express";

const productRouter = Router();
productRouter.post("/add",addProduct);
productRouter.get("/",getAll);
productRouter.get("/:id",getProduct);
productRouter.post("/name",getProductByName);
productRouter.put("/:id",changeProduct);
productRouter.delete("/:id",deleteProduct);
productRouter.post("/wantedName",deleteProductByName);

export default productRouter;