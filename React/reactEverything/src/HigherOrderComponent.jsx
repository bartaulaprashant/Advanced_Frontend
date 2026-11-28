import React from "react";

//A Higher-Order Component (HOC) in React is a function that takes a component and returns a new component with added functionality. It’s a pattern for reusing component logic, often used for cross-cutting concerns like authentication, theming, logging, etc. HOwever we use hooks nowadays to solve this problem
//It does not modify the original component.It returns a new component with additional props or behavior.HOCs are pure functions – given the same input, they return the same output.

/*
Always name HOCs like withSomething for readability, HOCs don’t pass refs by default. Use React.forwardRef if needed, They aren’t copied automatically. Use hoist-non-react-statics if you need them.
*/
export default function HigherOrderComponent() {
  return (
    <div>
      <MyComponentWithLogger name="Prashant" />
      <AnotherComponentWithAuth />
    </div>
  );
}
// 1. Loggin props additional functionality
const withLogger = (WrappedComponent) => {
  return (props) => {
    console.log("Props:", props);
    return <WrappedComponent {...props} />;
  };
};

// 2. Require authentication
const withAuth = (WrappedComponent) => {
  return (props) => {
    const isAuthenticated = false;

    if (!isAuthenticated) {
      return <p>Please login to continue.</p>;
    }

    //component will load with props only if user is authenticated other please login to continue text will be displayed
    return <WrappedComponent {...props} />;
  };
};

const MyComponent = (props) => {
  return <div>Hello {props.name}</div>;
};
const AnotherComponent=()=>{
    return <div>Another Component</div>;
}

const MyComponentWithLogger = withLogger(MyComponent);
const AnotherComponentWithAuth = withAuth(AnotherComponent);

