import React from "react";
import ReactDOM from "react-dom/client";

// Ek saath 2 or 2 se jada fn component ko render krna:-

function meet(){
    return <h1>Hello Coder Army, ki haal chaal thaara!</h1>
}

const greet = ()=>{
    return <h2>Tussi kikan ho!</h2>
}

const newElement2 = meet();
const newElement3 = greet();

// Both fn component passed in a parent element => <></> as newElement4
const newElement4 = (
    <>
    {newElement2} 
    {newElement3}
    </>
)

// Render
const root = document.getElementById('root');
const Reactroot = ReactDOM.createRoot(root);
Reactroot.render(newElement4); // Both fn rendered

