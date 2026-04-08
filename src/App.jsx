import { useState } from 'react'
import AppName from './components/AppName'
import AddTodo from './components/AddTodo'
import TodoItem from './components/TodoItem'
import TodoItems from './components/TodoItems'
import './App.css'
import Welcome from './components/Welcome'
function App() {
  const [todoItems, setItem] = useState([])
  let onClickButton=(name,itemdueDate)=>{
          const newItem=[...todoItems,{itemName:name,dueDate:itemdueDate,}]
          setItem(newItem); }
  let DelOnClick=(todoItemName)=>{
    console.log(`deleted item is${todoItemName}`)
    const newDelItem=todoItems.filter(item=>item.itemName!==todoItemName)
    setItem(newDelItem)//filter method  returns only true value
  }
  
  return (
     <center >
      <AppName />
      <AddTodo handleOnKey={onClickButton}/>
      <Welcome todoItems={todoItems}></Welcome>
      <TodoItems todoItems={todoItems} DelOnClick={DelOnClick}/>
    </center>)
}
export default App
