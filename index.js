import express from "express";
import "dotenv/config";
import connectDB from "./config/db.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import cors from "cors";


const app = express();
app.use(cors());

app.use(express.json());
app.use("/api/transactions", transactionRoutes);
// Database Connection
await connectDB();

// Home Route
app.get("/", (req, res) => {
    res.send("Backend Server is Running!");
});

// Start Server
const PORT = process.env.PORT || 7055;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});