 const fruit1=(name)=>{
  alert(name);
 }
function App(){
  function callFun(){
    alert("Button Clicked");
  }
  const fruit=()=>{
    alert("apple");
 }
 const fruit1=(name)=>{
  alert(name);
 }
  return (
    <div>
    <h1>Event and function call</h1>
    <button onClick={callFun}>Click Me</button>
    <button onClick={fruit}>Fruit</button>
    <button onClick={()=>fruit1("Mango")}>FruitName</button>
    {/* <button onClick={()=>fruit1("Banana")}>FruitName2</button> */}
    </div>
    
 
  )
}
export default App;