"use client";
import Link from "next/link";
import Card from "./Card";

function DigitalCard({ experience, index }) {
  const { path } = experience ?? {};
  return (
    <div className="overflow-hidden">
      {path ? (
        <Link href={path} passHref>
          <Card experience={experience} />
        </Link>
      ) : (
        <Card experience={experience} />
      )}
    </div>
  );
}

export default DigitalCard;
