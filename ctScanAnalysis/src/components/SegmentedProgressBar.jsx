import React from "react";

const SegmentedProgressBar = ({ progress }) => {
  const totalSegments = 22; // Total number of segments
  const filledSegments = Math.round((progress / 100) * totalSegments); // Calculate active segments

  return (
    <div className="relative w-64 h-32 mt-20">
      {/* Semicircular segments */}
      <div className="absolute inset-0 flex justify-center items-center">
        {Array.from({ length: totalSegments }).map((_, index) => {
          const angle = (180 / (totalSegments - 1)) * index - 90; // Calculate the angle for each segment
          return (
            <div
              key={index}
              className={`absolute w-2 h-8 rounded-lg ${
                index < filledSegments ? "bg-blue-500" : "bg-gray-300"
              }`}
              style={{
                transform: `rotate(${angle}deg) translate(0, -200%)`,
                transformOrigin: "bottom center",
              }}
            />
          );
        })}
      </div>

      {/* Center text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-black">{progress}%</span>
      </div>
    </div>
  );
};

export default SegmentedProgressBar;
