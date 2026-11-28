import React, {useState} from 'react'

export const UseStateExample=()=>{
    const [count, setCount]= useState(0);

    return(
        <div>
            <p>{count}</p>
            <button onClick={()=> setCount(prev=>prev+1)}>Increment</button>
            <button onClick={()=>setCount(prev=>prev-1)}>decrement</button>
        </div>
    )
}   