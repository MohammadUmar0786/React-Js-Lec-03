// Multiple Element creation using JXS + id/class + JS expression:

import React from "react";
import ReactDOM from "react-dom/client";

// Inside parent div 
//const newElement = (
//    <div>
//    <h1>Hello Coder Army!</h1>
//    <h2>Keso ho aap sab</h2>
//    </div>
//)

// Can put inside empty parent element also <></>

let name = "Rohit"; // can use js expression also in JSX using {} braces.
let obj = {
    age:23,
    gender:'male'
}

const NewElement = (
    <>
    <h1 id="heading1" className="heading">
        Hello Coder Army! {name}
    </h1>
    <h2 id="heading2" className="heading">
        Kese ho aap sab log {obj.age} 
    </h2>
    </>
)

const root = document.getElementById('root');
const Reactroot = ReactDOM.createRoot(root);
Reactroot.render(NewElement);