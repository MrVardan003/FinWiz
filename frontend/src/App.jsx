import EntryBox from "./components/EntryBox";
import TransactionsPanel from "./components/TransactionsPanel";
import "./App.css";

function App() {
  return (
    <div className="left-side-container">
      <TransactionsPanel />
      <EntryBox />
    </div>
  );
}

export default App;
