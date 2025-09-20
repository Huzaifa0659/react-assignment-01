import { useState } from "react";

const Home: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h1>Welcome to Home Page</h1>
      <p>This is the Home component with a counter.</p>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
    </div>
  );
};

export default Home;