import { useContext } from "react";
import { TodoItemsContext } from "../store/Todo-items-store";
import TodoItem from "./TodoItem"


const TodoItems=()=>{
     
     const {todoItems}=useContext(TodoItemsContext)
     return <div className="item-container">
        {todoItems.map(item=>( <TodoItem todoname={item.itemName} tododate={item.dueDate}/>))}
             </div>  
}
export default TodoItems;