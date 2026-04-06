import { useState } from 'react'
import styles from './AppName.module.css'
import { useFormState } from 'react-dom';
import { BiAddToQueue } from "react-icons/bi";

function AddTodo({handleOnKey}){
    const [TodoName,setTodoName]=useState([""]);
    const [TodoDate,setTodoDate]=useState(['']);
    const handleName=(event)=>{
         setTodoName(event.target.value);
    }
    const handleDate=(event)=>{
       setTodoDate(event.target.value);
    }
    const handleButtonClicked=(event)=>{
        event.preventDefault();
        handleOnKey(TodoName,TodoDate);
        setTodoDate('')
        setTodoName('')
        
    }

    return <div className="row kg-row">
          <div className="col-5"><input type='text'className={styles.inp} placeholder='Enter to do here' 
          onChange={handleName} value={TodoName}></input></div>
          <div className="col-3"><input type='date'className={styles.inp}
          onChange={handleDate} value={TodoDate}></input></div>
          <div className="col-2 kgbutton"><button type="button" 
          className="btn btn-success kg-button" onClick={handleButtonClicked} ><BiAddToQueue /></button></div>
        </div>
}
export default AddTodo;