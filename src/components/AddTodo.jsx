import { useContext, useRef, useState } from 'react'
import styles from './AppName.module.css'
import { useFormState } from 'react-dom';
import { BiAddToQueue } from "react-icons/bi";
import { TodoItemsContext } from '../store/Todo-items-store';

function AddTodo(){
    const {addItem}=useContext(TodoItemsContext)
    const TodoNameElement=useRef();
    const TodoDateElement=useRef();
   
    const handleButtonClicked=(event)=>{
        event.preventDefault();
        const TodoName=TodoNameElement.current.value;
        const TodoDate=TodoDateElement.current.value;
        TodoNameElement.current.value=""
        TodoDateElement.current.value=""
        addItem(TodoName,TodoDate); }

    return <div className="row kg-row">
          <div className="col-5"><input type='text'className={styles.inp}
          ref={TodoNameElement} placeholder='Enter to do here' 
           ></input></div> 
          <div className="col-3"><input type='date'className={styles.inp} 
          ref={TodoDateElement}
          ></input></div>
          <div className="col-2 kgbutton"><button type="button" 
          className="btn btn-success kg-button" onClick={handleButtonClicked} ><BiAddToQueue /></button></div>
        </div>
}
export default AddTodo;