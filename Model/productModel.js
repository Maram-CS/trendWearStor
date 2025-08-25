import {Schema,model} from "mongoose";

const productSchema = new Schema({
    name : {
        type : String,
        required : true,
    },
    price : {
        type : Number,
        required : true,
    },
    description : {
        type : String,
        required : true,
    },
    quantity : {
        type : Number,
        required : true,
    },
    category : {
        type : String,
        required : true,
    },

});

const productModel = model("productModel",productSchema);

export default productModel;