import userDB from "../config/userConfig.js";
import userModel from "../Model/User.js";
import {config} from "dotenv";
config();
userDB(process.env.NAME_DB || "USERS_DB");  

const register = async (req,res,next) => {
    try {
        const user = new userModel(req.body);
        const newUser = await user.save();
        if(newUser) {
            res.render("auth/login");
           // res.status(200).json(newUser);
           // res.render("auth/home");
        }else {
            const message = {message:"we have a error somewhere"};
            return res.status(400).json(message);// next matmchich m3a res 
        }
        //next();
    }catch(err) {
        console.error(err);
    }
}

export {register};