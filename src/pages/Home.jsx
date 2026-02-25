import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  //logic

  const history = useNavigate()
  return (
    <div>Home
      <button type = "button" onClick={() => history("/Chat")} > chat페이지로 이동
      </button>
    </div> 
  )
}

export default Home