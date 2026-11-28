import { useState, useCallback } from "react"
import List from "./List"

//useCallback is a React Hook that memoizes a function — it remembers the same function instance between renders unless its dependencies change.Use callback returns entire function but useMemo returns the result of the function only
 export const UseCallbackExample=()=>{
    const [number , setNumber] = useState(1);
    const [dark, setDark] = useState(false);


    //default case
    // const getItems=()=>{
    //     return [number, number+1, number+2];
    // }

    //useCallbackCase
     const getItems=useCallback(()=>{
        return [number, number+1, number+2];
    }, [number])//number is the dependency that will call this functio when changed

    const theme={
        backgroundColor: dark ? 'black' : 'white',
        color: dark ? 'white' : 'black'
    }
    return (
        <div style={theme}>
            <input type="number" value={number} onChange={(e)=>setNumber(parseInt(e.target.value))} />
            <button onClick={()=>setDark(prev=>!prev)}>Toggle Theme</button>

            {/* in this case when we change the number inthe input field the getItems field gets called and updating items print from the child component but the problem is the updating items will run or in other words the child component will rerender even when we toggle the theme because the parent component has rerendered so the child component will also rerender. In such cases useCallback can be used  */}
            <List getItems={getItems}/>
        </div>
    )
}