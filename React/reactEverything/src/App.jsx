import React, {Suspense} from "react";
// import {UseStateExample} from './hooks/UseStateExample.jsx'
// import { UseEffectExample } from './hooks/UseEffectExample'
// import { UseGlobalContextExample } from './hooks/UseGlobalContextExample'
// import {UseReducerExample} from './hooks/UseReducerExample'
// import { UseRefExample } from './hooks/UseRefExample'
// import { UseTransitionExample } from './hooks/UseTransitionExample'
// import { UseCallbackExample } from './hooks/UseCallbackExample'
// import { UseMemoExample } from './hooks/UseMemoExample'
// import ReactMemo from './ReactMemo.jsx'
// import HigherOrderComponent from './HigherOrderComponent'

//lazy loading component in react
const HigherOrderComponent = React.lazy(() => import("./HigherOrderComponent"));

export default function App() {
  return (
    <div>
      {/* <UseStateExample/> */}
      {/* <UseEffectExample/> */}
      {/* <UseGlobalContextExample/> */}
      {/* <UseReducerExample/> */}
      {/* <UseRefExample/> */}
      {/* <UseTransitionExample/> */}
      {/* <UseCallbackExample/> */}
      {/* <UseMemoExample/> */}
      {/* <ReactMemo/> */}

      {/* code optimization with lazy loading and suspense  */}
      <Suspense fallback={<div>Loading...</div>}>
        <HigherOrderComponent />
      </Suspense>
    </div>
  );
}
