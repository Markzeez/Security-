import React from "react";

const techWords = [
  "Kosoko Street",
  "Shobowale Street",
  "Lagos Street",
  "Abeokuta Street",
  "Adedosu Street",
  "Bankole Street",
  "Adepegba Street",
  "Olanrewaju Street",
  "Suru Street",
  "Otubu Street",
];

const colors = [
  "text-gray-100",
  "text-gray-100",
  "text-gray-100",
  "text-gray-100",
  "text-gray-100",
  "text-gray-100",
  "text-gray-100",
  "text-gray-100",
];

interface ScrollingTextProps {
  direction?: "left" | "right";
}

function ScrollingText({
  direction = "left",
}: ScrollingTextProps) {
  const repeatedWords = [...techWords, ...techWords];

  return (
    <div className="w-full overflow-hidden whitespace-nowrap py-4 bg-black">
      <div
        className={`flex w-max ${
          direction === "left"
            ? "animate-marquee-left"
            : "animate-marquee-right"
        }`}
      >
        {repeatedWords.map((word, index) => (
          <span
            key={index}
            className={`px-4 font-thin text-sm tracking-wide ${
              colors[index % colors.length]
            }`}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ScrollingText;