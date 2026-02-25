import Card from "./components/Card";
import Counter from "./components/Counter";

function App() {
  const handleClick = (username) => {
    console.log(`${username}님 클릭되었습니다.`);
  }

  return (
    <div className="App">
        <Card username={"김완수"} discount={15} onButtonClick={handleClick} />
        <Card username={"홍길동"} discount={20} onButtonClick={handleClick} />
        <Card username={"이순신"} discount={30} onButtonClick={handleClick} />
        <Card /> 
      {/* {  <Counter/> } */}
    </div>
  );
}

export default App;
