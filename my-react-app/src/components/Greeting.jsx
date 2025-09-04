import React from 'react'

const Greeting = () => {
  const name = 'Harish';
  return (
    <div>
    <h1>Greeting</h1>
    <p>{name}</p>
    <p>{Date()}</p>
    </div>
  )
}

export default Greeting;