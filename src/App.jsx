import React from 'react'
import Parent from './components/Props/Parent'
import Child from './components/Props/Child'
import FetchAPI from './components/FetchAPI/FetchAPI'

const App = () => {
  return (
    <div>
      <p>Question-1:</p>
      <Parent/>
      <Child/>
      <p>Question-2:</p>
      <FetchAPI/>
    </div>
  )
}

export default App