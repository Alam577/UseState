import React, { use } from 'react'
import { useState } from 'react';

const App = () => {
const [count,setCount]=useState(0);
const[bgColor,SetBgColor]=useState({
 
  backgroundColor: "white",
   height: "100vh",
  color: "black"
});

const bgChange=()=>{
  SetBgColor({
      height: "100vh",
      backgroundColor: bgColor.backgroundColor === "white" ? "black" : "white",
      color: bgColor.color === "black" ? "white" : "black"
  });
}
let Increase=()=>{
  setCount(count+1);
}
const Descrease=()=>{
  if(count<=0){
    setCount(0);
  }else
  setCount(count-1);
}
const Reset=()=>{
  setCount(0);
}

  return (
    <>
    <div className='first' style={bgColor}>   
      <h1>How does UseState works</h1>
      <div className='cnt' >
        <h1>counter app </h1>
        <p>{count}</p>
        
     <div className='btn'>
      <button onClick={Increase}>Increase </button>
      <button onClick={Descrease}>Decerease </button>
      <button onClick={Reset}>Reset</button>    
      <button onClick={bgChange}>{bgColor.backgroundColor==="white" ? "Dark":"light"}</button>  
      </div>
    </div>
  </div>
   </>

  )
}

export default App
