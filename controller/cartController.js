import cartModel from "../Model/cartModel.js";

const addCart = async (req,res,next) => {
    try {
        const cart = new cartModel(req.body);
        const newCart = await cart.save();
        const total = await cart.getTotalPrice();
        console.log(total);
        if(newCart) {
            res.status(200).json({newCart,total});
        } else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();
    }catch (err) {
        console.error(err);
    }
}

const getAllCarts = async (req,res,next) => {
    try {
        const cart = await cartModel.find({});
        if(cart) {
            res.status(200).json(cart);
        }else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}

const getCart = async (req,res,next) => {
    try {
        const cart = await cartModel.findById(req.params.id);
        if(cart) {
            res.status(200).json(cart);
        }else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}

const deleteProduct = async (req,res,next) => {
    try {
        const cart = await cartModel.findByIdAndDelete(req.params.id);
        if(cart) {
            res.status(200).json(cart);
        }else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
} 

const deleteProductFromCart = async (req,res,next) => {
    try {
        const cart = await cartModel.findByIdAndUpdate(req.params.cartId,
            {$pull : {products : {productId : req.params.productId}}},
            {new : true}
            );  
        if(cart) {
            res.status(200).json({message:"product removed"},cart);
        }else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}



export {addCart,getAllCarts,getCart,deleteProduct,deleteProductFromCart};