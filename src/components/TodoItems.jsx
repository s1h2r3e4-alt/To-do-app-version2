import TodoItem from "./TodoItem"

const TodoItems=({todoItems,DelOnClick})=>{
     return <div className="item-container">
        {todoItems.map(item=>( <TodoItem todoname={item.itemName} DelOnClick={DelOnClick}tododate={item.dueDate}/>))}
            
            
             </div>  
}
export default TodoItems;