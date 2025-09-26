import { useReducer, useState } from "react";
import "./App.css";
import reducer from "./reducers/resultReducer";

function App() {
  const [firstNum, setFirstNum] = useState(0);
  const [secondNum, setSecondNum] = useState(0);
  const [result, dispatch] = useReducer(reducer, 0);

  function handleSum() {
    dispatch({ type: "sum", firstNum, secondNum });
  }

  function handleSubtract() {
    dispatch({ type: "sub", firstNum, secondNum });
  }

  function handleMultiply() {
    dispatch({ type: "Multiply", firstNum, secondNum });
  }

  function handleDivide() {
    dispatch({ type: "Divide", firstNum, secondNum });
  }

  return (
    <div className="calculator">
      <h1>Simple Calculator</h1>
      <div className="input-group">
        <input
          type="number"
          value={firstNum}
          onChange={(e) => setFirstNum(Number(e.target.value))}
          placeholder="First number"
        />
        <input
          type="number"
          value={secondNum}
          onChange={(e) => setSecondNum(Number(e.target.value))}
          placeholder="Second number"
        />
      </div>
      <div className="button-group">
        <button onClick={handleSum}>Add (+)</button>
        <button onClick={handleSubtract}>Subtract (-)</button>
        <button onClick={handleMultiply}>Multiply (×)</button>
        <button onClick={handleDivide}>Divide (÷)</button>
      </div>
      <div className="result">
        <h2>Result: {result}</h2>
      </div>
    </div>
  );
}

export default App;
