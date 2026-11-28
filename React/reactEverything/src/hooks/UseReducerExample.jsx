import { useReducer } from "react"

//use reducer when you have to perform various operation on the same state. Like you want to handle user input in form in different input fields
const reducer=(CountState, action)=>{
    switch (action.type){
        case "INCREMENT":
            return {count:CountState.count+1};
        case "DECREMENT":
            return {count:CountState.count-1};
         default: 
            return console.log('non action type');
    }
}
export const UseReducerExample=()=>{
    //reducer is a function that returns the new state
    const [CountState, dispatch]=useReducer(reducer, {count:0})
    return (
        <div>
            {/* this is how you access the state through useReducer */}
            <p>Count: {CountState.count}</p>
            <button onClick={()=>dispatch({type:"INCREMENT"})}>Increment</button>
            <button onClick={()=>dispatch({type:"DECREMENT"})}>Increment</button>
        </div>
    )
}