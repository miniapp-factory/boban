"use client";

import { Button } from "@/components/ui/button";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

type Animal = "cat" | "dog" | "fox" | "hamster" | "horse";

interface QuizResultProps {
  scores: Record<Animal, number>;
  onRetake: () => void;
}

export default function QuizResult({
  scores,
  onRetake,
}: QuizResultProps) {
  const bestAnimal = Object.entries(scores).reduce(
    (max, [animal, score]) => (score > max[1] ? [animal, score] : max),
    ["cat", 0] as [Animal, number]
  )[0] as Animal;

  const imageSrc = `/${bestAnimal}.png`;
  const animalNames: Record<Animal, string> = {
    cat: "Cat",
    dog: "Dog",
    fox: "Fox",
    hamster: "Hamster",
    horse: "Horse",
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-2xl font-semibold">
        You’re most like a {animalNames[bestAnimal]}!
      </h2>
      <img
        src={imageSrc}
        alt={animalNames[bestAnimal]}
        width={256}
        height={256}
        className="rounded-md"
      />
      <Share
        text={`I just discovered I'm most like a ${animalNames[bestAnimal]}! Check it out: ${url}`}
      />
      <Button onClick={onRetake}>Retake Quiz</Button>
    </div>
  );
}
