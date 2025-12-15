import React, { useContext } from 'react'
import { GlobalContext } from './Contexts'

const ContextButton = () => {
    const{setTheme,theme}=useContext(GlobalContext)



  return (
    <div>
      <button onClick={()=>setTheme(theme==='light'?'dark':'light')}>ChangeTheme</button>
    </div>
  )
}

export default ContextButton
