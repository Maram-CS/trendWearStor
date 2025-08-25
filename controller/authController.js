import jwt from "jsonwebtoken";
import { config } from "dotenv";
import userModel from "../Model/User.js";

config();
const password = process.env.PASSWORD || "USER_TOKEN ";
const createToken = (id) => {
    return jwt.sign({id},password,{expiresIn : "3days"});
}

const loginUser = async (req,res,next) => {
    try {
       const  {email,password} = req.body;
       const User = await userModel.login(email,password);
       if(User){
           
            console.log({User});
            const token = createToken(User._id);
            res.cookie("token",token,{httpOnly : true, maxAge : 3 * 24 * 60 * 60 * 1000 });// maxAge is in milliseconds
             res.render("auth/home");
        }else {
            res.status(400).json({message:"we have a error somewhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}

export {loginUser};