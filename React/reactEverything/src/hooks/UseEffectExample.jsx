import React, {useState, useEffect, useRef} from 'react'

/*
The useEffect hook in React is used to perform side effects in functional components. Side effects are anything that interacts with the "outside world" from your component, beyond just rendering UI.To synchronize your component with an external system.To run code after every render (or after specific dependencies change).To clean up resources when a component unmounts.
*/
export const UseEffectExample=()=>{
    return (
        <div>
            <UserProfile userId="123" />
            <MyComponent/>
            <WindowWidth/>
            <Timer/>
        </div>
    )
} 

// 1. Data Fetchign 
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://api.example.com/users/${userId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setUser(data);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
    // The fetchUser function is called inside useEffect. The [userId] dependency array ensures that the effect only re-runs if userId changes. Without it, it would re-run on every render, leading to unnecessary API calls.
  }, [userId]); // Re-run when userId changes

  if (loading) return <p>Loading user...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!user) return null; // Or some default state

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
    </div>
  );
}

// 2. DOM Manipulation (Directly): When you need to interact with the DOM outside of React's declarative rendering (e.g., setting a document title, focusing an input).
function MyComponent() {
  const inputRef = useRef(null);

  useEffect(() => {
    document.title = 'My Awesome Page';
    // Focus the input field when the component mounts
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []); // Empty dependency array means it runs only once after the initial render

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Focus me!" />
    </div>
  );
}

// 3.Subscriptions and Event Listeners: Setting up and cleaning up event listeners (e.g., window resize, scroll events, WebSocket connections).
function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup function: This runs when the component unmounts
    // or before the effect re-runs if dependencies change
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // Empty dependency array: runs once on mount, cleans up on unmount

  return (
    <div>
      <p>Window width: {width}px</p>
    </div>
  );
}

// 4. Timers (setTimeout, setInterval): Managing timers.
function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount(prevCount => prevCount + 1);
    }, 1000);

    // Cleanup function to clear the interval
    return () => clearInterval(intervalId);
  }, []); // Runs once on mount, cleans up on unmount

  return (
    <div>
      <p>Count: {count}</p>
    </div>
  );
}

//5. Logging and Debugging: Observing changes in props or state.
// function MyComponent({ prop1, prop2 }) {
//   useEffect(() => {
//     console.log('prop1 changed:', prop1);
//   }, [prop1]); // Log when prop1 changes

//   useEffect(() => {
//     console.log('prop2 or prop1 changed:', prop2, prop1);
//   }, [prop2, prop1]); // Log when either prop2 or prop1 changes

//   return <div>...</div>;
// }