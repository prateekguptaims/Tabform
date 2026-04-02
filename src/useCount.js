import React from "react";
export function useCount() {
  const [count, setCount] = React.useState(0);
  const increment = () => {
    setCount((prev) => prev + 1);
  };
  const decremant = () => {
    setCount((prev) => prev - 1);
  };
  return { increment, decremant, count };
}
