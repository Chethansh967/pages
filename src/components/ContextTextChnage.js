import React, { useContext } from 'react'
import { GlobalContext } from './Contexts'

const ContextTextChnage = () => {
    const{theme}=useContext(GlobalContext)
  return (
    <div>
      <h1 style={{fontSize:theme==='light'?'50px':'10px',color:theme==='light'?'blue':'red'}}>Chethan sh</h1>
    </div>
  )
}

export default ContextTextChnage
