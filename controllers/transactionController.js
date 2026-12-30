import Transaction from "../models/transaction.js";

export const createTransaction = async (req, res) => {
    try {
        const { title, amount, type, category } = req.body;

        const newTransaction = new Transaction({
            title,
            amount,
            type,
            category
        });

        await newTransaction.save();

        res.status(201).json({
            success: true,
            message: "Transaction added successfully!",
            data: newTransaction
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Transactions
export const getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find();

        res.status(200).json({
            success: true,
            count: transactions.length,
            data: transactions
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Transaction
export const updateTransaction = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedTransaction = await Transaction.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedTransaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Transaction updated successfully!",
            data: updatedTransaction
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Transaction
export const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTransaction = await Transaction.findByIdAndDelete(id);

        if (!deletedTransaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Transaction deleted successfully!",
            data: deletedTransaction
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Analytics
export const getAnalytics = async (req, res) => {
    try {
        const analytics = await Transaction.aggregate([
            {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" }
                }
            }
        ]);

        let totalIncome = 0;
        let totalExpense = 0;

        analytics.forEach((item) => {
            if (item._id === "income") {
                totalIncome = item.total;
            } else if (item._id === "expense") {
                totalExpense = item.total;
            }
        });

        res.status(200).json({
            success: true,
            totalIncome,
            totalExpense,
            balance: totalIncome - totalExpense
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
