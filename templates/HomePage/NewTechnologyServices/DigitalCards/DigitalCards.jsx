"use client";
import Link from "next/link";
import Card from "./Card";

function DigitalCards({ experience, index }) {
  const { path } = experience ?? {};
  return (
    <div className="overflow-hidden rounded-lg">
      {path ? (
        //<Link href={path} passHref target="_blank">
        <Card experience={experience} index={index} />
      ) : (
        //</Link>
        <Card experience={experience} />
      )}
    </div>
  );
}

export default DigitalCards;
