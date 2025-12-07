import React, { useState } from "react";
import DiceRoll from "./DiceRoll";

const GamePlay = () => {
    const [rolledNumber, setRolledNumber] = useState(1);
    const [selectedNumber, setSelectedNumber] = useState(0);
    const [score, setScore] = useState(0);
    const [error, setError] = useState("")
    const data = [1, 2, 3, 4, 5, 6];
    const handleNumSelect = (e) => {
        setSelectedNumber(e.target.value);
    };
    return (
        <>
            <div className="flex flex-row justify-between p-10">
                <div>
                <h1 className="text-8xl font-semibold">{`${score}`}</h1>
                <h3 className="text-xl font-medium">Total Score</h3>
                </div>
                <div className="flex flex-col h-14 gap-5">
                    <div className="flex flex-row gap-5">
                        {data.map((num, index) => (
                        <button
                            onClick={handleNumSelect}
                            key={index}
                            value={num}
                            className={`hover:bg-black hover:text-white border-2 px-6 text-xl py-4 font-bold self-center ${selectedNumber == num? "bg-black text-white" : "bg-white text-black"}`} 
                        >
                            {num}
                        </button>
                        ))}
                    </div>
                    {error? <h2 className="text-red-700 font-semibold text-lg">Please select a number</h2> : ""}
                    <div className="font-bold text-xl self-end">
                        Select Number
                    </div>
                </div>
            </div>
            <div className="flex flex-col">
                <DiceRoll rolledNumber={rolledNumber} setRolledNumber={setRolledNumber} selectedNumber={selectedNumber} setScore={setScore} setError={setError} setSelectedNumber={setSelectedNumber} />
            </div>
        </>
    );
};

export default GamePlay;
