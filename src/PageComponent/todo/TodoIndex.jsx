import { useState } from "react";
import Todo from "./Todo";


function TodoIndex(){
    const [Todos,setTodos] = useState([
        {id:1,title:'운동하기',done:false},
        {id:2,title:'양치하기',done:true},
        {id:3,title:'밥 잘먹기',done:true}
    ])

    const onchange = (id) => {
        setTodos((prev)=>(
            prev.map(todo=>
                todo.id === id ?{...todo,done:!todo.done} : todo 
            )
        ))
    }
    
    return(
        <div>
            {Todos.map((todo)=>(
                <Todo key={todo.id} todo={todo} onchange={onchange} />
            ))}
        </div>
    )
}

export default TodoIndex;