import React, { useState } from "react";

const ClickCounter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  
  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Số lần click: {count}</h2>
      <button onClick={handleClick} style={{ padding: "10px 20px", fontSize: "16px" }}>
        Click me
      </button>
    </div>
  );
};

export default ClickCounter;
