"use client";
import ProjectMatchForm from "./ProjectMatchForm";
import { Toaster } from "react-hot-toast";

function SeehowWeCanHelpYouReachYourGoals({
  seehowWeCanHelpYouReachYourGoals,
}) {
  return (
    <section className="py-16 bg-[#1D1D1D]">
      <div className="container mx-auto">
        <ProjectMatchForm
          seehowWeCanHelpYouReachYourGoals={seehowWeCanHelpYouReachYourGoals}
        />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#4F46E5",
              color: "#fff",
              padding: "16px",
              borderRadius: "8px",
            },
          }}
        />
      </div>
    </section>
  );
}

export default SeehowWeCanHelpYouReachYourGoals;
