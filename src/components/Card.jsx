// react snippet 활용 rafce
import React from 'react'  

const Card = ({ username="사용자", discount=0, onButtonClick }) => {
  // logic
  // const username = "김완수";
  const cardClass = "card-wrap";

  // view(html)
  return (
    <div className={cardClass}>
      <p>반갑습니다. {username}님</p>
      { discount ? <p>할인율 {discount}%</p> : ""} 
            
      <button type ="button" onClick={ () => onButtonClick(username) } >  {/*버튼 이벤트를 통해 부모<->자식 간 데이터 송수신*/}
          바로가기
      </button>
    </div>
  )
}

//다른 콤포넌트에서도 해당 컴포넌트를 사용할 수 있도록 가능하게 해주는 문구
export default Card