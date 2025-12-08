import React, { useState } from 'react'
import Child from './Child';

export default function Parent() {
  const [count,setCount]=useState(0);
  const increment=()=>{setCount(count+1)}
  return (
    <div>
        <h2>This is a Parent Component </h2>
        <Child custombutton={increment}/>
        <h2>{count}</h2>
    </div>
  )
}
