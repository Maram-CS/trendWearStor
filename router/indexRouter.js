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

export default indexRouter ;

