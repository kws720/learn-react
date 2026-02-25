import React, { useState } from 'react'


const Counter = () => {
  // logic
  // let num = 0;
  const [num, setNum] = useState(0) // num:변수, setNum:함수, 0:초기값

  const handleIncrease = () => {
    setNum(num+1);   
  }
  
  const handleDecrease = () => {
    setNum(num-1);
  }

  // view
  return (
    <div>
      <h1>{num}</h1>
        <div>
          <button type="button" onClick={handleIncrease}>+1</button>
          <button type="button" onClick={handleDecrease}>-1</button>
        </div>
    </div>
  )
}

export default Counter