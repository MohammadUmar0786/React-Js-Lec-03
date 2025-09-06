s=> Same previous project humne use kr liya h iss lec m bhi.
=> But, need to installed node-module => npm install (discussed in last lec)

<!-- Problem -->
=> script.js is not working, means iss line => "Reactroot.render(div)" se
kuch render nhi ho rha h, koi output nhi aarha broweser pr, only html mein jo likha h "Hello Everyone" whi show kr rha browser pr, but why ?

<!-- Reason -->
=> Bcoz, initially we are using CDN links for react & react-dom. Now we had removed those,but we have also installed react & react dom using npm, but those packages are in node-modules.

<!-- Solution -->
=> We have to include them in our project, means in our js file to use them.
# Will write => import React from 'react';
=> import is keyword, React is our actual real react which we will use & 'react' is folder where React is installed.
# Similary, => import ReactDOM from 'react-dom';

<!-- But, error still there -->
=> But, abhi bhi render nhi ho rha aur console pr check krein toh ek error show kr rha h => "script.js:1 Uncaught SyntaxError: Cannot use import statement outside a module"

=> Yhe isliye error aarha h bcoz yhe imoort statement apni latest waali js ka part h
=> So, hume apne browser ko btana padta h ki yhe normal js nhi h. yhe js ka j type h wo "module" h
=> Means, yhe import phele js m nhi tha isliye browser isko tbhi smjhega jab aap usko btao ki apni js file normal js nhi h, yhe ek module h.
=> Module ko upcoming lec m smjenge.

<!--Solution -->
=> Hume apne broswer ko btana padega ki humari yhe normal js nhi h, balki yhe h ek module:-
=> So, will write in html file:- 
  <script type="module" src="script.js"></script>

=> But, ab ek aur error aagya console mein. abhi bh issue h. 

=>Error:- Uncaught TypeError: Failed to resolve module specifier "react". Relative references must start with either "/", "./", or "../".

# Solution:-

=> npx parcel index.html
=> problem solved, open that localhost server file in broswer.

<!--npx above line-->
=> Humne "npx parcel indexx.html" line exceute ki terminal pr aur local server mein apna jo hume output chaiye tha aagya.
=> Yha pr index.html ko humne parcel ko diya iss above line se, means hume apne parcel bundler ko btana padta h ki mere poore code ko optimized kro, and uske baad apna server ko open krte h hum, that's why we written above npx line.

=> Abhi bhi error aaskta h system mein kisi k jab yhe npx waali line run hogi tb, toh uske liye hume "package.json" se "main":"js_file" isko hata dena h. iss main file k chakkar m error aajata h kbhi kbhi.

=> Mere bhi error aaya isliye hata di mene "main" file ki entry "package.json" se.

=> Now, code will run, but it gives warning that:-

"Each child in a list should have a unique "key" prop."

<!-- This above Warning means -->

You’re passing an array ([element1, element2]) as children.

React treats this as a list of elements, and requires each child to have a key prop.

But your element1 and element2 don’t have key.

 Remember: id="heading1" is not a key. React only checks for a prop literally named key.

 => For, now it's okay ignore this warning.

 => Now, if we check 2 new folders created above "node_modules".

 <!-- .parcel-cache -->
 => Jab apna server create ho jata h npx waali command se tb uss server k regarding jitna bhi cache data hota h, usko yhe store krke rkhta h iss folder mein.
 => If u delete this cache folde r and then again run that npx command to create server, then you will notice that built in time, that time will be increased now, so this cache folder will reduce that time to run sever again and again.

 <!-- dist -->
 => Yhe folder bhi bna jab aapne npx waali command likhi.
 => Yhe folder mein apna production ready final code rheta h.

 <!-- Production ready optimized coe -->

 => Fhilal toh humare pass nhi h optimized codejo hum bol rhe h kab se ki apna bundler hume dega krke, iske liye hume below highlighted ek command likhni padegi:-

 # npx parcel build index.html 
 => This will create 2 optimized production ready files:-
 1. index.html
 2. index.js

 => These files will be present in "dist" folder.

 => Our production ready optimized code is ready in these both files, where all unused extra code, space and etc.. has removed.

 <!-- How to use this prodcution ready code & deploy it -->
 1. Go to LEC 03 folder, copy that diat folder & paste it somewhere else alag se rkh denge isko, jisme apni bas 3 files hogi html, lec03.js & mapping.js file
 2. Delete that "mapping" file from this dist folder jo aapne copy krke alags se rkha h usme se, only need to put those 2 files in production, not his mapping file.
 3. We can check size of that dist folder rwhich is very less, like in kb, so agar apn wo apne node mudule ko daalte toh kitna bda size hota. that's why we used parcel bundler with npx build command to optimized our code and give only usefull code.

 => This optimized filw is not for us to read, we can read our these normal files to understand code.This dist file is only for our machine wo can understand it easily with less optimized code and when we deployed it then it also works smoothly as it's main size issue problem has solved.

 <!-- Lec03.mapping file -->
 => With the help of this mapping js file, we can get back our js original complete code which we have written without any optimization.
 => That's why hum iss file ko daalte nhi h production m taaki koi mera code na read kr skhe original wala.
 => Means, agar mein aapna koi business logic likh rha hu apne project m jo me chaata hu ki kisi ko pta na chale, let suppose swiggy waale h wo kyu chaaynge ki unka main logic baaki jane use krein, so that's why we don't send this mapping.js file in production as any ne can get back our original js code from this file.

 => Now We can deploy our this project, let's do it on netlify:-

 => Direct upload that dist folder where we have optimized code, without mapping.js file

 => Deployed link:- https://reactproject01optimized.netlify.app/

 <!-- React.createElement -->
 =>const element1 = React.createElement("h1",{id:"heading1",className:"heading",style:{color:"white",backgroundColor:"blue"}},"Hello Coder Army");

 => Isme React library(obj) yhe hume "ReactElement" or "Js Object" la kr deta h above line of code se.
 => Fhir .render() function hume usko render krke HTML element m convert krta h.
 => But, we will now follow this old way as it's more complex to write everything in a single line and it's not the fast latest way.
 => So, we will use "JSX" to create such elements.

  <!-- Important Point -->
 => When we run "npx parcel index.html" to open local host server", then
 it might happens that previous data will show in broswer as due to parcel-cache, so have to delete that ".parcel-cache" & "dist", then run that npx command to show updated output.

 <!-- JSX (JavaScript XML)-->
 => This feature allows us to write HTML in JS
 => This is not the part of React-JS.
 => HTML like structure, but not exact same
 => Will write in below format:-
 # const newElement = <h1> Hello Everyone </h1>

 => const Reactroot = ReactDOM.createROOT(docuement.getElementbyID('root'));
 => Reactroot.render(newElement);

 => But, js or react toh smjhata nhi h html, so "babel" will convert that html jsx code into react, so that react can understand those html code.

 <!-- babel -->
=> Yhe already present rheta h "node modules" mein jab apne "parcel" install krte h, but mujhe mila nhi koi na baad me dundhte h isko.

# Very important:-
=> "babel" , JSX code ko "React.createElement" mein convert krta h aur fhir toh jo normal process rheta h aage ka wo hoga render wgrh.

# babel => JSX Code => React.createElement => given react element(js obj)=> render => htmlelement

=> Means, we can say that "babel" old way of craeteelement mein convert kr dega apne html code ko jo react smjhata h easily, jo apne suru m follow kr rhe the wo format.
=> So, we can say "babel" as "Transpiler" jo html ko react waale format m convert de deta h, jese humane Typscript me padha tha ts compiler which convert ts to js.

<!-- Multiple element in JSX + id/Class+JsExpression -->
=> To write multiple element we have to wrapp up them in a parent div or can use empty parent element, as we know that only one element can render at a time.
=> To use class, have to write className in JSX format, hence this is a difference btw normal html and JSX.
=> We can use any js expression also in JSX, but not in html. This is a big difference also. Have to use "Curly braces {}".
=>Example: We have used siblings elements i below example (h1,h2):- 

// Can put inside div (Way 1)
let name = "Rahul"; 
const obj = {
  age:23,
  gender:'male'
}
const newElement = (
    <div>
    <h1 id="heading1" className="heading">Hello Coder Army! {name}</h1>
    <h2 id="heading2" className="heading">Keso ho aap sab {obj.gender}</h2>
    </div>
)

// Can put inside empty element also <></> (Way 02)
let name = "Rohit"; 
const obj = {
  age:23,
  gender:'male'
}
const NewElement = (
    <>
    <h1 id="heading1" className="heading">
        Hello Coder Army! {name} 
    </h1>
    <h2 id="heading2" className="heading">
        Kese ho aap sab log {obj.age} //obj
    </h2>
    </>
)

// Render (Noarmally jese krte aarhe h suru se)
const root = document.getElementById('root');
const Reactroot = ReactDOM.createRoot(root);
Reactroot.render(NewElement);

<!-- How to give CSS -->
<!-- External same normal way -->
=> Jese normally apne dete h css same wese hi denge.
=> CSS file mein likh lo apni styling aur html m link kr do

<!-- Inline way -->
=> We can give our attribute name also acc to our desire, like:-

  <h1 umar = "1"></h1> => umar attribute value 1 as string
  <h1 umar = {1}></h1> => umar attribute value 1 as number pass but html ke pass toh as string hi aayegi.

=> Now, main thing is "How can give Inline CSS here" :-
=> Same, we had done earlier => As object we have to pass the inline css.

Example: (Way 01 & Way 02 both):

// Way 01 (Created obj for style and just using obj below in h1 element)
const obj = {
  backgroundColor = "blue",
  color = "white",
  fontSize = "30px"
}


const Element1 = (
  <>
  <h1 style={{obj}}>
      Hello Coder Army
  </h1>

  // Way 02: Giving css as obj while creating that obj inside this element
   <h2 style={{backgroundColor:"red",color:"white"}}>
       Mja aaya mujhe
  </h2>

)

<!-- Doubt from above css styling example -->
=> {{}} => Why this 2 curly braces => bcoz one is for obj as inline style
can only given as obj format and other braces is for js expression as we discussed, here obj is js expresion, So this is the reason.

# Hence these elements are "React Element" which we have created using JSX.

=> Now, let's understand "React Component"

<!-- React Component -->
=> Initially there were 2 react components:-
1. Class based component
2. Function based component

=> But now, there is only "Function" based component. Ab Class based component khi use nhi hota h.

<!-- Function based component -->
=> React mein function likhne ke way ko hi "Function based component" khete hein, aur kuch nhi h.
=> Means, normally jese fn bnate h apne js mein whi fn based component hein.

Example: function => element bna kr return kr de rha h fn.

function greet(){
  return <h1>Aur bhai kese ho, kya haal chaal!</h1> // JXS
}
=> Bas yhi h apna react fn based component jo likha h apn ne  upar example mein.
=> Alag alag tareeke se likha chaao fn toh wo bhi kr skte h jese js mein krte h, like: arrow fn use krna ho.

const meet = ()=>{
    return <h2>Aur sab bdiya hna</h2>
}

=> Inko bas call kr lnege aur render krwa denge kisi variable mein strore krke usko.

// Call fn and stored it in a variable
const newElement2 = greet();
const newElement3 = meet();

// Render
const root = document.getElementById('root');
const Reactroot = ReactDOM.createRoot(root);
Reactroot.render(NewElement2);

// Direct render bhi kr skte h:-
=> Reactroot.render(meet())

=> 2 or more fn render krne ho ek saath, then same apne jese 2 or 2 se jada element ko ek parent div me le rhe the wese kr daal dnege dono fn ko aur usko kr denge render:-

Example:-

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
    {newElement2} or {(meet)} => can call directly also
    {newElement3} or {(greet)}
    </>
)

// Render
const root = document.getElementById('root');
const Reactroot = ReactDOM.createRoot(root);
Reactroot.render(newElement4); // Both fn rendered


