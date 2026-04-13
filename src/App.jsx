import { useState } from 'react'
import AppName from './components/AppName'
import AddTodo from './components/AddTodo'
import TodoItem from './components/TodoItem'
import TodoItems from './components/TodoItems'
import './App.css'
import Welcome from './components/Welcome'
import { TodoItemsContext } from './store/Todo-items-store'
function App() {
  const [todoItems, setItem] = useState([])
  let addItem=(name,itemdueDate)=>{
          const newItem=[...todoItems,{itemName:name,dueDate:itemdueDate,}]
          setItem(newItem); }
  let DelItem=(todoItemName)=>{
    console.log(`deleted item is ${todoItemName}`)
    const newDelItem=todoItems.filter(item=>item.itemName!==todoItemName)
    setItem(newDelItem)//filter method returns only true value
  }
 
  return (
    <TodoItemsContext.Provider value={{todoItems,addItem,DelItem}}>
     <center>
      <AppName/>
      <AddTodo/>
      <Welcome></Welcome>
      <TodoItems/>
    </center>
    </TodoItemsContext.Provider>)

}
export default App
