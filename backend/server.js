const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const transaction = require("./models/transaction");

const app = express();
const PORT = 5000;
require("dotenv").config();

app.use(cors())
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(()=> console.log("connected to monogDB"))
    .catch(err=> console.log("some sort of error: ", err));

app.post("/transaction", async (req, res) => {
    try {
        const { amount, type } = req.body;

        if (!amount || !type) {
            return res.status(400).json({ error: "Incomplete fields" });
        }

        const transactionEntry = await transaction.create({
            amount,
            type
        });

        res.status(201).json(transactionEntry);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

app.get("/transaction", async (req, res)=> {
    try {
        const transactions = await transaction.find().sort({transactionAt: -1});
        res.json(transactions);
    } catch (err) {
        console.error(err);
        res.status(500).json({error: "Server error."})
    }
});

app.get("/", async(req, res)=> {
    console.log(`Go to http://localhost:${PORT}/transaction for backend data and http://localhost:5173/ for the frontend.`)
});

app.listen(PORT, () => {
    console.log(`Running on http://localhost:${PORT}`);
});