const { useState } = React;

function CounterApp() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prevCount) => prevCount + 1);
  const decrement = () => setCount((prevCount) => prevCount - 1);
  const reset = () => setCount(0);

  const getCountClass = () => {
    if (count > 0) return "positive";
    if (count < 0) return "negative";
    return "zero";
  };

  const getStatusMessage = () => {
    if (count > 0) return "Số Dương";
    if (count < 0) return "Số Âm";
    return "Bằng Không";
  };

  return (
    <div className="container">
      <div className={`count-display ${getCountClass()}`}>{count}</div>
      <p className="status-message">{getStatusMessage()}</p>
      <div className="button-group">
        <button onClick={decrement}>Giảm (-1)</button>
        <button onClick={reset}>Reset (0)</button>
        <button onClick={increment}>Tăng (+1)</button>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<CounterApp />);
