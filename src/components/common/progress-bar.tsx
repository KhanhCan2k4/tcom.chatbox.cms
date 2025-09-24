import React, { useEffect, useState } from "react";
import { Colors } from "../../constants/color";

type ProgressBarProps = {
  value: number;
};

const ProgressBar: React.FC<ProgressBarProps> = ({ value }) => {
  const safeValue = Math.max(0, Math.min(1, value));
  const [percent, setPercent] = useState(0);

  let level;
  if (percent < 10) {
    level = Colors.red;
  } else if (percent < 100) {
    level = Colors.yellow;
  } else {
    level = Colors.green;
  }

  useEffect(() => {
    setPercent(Math.round(safeValue * 100));
  }, []);

  return (
    <div className="w-full h-5 bg-gray-200 rounded-2xl shadow-sm">
      <div
        className={`bg-${level} h-full relative transition-all duration-500 ease-in-out rounded-2xl`}
        style={{ width: `${Math.max(2, percent)}%`, background: level[200] }}
      >
        <span
          className="absolute w-7 h-7 right-0 text-[8px] font-medium rounded-full -translate-y-1/6 flex items-center justify-center"
          style={{ background: level[300], color: level[700] }}
        >
          {percent}%
        </span>
      </div>
    </div>
  );
};

export default ProgressBar;
