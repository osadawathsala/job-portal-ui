import { useId } from "react";

const positionClasses = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

const arrowClasses = {
  top: "top-full left-1/2 -translate-x-1/2 -mt-1 border-t-gray-900 dark:border-t-gray-700 border-x-transparent border-b-transparent",
  bottom: "bottom-full left-1/2 -translate-x-1/2 -mb-1 border-b-gray-900 dark:border-b-gray-700 border-x-transparent border-t-transparent",
  left: "left-full top-1/2 -translate-y-1/2 -ml-1 border-l-gray-900 dark:border-l-gray-700 border-y-transparent border-r-transparent",
  right: "right-full top-1/2 -translate-y-1/2 -mr-1 border-r-gray-900 dark:border-r-gray-700 border-y-transparent border-l-transparent",
};

const Tooltip = ({ text, children, position = "top", className = "" }) => {
  const tooltipId = useId();

  return (
    <span
      className={`group/tooltip relative inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 rounded-sm ${className}`}
      tabIndex={0}
      aria-describedby={tooltipId}
    >
      {children}
      <span
        id={tooltipId}
        role="tooltip"
        className={`pointer-events-none absolute z-50 w-56 max-w-[80vw] text-center whitespace-normal rounded-lg border border-gray-700 bg-gray-900 dark:bg-gray-800 px-3 py-2 text-xs font-sans font-normal leading-snug text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100 ${positionClasses[position]}`}
      >
        {text}
        <span className={`absolute h-0 w-0 border-4 ${arrowClasses[position]}`} aria-hidden="true"></span>
      </span>
    </span>
  );
};

export default Tooltip;
