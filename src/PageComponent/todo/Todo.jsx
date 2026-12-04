

function Todo({todo, onchange}){
    return(
        <div>
            <label>
                <input type="checkbox" checked={todo.done} onChange={()=>onchange(todo.id)} />
                {todo.title}
            </label>
        </div>
    )
}

export default Todo;