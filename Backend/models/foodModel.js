import mongoose from "mongoose";
const schema = mongoose.Schema;
const foodSchema = new schema({
   name:{
    type:String,
    required:true
   },
   description:{
    type:String,
    required:true
   },
   price:{
    type:Number,
    required:true
   },
   image:{
    type:String,
    required:true
   },
   category:{type:String,
    required:true
   }
})

const foodModel = mongoose.model.Food || mongoose.model("Food",foodSchema);
export default foodModel;