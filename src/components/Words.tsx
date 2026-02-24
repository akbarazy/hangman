type WordsProps = {
  wordGuess: string;
  correctLetter: string[];
  reveal?: boolean;
};

export default function Words({
  wordGuess,
  correctLetter,
  reveal = false,
}: WordsProps) {
  function letterCheck(letter: string): string {
    if (reveal && correctLetter.length === 0) {
      return "visible text-slate-500 opacity-50";
    } else if (reveal === false && correctLetter.length === 0) {
      return "invisible";
    }

    let result = "invisible";
    for (let i = 0; i < correctLetter.length; i++) {
      if (correctLetter[i] === letter) {
        if (reveal) {
          result = "visible text-slate-500";
        } else {
          result = "visible";
        }
        i = correctLetter.length;
      } else if (i === correctLetter.length - 1) {
        if (reveal) {
          result = "visible text-slate-500 opacity-50";
        } else {
          result = "invisible";
        }
      }
    }
    return result;
  }

  return (
    <div className="flex gap-x-3 text-slate-500">
      {wordGuess.split("").map((letter, index) => (
        <div
          key={index}
          className="text-5xl font-bold border-b-7 w-10 py-2 uppercase text-center"
        >
          <span className={letterCheck(letter)}>{letter}</span>
        </div>
      ))}
    </div>
  );
}
