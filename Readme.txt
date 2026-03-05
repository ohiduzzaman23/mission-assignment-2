#1. What is JSX, and why is it used?
   Answer:
   JSX (JavaScript XML) is a syntax extension for JavaScript that looks like HTML but is used to describe UI in React.
  
#2. What is the difference between State and Props?
Answer:
   Props: Read-only, passed from parent to child, used to give data.
   State: Mutable (can change), managed inside the component, used for dynamic data.

#3. What is the useState hook, and how does it work?
Answer:
   useState lets functional components have state (dynamic data).
   Returns: [stateValue, setStateFunction]
   stateValue- current value
   setStateFunction- updates the value and re-renders the component

4. How can you share state between components in React?
Answer:
   Small apps: Lift state up → pass as props
   Medium apps: Context API → avoid prop drilling
   Large apps: State management libraries → centralized state

5. How is event handling done in React?
Answer:
   Use camelCase events
   Pass a function (not a string)
   Access event info via the event object