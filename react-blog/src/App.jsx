import Basic from "./Basic";
import Header from "./Header";
import Login, { Profile,Setting } from "./Login";
import ToDo from "./ToDo";

function App(){
  // alert(sum())
  return(
    <div>
      <Login/>
      <Profile/>
      <Setting/> 
      <Header/>
      <Basic/>
      <ToDo/>
      <h1>Banana{sum()}</h1>
        <h5>Banana is a fruit that is loved by many people around the world. It is a great source of vitamins and minerals, and it can be eaten in many different ways. Bananas are often used in smoothies, desserts, and baked goods, but they can also be enjoyed on their own as a healthy snack. Whether you like them ripe and sweet or slightly green and tart, bananas are a versatile fruit that can be enjoyed in many different ways.</h5>
    </div>
  )
}

function sum(){
  return 6+9;
}
export default App;