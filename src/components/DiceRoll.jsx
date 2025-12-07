import React, { useState } from "react";
import diceData from "../utils/diceData.js";

const DiceRoll = ({
  rolledNumber,
  setRolledNumber,
  selectedNumber,
  setSelectedNumber,
  setScore,
  setError,
}) => {
  const [showRules, setShowRules] = useState(false);
  const handleShowRules = () => {
    setShowRules(!showRules);
  };

  const handleResetButton = () => {
    setScore(0);
  };

  const randomNoGenerator = () => {
    if (!selectedNumber) {
      setError("Please select a number first!");
      return; 
    }
    setError(""); 
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    setRolledNumber(randomNumber);
    scoreCalculator(randomNumber);
    setSelectedNumber(0);
  };

  const scoreCalculator = (randomNumber) => {
    if (selectedNumber === randomNumber) {
      setScore((prev) => prev + Number(selectedNumber));
    } else {
      setScore((prev) => prev - 2);
    }
  };

  return (
    <div className="max-w-xl mx-auto gap-3 p-10">
      <div
        onClick={randomNoGenerator}
        className="flex justify-center mx-auto w-74 h-74"
      >
        <img src={diceData[rolledNumber]} />
      </div>
      <div className="flex flex-col gap-5 max-w-3xs mx-auto">
        <span className="text-2xl self-center mt-10 font-semibold">
          Click on dice to roll
        </span>
        <button
          onClick={handleResetButton}
          className="bg-white border-2 py-1 rounded-md text-black"
        >
          Reset Score
        </button>
        <button
          onClick={handleShowRules}
          className="bg-black py-1 rounded-md text-white"
        >
          {showRules ? "Hide Rules" : "Show Rules"}
        </button>
      </div>
      {showRules ? (
        <div className="bg-[#ddd9d9] p-6 rounded-md mx-auto mt-10">
          <h2 className="text-2xl font-bold mb-4">How to play dice game</h2>

          <div className="border border-gray-400 p-4 rounded-md">
            <p>Select any number</p>
            <p>Click on dice image</p>
            <p>
              After clicking on dice, if the selected number is equal to dice
              number you will get same points as dice
            </p>
            <p>If you get wrong guess then 2 points will be deducted</p>
          </div>
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default DiceRoll;