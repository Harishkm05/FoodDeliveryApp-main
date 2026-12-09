import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name : {type:String,
           required:true,
    },
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    },
    cartData:{
        type:Object,
        defualt:{}
    },
},{minimize:false});

const userModel = new mongoose.model("user",userSchema);
export default userModel;