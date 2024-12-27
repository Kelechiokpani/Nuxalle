import { useEffect, useState } from "react";

export const ScrollIndicator: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setProgress(40);
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className=" w-[300px] h-[15px] md:w-[700px] md:h-[18px] rounded-[50px] bg-gray-300">
      <div
        className="h-full bg-blue-500 rounded-[50px] transition-all duration-700 ease-in-out"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};
