import { useState } from "react";

function EntryBox() {
  const [amount, setAmount] = useState(0);
  const [type, setType] = useState("income");

  const handleEntry = () => {
    fetch("http://localhost:5000/transaction", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ amount, type })
    })
      .then(res => res.json())
      .then(data => {
        setAmount(0);
      })
      .catch(err => console.error("Error:", err));
  };

  return (
    <div className="entry-box">
      <div className="button-row">
        <button
          className="transaction-type-button income-btn"
          onClick={() => setType("income")}
        >
          Income
        </button>
        <button
          className="transaction-type-button expense-btn"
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
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <button className="submit-btn" onClick={handleEntry}>
          Add
        </button>
      </div>
    </div>
  );
}

export default EntryBox;
