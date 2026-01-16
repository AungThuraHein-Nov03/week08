import { useState, useEffect } from "react";
export default function Timer() {
 const [count, setCount] = useState(0);
 useEffect(() => {
 setTimeout(() => {
 setCount(count + 1);
 }, 1000);
 }, [count]);
 return (
 <>
 <h1>I've render {count} times</h1>
 </>
 )
} 