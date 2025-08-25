import mongoose, {Schema,model} from "mongoose";

const cartSchema = new Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,// ada yjibli l user eli id ta3ou ada yjib object kamlll 
        ref : "userModel",// ref lazem ykoun nafsou ism model ta3i
        required : true,
    },
    products : [
        {
        productId : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "productModel",
            required : true,
        },
        quantity : {
            type :Number,
            required : true,
            min : 1,
        }
    }
    ]},
    {timestamps : true}
    );


cartSchema.methods.getTotalPrice = async function () {
    try {
        const cart = this;
        await cart.populate("products.productId");// tjib obj 
        let total = 0;
        cart.products.forEach(item => {
            total += item.quantity * item.productId.price ;
        });
         return total;
    }catch(err) {
        console.error(err);
        return 0;
    }
    
}
    const cartModel = model("cartModel",cartSchema);
export default cartModel;