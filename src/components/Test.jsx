import React, { useEffect, useState } from "react";

export const Test = () => {
  const [results, setResults] = useState("pintu");

  // This runs only once when the component mounts
  useEffect(() => {
    console.log("useEffect ran once on mount!");
  }, []);

  const handleClick = () => {
    setResults("Updated by useEffect Button");
  };

  return (
    <>
      <span>{results}</span>
      <button onClick={handleClick}>Test useEffect</button>
    </>
  );
};
