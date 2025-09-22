import React, { useState } from 'react'

export default function Greet() {
    let [name, setName] = useState("Charan");
    let toggle = true;
    const update = ()=>{
        if(toggle) {
            setName("Teja");
            toggle = false;
        } else {
            setName("Charan")
            toggle = true;
        }
        
    }
  return (
    <div>
        <h1>Hello {name} </h1>
        <button onClick={update}>Click</button>
    </div>
  )
}
