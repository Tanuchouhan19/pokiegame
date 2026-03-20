// first  create context
import { createContext, useReducer } from "react";
import PokeReducer from "./PokeReducer";

  const PokeContext = createContext()

// second make provider
export const PokeProvider =({children})=>{
     
    // fourth ,making state to provide data of poke card from context
    const initialState = {
        score: 70,
        life: 3,
        pokemon : null,
        visibility : false
    }

    // Fifth start reducer state
    const [state , dispatch]=useReducer(PokeReducer, initialState)

    // third return provider
    return(
       <PokeContext.Provider value={{...state, dispatch}}>
           {children}
       </PokeContext.Provider>                                   
    )
}



export default PokeContext