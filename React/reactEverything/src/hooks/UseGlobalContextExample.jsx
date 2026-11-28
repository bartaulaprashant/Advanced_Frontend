import {useState,  createContext, useContext } from "react"

//this is created context
const GlobalStateContext=createContext();

//this is a provider component that we can use to provide the context. in broader context we use it as 
/*
export const GlobalStateProvider = ({ children }) => {
  const [isToggle, setIsToggle] = useState(false);

  return (
    <GlobalStateContext.Provider value={{ isToggle, setIsToggle }}>
      {children}
    </GlobalStateContext.Provider>
  );
};

Then we wrap our App somponent in this provider as:
// main.jsx or index.js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { GlobalStateProvider } from "./context/GlobalContext"; // <-- import provider

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GlobalStateProvider>
      <App />
    </GlobalStateProvider>
  </React.StrictMode>
);

*/
export const UseGlobalContextExample=()=>{
    const [isToggle, setIsToggle]= useState(false);//not needed now we have context
    return (

        //this specifies which component can access the context we created. Everything inside the provider will have access to composition of states  we put in the context. we provides those state to through the provider using the value parameter 
        <GlobalStateContext.Provider value={{isToggle, setIsToggle}} >
        <div>
            <h1>Parent Component</h1>
            <ChildToggle/>
        </div>
        </GlobalStateContext.Provider>
    )
}

//we dont have to pass props through main component we can access the states directly through the context.
const ChildToggle=()=>{
    const {isToggle, setIsToggle}=useContext(GlobalStateContext);
    return <div>
    <button onClick={()=>setIsToggle(prev=>!prev)}>Toggle state: {isToggle?"ON":"OFF"} </button>
    </div>
}