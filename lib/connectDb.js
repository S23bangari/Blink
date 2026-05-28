import mongoose from "mongoose";

const connectDb = async () => {
    try {
        if(mongoose.connection.readyState >= 1){
            console.log("Already connected to database");
            return true;
        }

        const MONGODB_URI = process.env.MONGODB_URI;

        if(!MONGODB_URI){
            throw new Error("MONGODB_URI is not defined");
        }

        await mongoose.connect(MONGODB_URI);
        console.log("Connected to database");
        return true;
    } catch (error) {
        console.error("Error connecting to database:", error);
        return false;
    }
};
export default connectDb;