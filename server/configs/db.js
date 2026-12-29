import mongoose from "mongoose";

const connectDB = async ()=>{
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
        throw new Error('MONGODB_URI is not configured');
    }

    mongoose.connection.on('connected', ()=> console.log("Database Connected"));
    await mongoose.connect(mongoUri, { dbName: 'greencart' });
}


export default connectDB;