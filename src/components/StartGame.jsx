

const StartGame = ({toggle}) => {
    return (
        <>
        <div className="h-screen flex flex-row items-center justify-center">
            <div>
            <img src="/assets/dice.png" className="w-[50em]" />
            </div>
            <div className="flex flex-col gap-6">
            <h1 className="text-7xl font-bold">DICE GAME</h1>
            <button
                onClick={toggle}
                className="bg-black text-white hover:bg-white hover:border hover:text-black w-45 h-9 rounded-md self-end"
            >
                Play Now
            </button>
            </div>
        </div>
        </>
    );
};

export default StartGame;
