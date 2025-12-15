import React, { useState } from 'react'
import Todo from './Todo';

const Count=()=> {
    console.log('Count component');
    const[count,setCount]=useState(0);
    const[todos,setTodos]=useState(['todos 1','todos 2']);

    const increment=()=>{
        console.log('increment event')
        setCount((c)=>c+1);
    }
  return (
    <>
    <Todo todos={todos}/>
    <div>
        Count:{count}
        <button onClick={increment}>+</button>
    </div>
    </>
  )
}

export default Count
