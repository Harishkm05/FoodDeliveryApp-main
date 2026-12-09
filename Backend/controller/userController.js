import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from 'validator'
import userModel from '../models/userModel.js';

const createToken = (id)=>{
    return jwt.sign({id},process.env.JWT_SECRET);
}
export const loginUser = async(req,res)=>{
   const {email,password} = req.body;
   try{
    const user = await userModel.findOne({email});
    if(!user){
        return res.json({success:false,message:"user doesn't exist"});
    }
    const isMatch = await bcrypt.compare(password,user.password);

    if(!isMatch){
        return res.json({success:false,message:"invalid Credentials"});
    }
      const token = createToken(user._id);
   res.json({success:true,token})
   }
   catch(err){
    console.log(err);
    res.json({success:false,message:"error in login"});
   }
}

export const registerUser = async(req,res)=>{
const {name,email,password} = req.body;
try{
    const exists = await userModel.findOne({email});
    // cheking if user exists or not
    if(exists){
        return res.json({success:false,message:"user already exists!"});
    }
    // validating emial format & strong password

    if(!validator.isEmail(email)){
        return res.json({success:false,message:"Please enter a valid email"});
    }
    if(password.length<8){
        return res.json({success:false,message:"Please enter a strong password"});
    }
    // to hash the password
   const salt = await bcrypt.genSalt(10);
   const hashedPassword = await bcrypt.hash(password,salt);

   const newUser = new userModel({
    name:name,
    email:email,
    password:hashedPassword
   })
   const user = await newUser.save();
   const token = createToken(user._id);
   res.json({success:true,token})
    
}catch(err){
console.log(err);
res.json({success:false,message:"error in Registration"});
}
}
