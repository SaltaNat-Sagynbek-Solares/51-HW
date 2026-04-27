import './App.css'
import Circle from "./Circle.tsx";
import {useState} from "react";
import Button from "./Button.tsx";

const startFixNums = [5, 11, 16, 23, 32];

const getRandomNumber = () => {
    return Array.from({length: 5}, () => {
        return Math.floor(Math.random() * 32) + 5;
    }).sort((a, b) => a - b);
};

const App = () => {
    const [numbers, setNumbers] = useState(startFixNums);

    const buttonClick = () => {
        setNumbers(getRandomNumber());
    }

    return (
        <>
            <h1>Lottery Lucky Numbers</h1>
            <div>
                <Button onClick={buttonClick} label="New numbers"/>
            </div>
            <div className="container">
                {numbers.map((num, index) => (
                    <Circle key={index} number={num}/>
                ))}
            </div>
        </>
    )
};

export default App
