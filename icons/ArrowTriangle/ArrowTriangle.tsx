import React from "react";

export default function ArrowTriangle({ ...props }): React.JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="8"
      viewBox="0 0 14 8"
      fill="none"
      {...props}
    >
      <path d="M7 7.07527L14 0L0 0L7 7.07527Z" fill="currentColor" />
    </svg>
  );
}
