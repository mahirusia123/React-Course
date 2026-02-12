function ToDo(){
    function callFun(){
        alert("function called")
    }
    return(
        <div>
            <h1>ToDo List</h1>
            <img src="https://cdn-icons-png.flaticon.com/512/1828/1828843.png" 
            alt="ToDo List" width="200" height="200"
            />
            <ul>
                <li>Invent new traffic lights</li>
                <li>Build a better mouse trap</li>
                <li>Write a book</li>
            </ul>
            <button onClick ={callFun}>CLick Me</button>
        </div>
    )
}
export default ToDo;