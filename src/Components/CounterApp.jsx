import { useState } from "react";

/* <></>  --> it is called fragments */

// export function CounterApp() {
//     // let count=0
//     const [count,setCount] = useState(0)
//     const increment =()=>{
//         setCount(count+1)
//     }
//     const decrement=()=>{
//         setCount(count-1)
//     }

//     return (
//         <div style={{display: "flex",justifyContent: "center",alignItems: "center",gap: "10px",margin: "10px"}}>
//         <button className="btn btn-danger p-3" onClick={decrement}>-</button>
//         <p>{count}</p>
//         <button className="btn btn-success p-3" onClick={increment}>+</button>
//         </div>
//     );
// }

export function CounterApp() {
  const [count, setCount] = useState(0); //console.log(useState()) --> [undefind,function]  , [count,setCount] --> destructuring useState

  const decrement = () => {
    setCount(count - 1);
  };
  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
        margin: "10px",
      }}
    >
      <button className="btn btn-danger" onClick={decrement}>
        Decrement
      </button>
      <h1
        style={{
          color: `${count == 0 ? "blue" : count > 0 ? "green" : "red"}`,
        }}
      >
        {count}
      </h1>
      <button className="btn btn-primary" onClick={increment}>
        Increment
      </button>
    </div>
  );
}
