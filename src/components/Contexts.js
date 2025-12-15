const { createContext, useState } = require("react");

export const GlobalContext=createContext(null);

let GlobalState=({children})=>{

    const [theme,setTheme]=useState('light')

    return <GlobalContext.Provider value={{theme,setTheme}}>{children}</GlobalContext.Provider>

}

export default GlobalState