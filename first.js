const element = React.createElement("h1",{id:"first",className:"myHead", style:{backgroundColor:"blue",fontSize:"30px",color:"white"}},"Hello Coder Army");
const element1 = React.createElement("h2",{id:"second",className:"myHead2", style:{backgroundColor:"black",fontSize:"20px",color:"white"}},"Maza aa gya");
const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);
// root.render(element1);

const div1 = React.createElement("div",{},[element,element1]);
root.render(div1);

// JSX enable to write direct html type code in JS.
// It is not a part of React.