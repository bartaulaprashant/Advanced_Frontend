import { useRef, useState, useEffect } from "react"


//useRef is a React hook that gives you a mutable reference object which persists for the lifetime of the component.Access and manipulate DOM elements.Keep a mutable variable that doesn’t cause re-renders.

export const UseRefExample=()=>{
    return (
        <div>
            <FocusInput/>
            <RenderCounter/>
        </div>
    )
}
// 1. Accesing Dom elements 
function FocusInput() {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus();
  };

  return (
    <div className="p-4">
      <input ref={inputRef} type="text" placeholder="Click the button to focus me" />
      <button onClick={handleClick}>Focus Input</button>
    </div>
  );
}

// 2. Persisting Mutable Values (without re-rendering)
function RenderCounter() {
  const [count, setCount] = useState(0);
  //this will not trigger re-render and will persist across re-renders until the component unmounts
  const renderCount = useRef(1);

  useEffect(() => {
    renderCount.current += 1;
  });

  return (
    <div className="p-4">
      <p>Clicked: {count} times</p>
      <p>Rendered: {renderCount.current} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}