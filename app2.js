// Inline CSS:

import React from "react";
import ReactDOM from "react-dom/client";


let name = "Rohit"; 
const obj = {
    age:23,
    gender:'male'
}

// Obj as css style:
const obj2 = {
    backgroundColor:"black",
    color:"white",
    fontSize:"40px"
}

const NewElement = (
    <>
    <h1 id="heading1" className="heading" style={obj2}> // Way 01 of style
        Hello Coder Army! {name}
    </h1>
    <h2 id="heading2" className="heading" style={{backgroundColor:"black",
    color:"white",fontSize:"30px"}}> // way 02 of style
        Kese ho aap sab log {obj.age} 
    </h2>
    </>
)

const root = document.getElementById('root');
const Reactroot = ReactDOM.createRoot(root);
Reactroot.render(NewElement);

