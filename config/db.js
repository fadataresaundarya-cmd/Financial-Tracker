import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");
    } 
    catch (error) {
    console.log("Database Connection Failed:");
    console.dir(error, { depth: 5 });
    process.exit(1);
}
};

export default connectDB;