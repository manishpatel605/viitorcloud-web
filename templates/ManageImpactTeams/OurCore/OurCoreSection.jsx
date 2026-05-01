import {Typography } from "@/packages/core";
export default function OurCoreSection({ ourCore }) {
  return (
    <section className="section xl:py-20 py-10 bg-grey-200 overflow-hidden">
      <Typography className="text-center text-black-900 mb-10" size={54}>
        {ourCore.title}
      </Typography>
      <div className="container">
      {ourCore.card.map(({ number, textBold, text2 }, index) => (
         <div key={index} className="flex flex-col gap-4 mb-5">
         <div
           className="bg-white flex flex-col md:flex-row items-start md:items-center p-6 rounded-lg shadow-sm gap-1.5 md:gap-4"
         >
           <span className="text-[1.2rem] font-bold text-black-900">{number}</span>
           <div className="md:w-80 md:max-w-1/2">
             <h2 className="md:text-lg font-semibold text-black-900 text-xl uppercase">{textBold}</h2>
           </div>
           <div className="flex-1">
             <p className="text-xs md:text-sm text-gray-600">
               {text2}
             </p>
           </div>
         </div>
     </div>
        ))}
    </div>
    </section>
  );
}