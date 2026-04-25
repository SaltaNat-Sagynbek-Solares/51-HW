
import './App.css'
import Circle from "./Circle.tsx";

const App = () => {
    const getRandomNumber = Array.from({length: 5}, ()=>{
        return Math.floor(Math.random() * 32 ) + 5
    });

    getRandomNumber.sort((a,b) => a -b);

  return (
    <>
        {getRandomNumber.map((num, index) =>(
            <Circle key={index} number={num}/>

        ))}
    </>
  )
};

export default App
