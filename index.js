import userRoute from "./router/userRouter.js";
import {config} from "dotenv";
import express from "express";
import {join} from "path";
import userDB from "./config/userConfig.js";
import productModel from "./Model/productModel.js";
import cartModel from "./Model/cartModel.js";
import indexRouter from "./router/indexRouter.js";
import cookieParser from "cookie-parser";
import requiredAuth from "./midalware/authMidalware.js";  
import productRouter from "./router/productRouter.js";  
import cart from "./router/cartRouter.js";
config();
userDB(process.env.NAME_DB || "USERS_DB");// config tsra mara wa7da brk bah nt7asl 3la db faha collections yaser
const Port = process.env.PORT || 3005;
const dirname = import.meta.dirname;
const index = express();
index.use(express.json());
index.use(express.urlencoded({extended : true}));

index.set("view engine","ejs");
index.set("views", join(dirname, "/views"));
index.use(express.static(join(dirname, "/public")));
index.use(cookieParser());

index.use("/index",indexRouter);
index.use("/api/user",userRoute);
index.use("/api/product",productRouter);
index.use("/api/cart",cart);




index.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});



