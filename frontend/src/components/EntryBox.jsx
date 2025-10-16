import { useState } from "react";

function EntryBox() {
  const [amount, setAmount] = useState(""); // start with empty string
  const [type, setType] = useState("income");

  const handleEntry = () => {
    if (!amount || amount <= 0) return;

    fetch("http://localhost:5000/transaction", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ amount: Number(amount), type }) // convert to number here
    })
      .then(res => res.json())
      .then(() => setAmount(""))
      .catch(err => console.error("Error:", err));
  };

  return (
    <div className="entry-box">
      <div className="button-row">
        <button
          className={`transaction-type-button income-btn ${type === "income" ? "selected" : ""}`}
          onClick={() => setType("income")}
        >
          Income
        </button>
        <button
          className={`transaction-type-button expense-btn ${type === "expense" ? "selected" : ""}`}
          onClick={() => setType("expense")}
        >
          Expense
        </button>
      </div>
      <div className="input-row">
        <input
          className="input-field"
          type="number"
          placeholder="Enter amount..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button className="submit-btn" onClick={handleEntry}>
          Add
        </button>
      </div>
    </div>
  );
}

export default EntryBox;
