const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    amount: {
        type: Number,
        required: true
    },
    type: {
        type: String,
        enum: ["income", "expense"],
        required: true
    },
    transactionAt: {
        type: Date,
        default: Date.now
    }
});

const transaction = mongoose.model("transaction", transactionSchema);
module.exports = transaction;