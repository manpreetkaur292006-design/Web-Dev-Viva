import React from 'react'
import Parent from './Parent'

const Child = (props) => {
  return (
    <div>
      <h1>
        {props.name}
        {props.age}
      </h1>
    </div>
  )
}

export default Child