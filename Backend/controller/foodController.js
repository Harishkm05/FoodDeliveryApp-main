import foodModel from "../models/foodModel.js";
import fs from 'fs';

//add food item

export const addFood = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ 
            success: false,
            message: "Image not uploaded"
        });
    }

    let image_filename = req.file.filename;

    const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename,
    });

    try {
        await food.save();
      
        res.json({ success: true, message: "Food added" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Food not added" });
    }

};
 // to print all list 
     export const getList = async(req,res)=>{
        try{
            const foodlist = await foodModel.find({});
        res.json({success:true,data:foodlist});
        }
        catch(error){
            res.json({success:false,message:"no data present"});
        }
      
     }

     export const removeList = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id);

        // Delete image safely
        fs.unlink(`uploads/${food.image}`, (err) => {
            if (err) {
                console.log("Image delete error:", err.message);
            }
        });

        await foodModel.findByIdAndDelete(req.body.id);

        res.json({
            success: true,
            message: "Food removed successfully"
        });

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: "Error in removing"
        });
    }
};