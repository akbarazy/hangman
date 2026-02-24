import { useEffect, useState } from "react";
import wordsList from "./assets/wordsList.json";
import Drawing from "./components/Drawing";
import Words from "./components/Words";
import Keyboard from "./components/Keyboard";

export default function Home() {
  const [wordGuess, setWordGuess] = useState(
    wordsList[Math.floor(Math.random() * wordsList.length)]
  );
  const [yourGuess, setYourGuess] = useState<string[]>([]);
  const [menu, setMenu] = useState("PLAY");

  let correctLetter = yourGuess.filter((letter) => {
    for (let i = 0; i < wordGuess.length; i++) {
      if (wordGuess[i] === letter) {
        return true;
      }
    }
  });
  let incorrectNumber =
    yourGuess.length > 0 ? yourGuess.length - correctLetter.length : 0;

  function addYourGuess(letter: string) {
    if (yourGuess.includes(letter)) return;
    if (incorrectNumber < 7) {
      setYourGuess([...yourGuess, letter]);
    }
  }

  function startGame() {
    correctLetter = []
    incorrectNumber = 0
    setYourGuess([])
    setWordGuess(wordsList[Math.floor(Math.random() * wordsList.length)])
    setMenu("LOADING")

    const timeout = setTimeout(() => {
      setMenu("GAME")
    }, 500);
  }

  function endGame() {
    let winner = isWin();
    if (incorrectNumber === 7 || winner) {
      const timeout = setTimeout(() => {
          setMenu("RESTART")
      }, 2000);
    }
  }

  function isWin() {
    let winner = yourGuess.length !== 0 ? wordGuess.split("").map(letter => {
      for (let i = 0; i < yourGuess.length; i++) {
        if (letter === yourGuess[i]) {
          return true
        }
      }
      return false
    }) : [false];

    for (let i = 0; i < winner.length; i++) {
      if (!winner[i]) {
        return false
      }
    }
    return true
  }

  useEffect(() => {
    function eventHandler(e: KeyboardEvent) {
      const key = e.key;
      if (!key.match(/^[a-z]$/)) return;
      addYourGuess(key);
    }

    document.addEventListener("keypress", eventHandler);
    endGame();

    return () => {
      document.removeEventListener("keypress", eventHandler);
    };
  }, [yourGuess]);

  return (
    <div className="max-w-5xl flex flex-col justify-center items-center gap-x-12 rounded-xl relative overflow-hidden">
      <div className={`w-full h-full p-8 absolute bg-white/30 text-slate-500 flex flex-col justify-center items-center z-[1] ${menu === "GAME" ? "-top-96" : "top-0"}`}>
        <h1 className="font-bold text-8xl tracking-[1rem] w-fit pl-4">
          HANGMAN
        </h1>
        <p className="text-3xl w-fit">SAVE THE INNOCENT MAN FROM HANGING LAW</p>
        <button className="cursor-pointer bg-slate-500 text-white px-8 py-2 rounded-lg mx-auto mt-12 hover:bg-slate-600 focus:outline-0" onClick={() => startGame()}>
          {menu}
        </button>
      </div>
      <div className={`w-full h-full flex justify-center items-center bg-white/30 p-8 ${menu === "GAME" ? "opacity-100" : "opacity-0"}`}>
        <div>
          <Drawing incorrectNumber={incorrectNumber} />
        </div>
        <div className="grow flex flex-col gap-y-8">
          <Words
            wordGuess={wordGuess}
            correctLetter={correctLetter}
            reveal={incorrectNumber === 7 && true}
          />
          <Keyboard
            yourGuess={yourGuess}
            correctLetter={correctLetter}
            incorrectNumber={incorrectNumber}
            addYourGuess={addYourGuess}
            isWin={isWin}
          />
        </div>
      </div>
    </div>
  );
}
