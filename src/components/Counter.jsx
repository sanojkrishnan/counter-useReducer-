import React, { useReducer } from 'react'

const reducer = (countState , action) => {       //function that makes useReducer work 
    if(action.type === "increment"){
         return {count : countState.count + 1 }
    }
    if(action.type === "decrement"){
         return {count : countState.count - 1 }
    }
}

function Counter() {
    const [countState , updater] = useReducer(reducer , {count : 0});  //useReducer example


    const incremeHandler = () => {
        updater({ type : "increment"})
    }

    const decremeHandler = () => {
        updater( {type: "decrement"} )
    }


  return (
    <>
    <div>
        <h1>{countState.count}</h1>
        <br/>
        <br/>
        <button onClick={incremeHandler}>Increment</button>
        <br/>
        <br/>
        <button onClick={decremeHandler}>Decriment</button>
    </div>
    </>
  )
}

export default Counter