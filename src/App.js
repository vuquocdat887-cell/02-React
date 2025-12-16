import { useState } from "react";
import Count from "./count";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Tăng</button>
      <button onClick={() => setCount(count - 1)}>Giảm</button>

      <Count count={count} />
    </div>
  );
}

export default App;



