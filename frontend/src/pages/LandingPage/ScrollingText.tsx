import React from 'react';

const techWords = [
  'Kosoko Street',
  'Shobowale Street',
  'Lagos Street',
  'Abeokuta Street',
  'Adedosu Street',
  'Bankole Street',
  'Adepegba Street',
  'Olanrewaju Street',
  'Suru Street',
  'Otubu Street',
];

const colors = [
  'text-gray-100',
  'text-gray-100',
  'text-gray-100',
  'text-gray-100',
  'text-gray-100',
  'text-gray-100',
  'text-gray-100',
  'text-gray-100',
];

function ScrollingText({ direction = 'left' }) {
  const rowContent = techWords.map((word, index) => (
    <span
      key={index}
      className={`px-4 font-thin text-sm tracking-wide ${colors[index % colors.length]}`}
    >
      {word}
    </span>
  ));

  return (
    <div className="w-full overflow-hidden whitespace-nowrap py-4 ">
      <div
        className={`inline-block ${
          direction === 'left'
            ? 'animate-marquee-right'
            : 'animate-marquee-left'
        }`}
      >
        {rowContent}
      </div>
    </div>
  );
}

export default ScrollingText;