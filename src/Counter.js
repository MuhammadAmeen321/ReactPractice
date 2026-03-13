import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
   const buttonStyle = {
    padding: "10px 20px",
    margin: "10px",             // space between buttons
     // button color
    color: "white",             // text color
    border: "none",
    borderRadius: "5px",
    fontFamily: "Arial, sans-serif",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button style={{backgroundColor: "#4CAF50",padding: '4px', margin:'10px'}}
              onClick={() => setCount(count + 1)}>
        Increase
      </button>
      
      <button onClick={()=> setCount(count-1)}> Decrease</button>
    </div>
  );
}

export default Counter;

