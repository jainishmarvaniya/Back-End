"use client"
import React, { useState } from 'react'

function Clientpage() {
    const [count, setCount] = useState(0)
  return (
    <div>
        <h1>Client Component</h1>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)} className='btn btn-danger'>Increment</button>
    </div>
  )
}

export default Clientpage
