import { useState } from "react";

function App()
{

  const [todo,setTodo]=useState("")

  const [todolist,setTodolist]=useState([])

  const addTodo=()=>{

    if(todo.trim()!=="")
    {
      setTodolist([...todolist,{id:Date.now(),text:todo,completed:false}]

      )
      setTodo("");
    }
  }

  const toggleComplete=(id)=>{
    setTodolist(
      todolist.map((item)=>
      item.id===id?{...item,completed:!item.completed}:item)
    )

  }

  const deleteTask=(event,id)=>{
    event.stopPropagation()
    setTodolist(
      todolist.filter((item)=>item.id!==id)
    )
  }
  return(
    <>
    
      <div className="app-container">
        <h1>To-do-List</h1>
        <div className="input-container">
          <input type="text" placeholder="Add new task..."
          value={todo} 
          onChange={(event)=>setTodo(event.target.value)}></input>

          <button className="add-btn"onClick={addTodo}>Add</button>
        </div>
        <ul className="todo-list">
          {
            todolist.map((item)=>(
              <li key={item.id} onClick={()=>toggleComplete(item.id)}
              style={{cursor:"pointer",
              textDecoration:item.completed?"line-through":"none",
              color:item.completed?"gray":"black "}}>
                <span>{item.text}</span>
                <button
                className="del-btn" onClick={(event)=>deleteTask(event,item.id)}>Delete</button>
              </li>
            ))
          }
        </ul>
      </div>
    </>
  );
}
export default App