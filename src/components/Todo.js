import {React,memo} from 'react'

const Todo=({todos})=> {
    console.log('child reneder')
  return (
    <>
    <h2>My todo</h2>
    {todos.map((todos,index)=>{
        return <p key={index}>{todos}</p>
    })}
    </>
  )
}

export default memo(Todo)
