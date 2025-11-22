"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import QuizResult from "./quiz-result";

type Animal = "cat" | "dog" | "fox" | "hamster" | "horse";

interface Question {
  text: string;
  options: { text: string; animal: Animal }[];
}

const questions: Question[] = [
  {
    text: "What’s your favorite type of activity?",
    options: [
      { text: "Chasing toys", animal: "cat" },
      { text: "Playing fetch", animal: "dog" },
      { text: "Exploring forests", animal: "fox" },
      { text: "Nibbling on seeds", animal: "hamster" },
      { text: "Racing across fields", animal: "horse" },
    ],
  },
  {
    text: "How do you prefer to spend a weekend?",
    options: [
      { text: "Lounging on a couch", animal: "cat" },
      { text: "Going for a walk", animal: "dog" },
      { text: "Hiking in nature", animal: "fox" },
      { text: "Staying in a cozy burrow", animal: "hamster" },
      { text: "Riding a bike or horse", animal: "horse" },
    ],
  },
  {
    text: "What’s your ideal snack?",
    options: [
      { text: "Fish", animal: "cat" },
      { text: "Bones", animal: "dog" },
      { text: "Berries", animal: "fox" },
      { text: "Seeds", animal: "hamster" },
      { text: "Hay", animal: "horse" },
    ],
  },
  {
    text: "Which trait describes you best?",
    options: [
      { text: "Independent", animal: "cat" },
      { text: "Loyal", animal: "dog" },
      { text: "Curious", animal: "fox" },
      { text: "Energetic", animal: "hamster" },
      { text: "Strong", animal: "horse" },
    ],
  },
  {
    text: "What’s your favorite environment?",
    options: [
      { text: "Indoor", animal: "cat" },
      { text: "Outdoor", animal: "dog" },
      { text: "Forest", animal: "fox" },
      { text: "Cage", animal: "hamster" },
      { text: "Pasture", animal: "horse" },
    ],
  },
];

function shuffle<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<Animal, number>>({
    cat: 0,
    dog: 0,
    fox: 0,
    hamster: 0,
    horse: 0,
  });
  const [showResult, setShowResult] = useState(false);
  const [options, setOptions] = useState(
    shuffle(questions[0].options)
  );

  useEffect(() => {
    setOptions(shuffle(questions[current].options));
  }, [current]);

  const handleAnswer = (animal: Animal) => {
    setScores((prev) => ({ ...prev, [animal]: prev[animal] + 1 }));
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleRetake = () => {
    setCurrent(0);
    setScores({
      cat: 0,
      dog: 0,
      fox: 0,
      hamster: 0,
      horse: 0,
    });
    setShowResult(false);
  };

  if (showResult) {
    return <QuizResult scores={scores} onRetake={handleRetake} />;
  }

  const question = questions[current];

  return (
    <div className="w-full max-w-md space-y-4">
      <h2 className="text-xl font-semibold">{question.text}</h2>
      <div className="flex flex-col gap-2">
        {options.map((opt, idx) => (
          <Button
            key={idx}
            variant="outline"
            onClick={() => handleAnswer(opt.animal)}
          >
            {opt.text}
          </Button>
        ))}
      </div>
    </div>
  );
}
