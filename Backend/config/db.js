import mongoose from 'mongoose';

// database setup
export const connectDB = async ()=>{
    await mongoose.connect(process.env.MONGO_URL).then((result) => {
        console.log('Database connected Succesfully!');
    }).catch((err) => {
        console.log('Database error',err);
    });
}