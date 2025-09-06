// React Function Component:
import React from "react";
import ReactDOM from "react-dom/client";

// Function component
function meet(){
    return <h1>Hello Coder Army, ki haal chaal thaara!</h1>
}

// Function component

const greet = ()=>{
    return <h2>Tussi kikan ho!</h2>
}

// call
const NewElement = meet() // indirect passing it in variable & using this variable name while rendering below.

// Render
const root = document.getElementById('root');
const Reactroot = ReactDOM.createRoot(root);
//Reactroot.render(NewElement);
Reactroot.render(greet()); // direct fn call wth rendering