import {Router} from "express";

const indexRouter = Router ();

indexRouter.get("/home",(req,res) => {
    res.render("auth/home");
});

indexRouter.get("/login",(req,res) => {
    res.render("auth/login");
});
indexRouter.get("/register",(req,res) => {
    res.render("auth/createAcount");
});
indexRouter.get("/cart",(req,res) => {
     res.render("auth/cart.ejs");
})
indexRouter.get("/productNb1",(req,res) => {
    res.render("auth/product-nb1.ejs");
})

export default indexRouter ;

