function App(){
  const name = "John";
  const userObj ={
    name:"John",
    age:30,
    city:"New York"

  }
  const userArray = ["John","Jane","Doe"];
  let x = 10;
  let y = 20;
  let path = "https://www.w3schools.com/w3images/avatar2.png";
  function fruit(){
    return "Mango";
  }
  function add(a,b){
    return a+b;
  }
  function operation(a,b,op)
  {

    if(op=="+"){
      return a+b;
    }
    else if(op=="-"){
      return a-b;
    }
    else if(op=="*"){
      return a*b;
    }
    else if(op=="/"){
      return a/b;
    } 
   
   }
  return(
    <div>
      <h1>JSX with Curly Braces</h1>
      <h3>Hello {name?name:"user not found"}!</h3>
      <h1>{x*y}</h1>
      <h1>{fruit()}</h1>
      <h1>{add(4,7)}</h1>
      <h1>{operation(14,5,"/")}</h1>
      <h1>{userObj.name}</h1>
      <h1>{userObj.age}</h1>
      <h1>{userObj.city}</h1>
      <h1>{userArray[0]}</h1>
      <input type = "text" value = {name} id ={name} />
      <br />
      <img
      src={path}
      />
     
    </div>
  )
}
export default App;