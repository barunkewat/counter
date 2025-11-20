import { useState } from "react";

export default function AnimatedCounter() {
  const [count, setCount] = useState(0);
  const [prevCount, setPrevCount] = useState(0);
  const [direction, setDirection] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);

  const startAnimation = (dir) => {
    if (isAnimating) return; // Prevent double triggering

    setDirection(dir);
    setIsAnimating(true);

    setTimeout(() => {
      setDirection("");
      setIsAnimating(false);
    }, 300);
  };

  const updateCount = (newValue, dir) => {
    setPrevCount(count);
    setCount(newValue);
    startAnimation(dir);
  };

  const increment = () => updateCount(count + 1, "up");
  const decrement = () => updateCount(count - 1, "down");

  const reset = () => {
    const dir = count > 0 ? "down" : "up";
    updateCount(0, dir);
  };

  const getDigits = (num) => Math.abs(num).toString().split("").map(Number);

  const padDigits = (arr, len) => {
    return new Array(len - arr.length).fill(0).concat(arr);
  };

  const renderDigits = () => {
    const curr = getDigits(count);
    const prev = getDigits(prevCount);

    const maxLen = Math.max(curr.length, prev.length);
    const currDigits = padDigits(curr, maxLen);
    const prevDigits = padDigits(prev, maxLen);

    const isNegative = count < 0;

    return (
      <div className="flex items-center justify-center">
        {isNegative && (
          <span
            className={`text-4xl font-bold text-black ${
              direction === "up"
                ? "slide-in-bottom"
                : direction === "down"
                ? "slide-in-top"
                : ""
            }`}
          >
            −
          </span>
        )}

        {currDigits.map((digit, idx) => {
          const previous = prevDigits[idx];
          const animate = direction && digit !== previous;

          return (
            <div
              key={idx}
              className="relative w-6 h-fit flex justify-center overflow-hidden"
            >
              {animate && (
                <div
                  className={`absolute text-4xl font-semibold text-black ${
                    direction === "up" ? "slide-up" : "slide-down"
                  }`}
                >
                  {previous}
                </div>
              )}

              <div
                className={`text-4xl font-semibold text-black ${
                  animate
                    ? direction === "up"
                      ? "slide-in-bottom"
                      : "slide-in-top"
                    : ""
                }`}
              >
                {digit}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="border-2 border-black rounded-xl p-10 shadow-lg max-w-md w-full bg-white">
        <h1 className="text-4xl font-bold text-center mb-8 text-black">
          Counter
        </h1>

        <div className="border border-black rounded-lg p-4 mb-8 min-h-[70px] flex items-center justify-center">
          {renderDigits()}
        </div>

        <div className="flex justify-between gap-4">
          <button
            onClick={decrement}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg shadow-md transition"
          >
            −
          </button>

          <button
            onClick={reset}
            className="border-2 border-black text-black hover:bg-black hover:text-white font-bold py-2 px-6 rounded-lg shadow-md transition"
          >
            Reset
          </button>

          <button
            onClick={increment}
            className="flex-1 bg-green-700 hover:bg-green-800 text-white font-bold py-2 rounded-lg shadow-md transition"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
