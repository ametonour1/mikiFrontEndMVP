import React from "react";

interface MascotProps {
  size?: number; // optional prop to adjust size
}

const Mascot: React.FC<MascotProps> = ({ size = 80 }) => {
  return (
    <div
      className={`w-[${size}px] h-[${size}px] bg-green-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer animate-bounce`}
      title="Click me!"
    >
      🐶
    </div>
  );
};

export default Mascot;
