import bcrypt from "bcrypt";
import {Schema,model} from "mongoose";

const userSchema  = new Schema({
    email: {
        type: String,
        required : true,
    },
    password : {
        type : String,
        required : true,
    },
    userName : {
        type : String,
        required : true,
    },
    role : {
        type : String,
        required : true,
    }
},{
    timestamps : true,
});

userSchema.pre("save", function(next) {
    const user = this;
    if(!user.isModified("password")) {return next();}
         bcrypt.genSalt(10,(err,salt) => {
        if(err){
            next();
        }
         bcrypt.hash(user.password,salt,(err,hash) => {
            if(err) { next();}
            user.password = hash;
            next();
        });
    });
});

userSchema.statics.login = async function (email,password) {
    const user = await this.findOne({email});
    if(user){
        const isUser = await bcrypt.compare(password,user.password);
        if(isUser){
            console.log(`${user.userName} is logged in`);
            return user;
        }else {
            throw Error("password is not correct");
            
        }
        next();
    }else {
        throw Error(`we have a mistake somewhere`);
        
    }
    next();
}

    const userModel = model("userModel",userSchema);
export default userModel;