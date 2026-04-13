
import { useContext } from "react";
import { MdDeleteOutline } from "react-icons/md";
import { TodoItemsContext } from "../store/Todo-items-store";

const TodoItem=({todoname,tododate})=>{
    const {DelItem}=useContext(TodoItemsContext)
    return <div className="row kg-row">
          <div className="col-6">{todoname}</div>
          
          <div className="col-4">{tododate}</div>
          <div className="col-2"><button type="button" className="btn btn-danger kg-button"
           onClick={()=>DelItem(todoname)}><MdDeleteOutline /></button></div>
        </div>
}
export default TodoItem;