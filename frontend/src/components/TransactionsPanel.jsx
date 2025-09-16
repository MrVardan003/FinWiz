import { useState, useEffect } from "react";

function TransactionsPanel() {
    const [transactions, setTransactions] = useState([]);
    useEffect(() => {
        fetch("http://localhost:5000/transaction")
            .then(res => res.json())
            .then(data => setTransactions(data))
            .catch(err => console.error("Error getting the transactions.", err));
    }, []);

    return (
    <div className="transactions-panel">
        {transactions.map(tx => (
        <div
            key={tx._id}
            className={`transaction-item ${tx.type}`}
        >
            <span>{tx.type.toUpperCase()}: {tx.amount}</span>
            <span>{new Date(tx.transactionAt).toLocaleString()}</span>
        </div>
        ))}
    </div>
    );

}

export default TransactionsPanel;