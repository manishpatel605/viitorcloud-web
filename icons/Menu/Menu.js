export default function ArrowTop(props) {
  const { pathFill, ...rest } = props;
  return (
    // <svg
    //   xmlns="http://www.w3.org/2000/svg"
    //   width="24"
    //   height="24"
    //   viewBox="0 0 24 24"
    //   fill="none"
    //   {...rest}>
    //   <g clipPath="url(#clip0_2533_1259)">
    //     <path
    //       d="M2 18.3333H22V16.1111H2V18.3333ZM2 12.7778H22V10.5556H2V12.7778ZM2 5V7.22222H22V5H2Z"
    //       fill={pathFill}
    //     />
    //   </g>
    //   <defs>
    //     <clipPath id="clip0_2533_1259">
    //       <rect width="24" height="24" fill={pathFill} />
    //     </clipPath>
    //   </defs>
    // </svg>
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}>
      <rect width="24" height="24" rx="3" fill="#1D1D1D" />
      <path
        d="M18.9333 7.56522H5.06667C4.4776 7.56522 4 7.2148 4 6.78261C4 6.35041 4.4776 6 5.06667 6H18.9333C19.5224 6 20 6.35041 20 6.78261C20 7.2148 19.5224 7.56522 18.9333 7.56522Z"
        fill="white"
      />
      <path
        d="M18.9333 17.9998H5.06667C4.4776 17.9998 4 17.6494 4 17.2172C4 16.785 4.4776 16.4346 5.06667 16.4346H18.9333C19.5224 16.4346 20 16.785 20 17.2172C20 17.6494 19.5224 17.9998 18.9333 17.9998Z"
        fill="white"
      />
      <path
        d="M18.9333 12.783H5.06667C4.4776 12.783 4 12.4326 4 12.0004C4 11.5682 4.4776 11.2178 5.06667 11.2178H18.9333C19.5224 11.2178 20 11.5682 20 12.0004C20 12.4326 19.5224 12.783 18.9333 12.783Z"
        fill="white"
      />
    </svg>
  );
}
