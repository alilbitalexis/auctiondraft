import { useRef, useState } from "react";
import "./App.css";

function App() {
  const [drafters, setDrafters] = useState([]);
  const [showDraft, setShowDraft] = useState(false);
  const nameRef = useRef(null);
  const [rounds, setRounds] = useState(0);
  const [startingAmt, setStartingAmt] = useState(0);
  const [picks, setPicks] = useState({});
  const itemRef = useRef(null);
  const amountRef = useRef(null);
  const drafterRef = useRef(null);

  function addDrafter() {
    event.preventDefault();
    setDrafters([...drafters, nameRef.current.value]);
    nameRef.current.value = null;
    nameRef.current.focus();
  }

  function beginDraft() {
    event.preventDefault();
    let pickData = {};
    drafters.map((d) => (pickData[d] = []));
    setPicks(pickData);
    setShowDraft(true);
    console.log(pickData);
  }

  function savePick() {
    event.preventDefault();
    setPicks({
      ...picks,
      [drafterRef.current.value]: [...picks[drafterRef.current.value], { cost: parseInt(amountRef.current.value), item: itemRef.current.value }],
    });
  }

  function styleAmount(amt) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amt);
  }

  function reset() {
    window.location.reload();
  }

  return (
    <>
      <h1>Auction Draft</h1>
      <form>
        <label htmlFor="new-drafter">Name</label>
        <input type="text" name="new-drafter" id="new-drafter" ref={nameRef} />
        <button onClick={addDrafter}>Add</button>
      </form>
      <div>
        {drafters.length > 0 && "Drafters: "}
        {drafters.join(", ")}
      </div>
      <form>
        <label htmlFor="rounds">Number of Rounds</label>
        <input type="text" name="rounds" id="rounds" onChange={(e) => setRounds(parseInt(e.target.value))} />
        <label htmlFor="starting-amount">Starting Amount $</label>
        <input type="text" name="starting-amount" id="starting-amount" onChange={(e) => setStartingAmt(parseInt(e.target.value))} />
        <button onClick={beginDraft} disabled={drafters.length === 0 || rounds < 1 || startingAmt < 1}>
          Begin Draft
        </button>
        <button onClick={reset}>Reset Page</button>
      </form>
      {showDraft && (
        <div className="draft-area">
          <form>
            <label htmlFor="item">Item</label>
            <input type="text" name="item" id="item" ref={itemRef} />
            <label htmlFor="amount">Amount</label>
            <input type="text" name="amount" id="amount" ref={amountRef} />
            <label htmlFor="drafter">Drafter</label>
            <select name="drafter" id="drafter" ref={drafterRef}>
              {drafters.map((d, key) => (
                <option key={key} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <button onClick={savePick}>Save Pick</button>
          </form>
          <table>
            <thead>
              <tr>
                <th>Player</th>
                <th>Amount Remaining</th>
                {[...Array(rounds).keys()].map((r, key) => (
                  <th key={key}>Round {r + 1}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {drafters.map((d, key) => (
                <tr key={key}>
                  <td>{d}</td>
                  <td>{styleAmount(startingAmt - picks[d].map((p) => p.cost).reduce((a, b) => a + b, 0))}</td>
                  {picks[d].map((p, pKey) => (
                    <td key={pKey}>
                      {p.item} {styleAmount(p.cost)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default App;
