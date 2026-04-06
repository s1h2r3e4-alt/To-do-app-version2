
import { MdDeleteOutline } from "react-icons/md";
const TodoItem=({todoname,tododate,DelOnClick})=>{
    const onDelItem=()=>{
         DelOnClick(todoname)
    }
    return <div className="row kg-row">
          <div className="col-6">{todoname}</div>
          
          <div className="col-4">{tododate}</div>
          <div className="col-2"><button type="button" className="btn btn-danger kg-button"
           onClick={onDelItem}><MdDeleteOutline /></button></div>
        </div>
}
export default TodoItem;