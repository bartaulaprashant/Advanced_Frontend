import React, {useState, memo} from 'react'
//memo is a higher order component that is used to memoize a component
//Downside of memo is that: : If a primitive prop(string, numbers, boolean) changes its value, the child re-renders. If it stays the same, it doesn't.
//  This is where it gets tricky. If you pass a new object, array, or function reference on every parent re-render, even if the contents of the object/array or the logic of the function are the same, React.memo will see it as a change because the reference in memory is different. This is a common source of unnecessary re-renders with React.memo.

export default function ReactMemo() {
    const [count, setCount] = useState(1);

    const handleIncrease=()=>{
        setCount(count+1);
    }
  return (
    <div>
        <h1>React.memo()</h1>
        <button onClick={handleIncrease}> Count is {count}</button>
        {/* <Child/> */}

        {/* after we use memoized child it doesnot rerender  */}
        <MemoizedChild/>
    </div>
  )
}

//here in default this child component will rerender every time the count is changed because in react if the parent component rerenders the child component will rerender as well. So to solve this problem we use React.memo to memoize the child component that has heavy calculation or has lot of DOm elements
function Child(){
    console.log('child component rendered');
    return <div>Child Component</div>
}

const MemoizedChild=memo(Child);
// or like this if you dont want to import memo from react then you can directly use memoizedChild=React.memo(Child)

