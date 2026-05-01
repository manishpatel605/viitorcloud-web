import React from "react";

export default function ArrowBottomGrey(props) {
  const { pathFill, ...rest } = props;
  return (
    <svg
      width="12"
      height="7"
      viewBox="0 0 12 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}>
      <path
        d="M0 0.875913L0.875913 0L6 5.16789L11.1241 0L12 0.875913L6 6.87592L0 0.875913Z"
        fill="currentColor"
      />
    </svg>
  );
}
