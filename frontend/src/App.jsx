import EntryBox from "./components/EntryBox";
import TransactionsPanel from "./components/TransactionsPanel";
import PieChart from "./components/PieChart";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="left-side-container">
        <TransactionsPanel />
        <EntryBox />
      </div>
      <div className="right-side-container">
        <PieChart/>
      </div>
    </div>
  );
}

export default App;
