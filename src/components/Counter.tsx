import  { useState } from 'react';

export  function Counter() {
  // 1. Initialize count state at 0
  const [count, setCount] = useState(0);

  // 2. Define handler functions using the updater form for safety
  const increment = () => setCount(prevCount => prevCount + 1);
  const decrement = () => setCount(prevCount => prevCount - 1);
  const reset = () => setCount(0);

  // 3. Render the UI
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Counter: {count}</h2>
      <button onClick={increment} >Increment</button>
      <button onClick={decrement} >Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}