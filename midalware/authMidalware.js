import jwt from "jsonwebtoken";
import {config} from "dotenv";

config();
const password = process.env.PASSWORD || "USER_TOKEN";
const requiredAuth = (req,res,next) => {
    const token = req.cookies.token;// req.cookies.nameOfCookie
    if(!token) {res.status(400).json({message:"there is not any token"})};
    try {
        const decoded = jwt.verify(token,password);
        req.id = decoded.id;
        next();
    }catch(err) {
        console.error(err);
    }
}

export default requiredAuth;