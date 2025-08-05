import { useState } from 'react';
import React from 'react';



const CountDownContext = React.createContext(null);

const CountDownProvider = ({children}) => {
    const [event, setEvent] = useState(null)

    return (
        <CountDownContext.Provider value={{event, setEvent}}>{children}</CountDownContext.Provider>
    )

}

export { CountDownContext , CountDownProvider };