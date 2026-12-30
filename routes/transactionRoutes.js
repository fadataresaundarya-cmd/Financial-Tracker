import express from "express";

import {
    createTransaction,
    getAllTransactions,
    updateTransaction,
    deleteTransaction,
    getAnalytics
} from "../controllers/transactionController.js";

const router = express.Router();

router.post("/", createTransaction);
router.get("/", getAllTransactions);
router.get("/analytics", getAnalytics);
router.put("/:id", updateTransaction);
// Delete Transaction
router.delete("/:id", deleteTransaction);
// Get Analytics


export default router;