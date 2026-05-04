import React from 'react'
import Child from './Child'

const Parent = (props) => {
    const name = "Manpreet Kaur";
    const age = 20;
  return (
    <div>
        <Child>
          <p>{props.name}:{props.age}</p>
        </Child>
    </div>
  )
}

export default Parent

