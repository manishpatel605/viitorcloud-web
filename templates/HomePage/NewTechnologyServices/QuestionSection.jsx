"use client";

import { ArrowRight } from "@/icons";
import { Button, Typography } from "@/packages/core";
import { useState } from "react";

const questions = [
  {
    id: 1,
    question: "What is your primary business goal?",
    options: [
      "Improve operational efficiency",
      "Enhance customer experience",
      "Drive innovation",
      "Reduce costs",
      "Scale operations",
    ],
  },
  {
    id: 2,
    question: "Which technology area interests you most?",
    options: [
      "Artificial Intelligence & Machine Learning",
      "Cloud Computing",
      "Digital Transformation",
      "Cybersecurity",
      "Data Analytics",
    ],
  },
  {
    id: 3,
    question: "What is your timeline for implementation?",
    options: [
      "Immediate (0-3 months)",
      "Short-term (3-6 months)",
      "Medium-term (6-12 months)",
      "Long-term (12+ months)",
      "Still exploring options",
    ],
  },
];

export default function QuestionSection() {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOptionSelect = (questionId, option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Here you would typically send the selectedAnswers to your backend
    // Reset after submission
    setTimeout(() => {
      setSelectedAnswers({});
      setIsSubmitting(false);
    }, 1000);
  };

  const isAllQuestionsAnswered =
    Object.keys(selectedAnswers).length === questions.length;

  return (
    <div className="mt-16 mb-8">
      <div className="mb-8 text-center">
        <Typography className="text-black-900" as="h2" size={36}>
          Answer three questions to help us match our expertise and software
          solutions to your needs
        </Typography>
      </div>

      <div className="max-w-3xl mx-auto">
        {questions.map((q) => (
          <div key={q.id} className="mb-8">
            <Typography className="mb-4 text-black-900" as="h3" size={24}>
              {q.question}
            </Typography>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {q.options.map((option, optIndex) => (
                <button
                  key={optIndex}
                  onClick={() => handleOptionSelect(q.id, option)}
                  className={`p-4 text-left border rounded-lg transition-all ${
                    selectedAnswers[q.id] === option
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-300 hover:border-blue-500 hover:bg-blue-50"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-8 text-center">
          <Button
            intent="primaryFillWhite"
            label={isSubmitting ? "Processing..." : "Get Matched Solutions"}
            size="medium2"
            className="w-full md:w-[350px] justify-center"
            endIcon={
              !isSubmitting && <ArrowRight className="xl:w-[26px] w-5" />
            }
            onClick={handleSubmit}
            disabled={!isAllQuestionsAnswered || isSubmitting}
          />
        </div>
      </div>
    </div>
  );
}
