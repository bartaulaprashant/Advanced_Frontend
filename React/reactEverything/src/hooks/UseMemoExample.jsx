
import { useState, useMemo } from "react"

//memoization is a method of caching the result of a function so that it doesn't have to be recalculated when the component re-renders.
//useMemo should only be used for expensive function calls because we have to call useMemo for everyrenders and the result is memoized(stored) in memory that might cause memory overheads for large applications
export const UseMemoExample=()=>{
       const [number , setNumber] = useState(1);
        const [dark, setDark] = useState(false);
        const doubleNumber=useMemo(()=>{
            return slowFunction(number);
        }, [number])//number is the dependency that will call this function again when changed

         const theme={
        backgroundColor: dark ? 'black' : 'white',
        color: dark ? 'white' : 'black'
    }
    return (
        <div style={theme}>
                   <input type="number" value={number} onChange={(e)=>setNumber(parseInt(e.target.value))} />
                   <button onClick={()=>setDark(prev=>!prev)}>Toggle Theme</button>
       
       <div >{doubleNumber}</div>
               </div>
    )
}

function slowFunction(num){
    console.log('calling slow function')
    for(let i=0;i<1000000000;i++){}
    return num*2;
}