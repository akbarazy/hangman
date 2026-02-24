import lettersList from "../assets/lettersList.json";

type KeyboardProps = {
  yourGuess: string[];
  correctLetter: string[];
  incorrectNumber: number;
  addYourGuess: (letter: string) => void;
  isWin: () => boolean;
};

export default function Keyboard({
  yourGuess,
  correctLetter,
  incorrectNumber,
  addYourGuess,
  isWin
}: KeyboardProps) {
  const winner = isWin();

  return (
    <div className="grid grid-cols-8 gap-3 text-slate-500 font-bold">
      {lettersList.map((letter, index) => {
        let disable = "cursor-pointer bg-white/30 hover:bg-white/50";
        let correct = "border-0";

        for (let i = 0; i < yourGuess.length; i++) {
          if (letter === yourGuess[i]) {
            disable = "bg-slate-300 opacity-50";
            i = yourGuess.length;
          }
        }

        for (let i = 0; i < correctLetter.length; i++) {
          if (letter === correctLetter[i]) {
            correct = "box-shadow";
            i = correctLetter.length;
          }
        }

        return (
          <button
            className={`${
              incorrectNumber >= 7 || winner ? "bg-slate-300 opacity-50" : disable
            } ${correct} px-4 py-2 rounded-lg text-center uppercase text-xl focus:outline-0`}
            key={index}
            onClick={() => addYourGuess(letter)}
          >
            {letter}
          </button>
        );
      })}
    </div>
  );
}
