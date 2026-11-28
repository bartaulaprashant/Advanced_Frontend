- Use react fragments to return mutliple components
- props are properties of an object. They are like custom propertie of any components. you can send any data through props like data, strings, state and even components
  <parent><child/> </parent> by defining your components like this the children can be passed as a prop through children props as:
  function parent(props) or function parent({children, otherProps}){
  return <div>{props.children} or {children}</div>
  }

- This approach of better organizing components is called COMPOSITION
- key prop is just used to identify each component uniquely
- React rendering steps:

  - firstly react monitors if any state of that component has changed, then updates the virtual DOM which is faster because react using diffing algorithm to identify changes that has been made comparing with the previous version of the virtual DOM, once the change is identified react uses a process called Reconciliation where it updates the real Dom with minimum changes to make the process faster.

- Controlled component: A controlled component in React (and similar declarative UI libraries) is an input form element whose value is controlled by React state. This means that the input's value is always driven by the data in your component's state, rather than the input managing its own internal state.

- strict mode: Strict mode is a special component that tells us about our mistakes as we make our react app. it teaches us to prevent errors during development. We wrap strict component around our App component which is really convenient

- Portals: Normally in React, components render into their parent DOM node. But sometimes you need to render a component outside the current hierarchy, for example: Modals / Dialogs,Tooltips, Dropdowns,Toast notifications. If you render these elements normally, they might get hidden due to overflow: hidden, stacking context issues (z-index), or CSS problems. Portals fix this
  Model.js
  import React from 'react';

            import ReactDOM from 'react-dom';

            const portalRoot = document.getElementById('portal-root');

            export default function Modal({ children }) {
            return ReactDOM.createPortal(

            <div className="modal-background">
            <div className="modal-content">
            {children}
            </div>
            </div>,
            portalRoot
            );
            }

        App.js
            import React, { useState } from 'react';
            import Modal from './Modal';

            function App() {
            const [isOpen, setIsOpen] = useState(false);

            return (
            <div>
            <h1>Hello from App</h1>
            <button onClick={() => setIsOpen(true)}>Open Modal</button>
            {isOpen && (
            <Modal>
            <h2>I'm in a portal!</h2>
            <button onClick={() => setIsOpen(false)}>Close</button>
            </Modal>
            )}
            </div>
            );
            }

            export default App;

- Suspense: Suspense lets you wait ("suspend") rendering while some async operation is in progress — like data loading or lazy-loading components.Mostly used for lazy loading components.
        1. Lazy loading component
            import React, { Suspense, lazy } from 'react';

            const LazyComponent = lazy(() => import('./MyComponent'));

            function App() {
            return (
            <div>
            <h1>Hello</h1>
            <Suspense fallback={<p>Loading component...</p>}>
            <LazyComponent />
            </Suspense>
            </div>
            );
            }
        2. With Data Fetching (React 18+ and frameworks like Next.js or Relay or react query, not with general useEffect operation)
            <Suspense fallback={<LoadingSpinner />}>
            <UserProfile />
            </Suspense>

- error boundary- Error boundaries are special React components that catch JavaScript errors anywhere in their child component tree, log them, and display a fallback UI instead of crashing the entire application.
        npm install react-error-boundary

        import { ErrorBoundary } from 'react-error-boundary';

        function ErrorFallback({ error, resetErrorBoundary }) {
        return (
            <div role="alert">
            <p>Something went wrong:</p>
            <pre>{error.message}</pre>
            <button onClick={resetErrorBoundary}>Try again</button>
            </div>
        );
        }

        function BuggyComponent() {
        throw new Error('Boom!');
        return <div>Will not render</div>;
        }

        export default function App() {
        return (
            <ErrorBoundary
            FallbackComponent={ErrorFallback}
            onReset={() => {
                // reset the state of your app so the error doesn't happen again
            }}
            >
            <BuggyComponent />
            </ErrorBoundary>
        );
        }


They were introduced in React 16 to gracefully handle runtime errors in rendering, lifecycle methods, and constructors of child components.
- Pure components: Given the same inputs, it always produces the same output and has no side effects, If its props and state haven't changed, its render method (for class components) or its functional component body will return the exact same JSX output. like a simple text displaying component. here is an example 

        Impure component
        function Footer() {
    const [username, setUsername] = useState('');

    useEffect(() => {
        const user = localStorage.getItem('user');
        setUsername(user);
    }, []);


        Pure component
            function Footer({ year }) {
        return <footer>© {year} All rights reserved.</footer>;
        }


    return <footer>Welcome back, {username}!</footer>;
- Impure components- impure components provides different output even for same input due to other global factors int he VDOM  like a card component.

- Constants folders hold static data for displaying mock dynamic content. 
- Utils folder holds image imports, custom hooks and other things
- extract logic from components, like useAuth, useDebounce, useForm
- break large components into smaller component chunks