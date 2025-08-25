import productModel from "../Model/productModel.js";

const addProduct = async (req,res,next) => {
    try {
        const product = new productModel(req.body);
        const productAdded = await product.save();
        if(productAdded) {
            res.status(200).json(productAdded);
        }else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}

const getAll = async (req,res,next) => {
    try {
        const product = await productModel.find({});
        if(product) {
            res.status(200).json(product)
        }else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}  

const getProduct = async (req,res,next) => {
    try {
        const product = await productModel.findById(req.params.id);
        if(product) {
            res.status(200).json(product);
        }else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}

const getProductByName = async (req,res,next) => {
    try {
        const {name} = req.body;
        const product = await productModel.findOne({name});
         if(product) {
            res.status(200).json(product);
        }else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();
    }catch(err) {
        console.error(err);
    }
}

const changeProduct = async (req,res,next) => {
    try {
        const product = await productModel.findByIdAndUpdate(req.params.id,req.body);
         if(product) {
            res.status(200).json(product);
        }else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();

    }catch (err) {
        console.error(err);
    }
}

const deleteProduct = async (req,res,next) => {
    try {
        const product = await productModel.findByIdAndDelete(req.params.id);
         if(product) {
            res.status(200).json(product);
        }else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();
    }catch (err) {
        console.error(err);
    }
}

const deleteProductByName = async (req,res,next) => {
    try {
        const {name} = req.body;
        const product = await productModel.findOneAndDelete({name});
         if(product) {
            res.status(200).json(product);
        }else {
            res.status(400).json({message:"we have an error somewhere"});
        }
        next();
    }catch (err) {
        console.error(err);
    }
}

export {addProduct,getAll,getProduct,getProductByName,changeProduct,deleteProduct,deleteProductByName};



