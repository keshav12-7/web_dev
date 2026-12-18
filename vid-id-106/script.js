import React, { useState } from "react";
import ReactDOM from "react-dom/client"

function App(){
    // counter
    const [count,setcount]=useState(0);
    const [number,setnumber]=useState(0);
    function fibo(n){
        if(n<0){
            return "INVALID!!"
        }
        if(n<=1){
            return n;

        }
        return fibo(n-1)+fibo(n-2);
    }
    const result = fibo(number);
    return(
        <>
        <h1>Counter is : {count}</h1>
        <button onClick={()=>setcount(count+1)}>Increment</button>
        <button onClick={()=>{setcount(count-1)}}>Decrement</button>

        <div>
            <h2>Fibonacci number is : {result}</h2>
            <input type="number" value={number} onChange={(e)=>setnumber(e.target.value)}></input>
        </div>
        </>
    )
}


const reactroot = ReactDOM.createRoot(document.getElementById('root'))
reactroot.render(<App/>);
