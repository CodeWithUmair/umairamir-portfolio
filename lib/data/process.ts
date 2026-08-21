// lib/data/process.ts
export type ProcessStep = {
  no: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    no: "01",
    title: "Understand",
    description:
      "I dig into the real problem, the users and the constraints, then come back with a plan and a straight estimate.",
  },
  {
    no: "02",
    title: "Architect",
    description:
      "Data model, contracts, agent design, infrastructure. The decisions that are expensive to change get made first.",
  },
  {
    no: "03",
    title: "Build",
    description:
      "Tight weekly sprints with working software you can click. You always know where the project stands.",
  },
  {
    no: "04",
    title: "Ship and hold",
    description:
      "Deploy, monitor, harden and keep improving. I stay past launch, because launch is when the real feedback arrives.",
  },
];
