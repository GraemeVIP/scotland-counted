export type QuizQuestion = {
  id: string;
  /** Short label for the progress row. */
  tag: string;
  question: string;
  options: string[];
  /** Index into options. */
  answer: number;
  /** The figure, made large on reveal. */
  headline: string;
  /** What it means. One or two sentences, plain. */
  reveal: string;
  /** Where the same figure is shown with its source. */
  href: string;
  hrefLabel: string;
};

export const quiz: QuizQuestion[] = [
  {
    id: "glasgow-children",
    tag: "Glasgow",
    question: "How many children in Glasgow lived in poverty in 2023/24?",
    options: ["About 1 in 10", "More than 1 in 3", "About 1 in 5"],
    answer: 1,
    headline: "36.1%",
    reveal: "After housing costs, 36 in every 100 children in Glasgow lived in poverty. Ten years earlier, it was 27 in 100.",
    href: "/indicators/glasgow-child-poverty",
    hrefLabel: "See the ten year chart",
  },
  {
    id: "working-families",
    tag: "Work",
    question: "How many children in poverty in Scotland live with someone in paid work?",
    options: ["About 3 in 4", "About 1 in 4", "About half"],
    answer: 0,
    headline: "3 in 4",
    reveal: "In 2022 to 2025, 75% of children in relative poverty after housing costs lived in a household where someone had a paid job.",
    href: "/solutions-to-poverty-in-scotland",
    hrefLabel: "See what helps families",
  },
  {
    id: "legal-targets",
    tag: "The law",
    question: "Scotland set four child poverty targets for 2023/24. How many did it meet?",
    options: ["All four", "Two of the four", "None of them"],
    answer: 2,
    headline: "0 of 4",
    reveal: "Scotland missed all four. One aim was for fewer than 8% of children to live in poverty for at least three years out of four. The figure was 23%.",
    href: "/who-is-responsible-for-poverty-in-scotland",
    hrefLabel: "See the record",
  },
  {
    id: "take-home",
    tag: "Wages",
    question: "You’re 21 and work 37½ hours a week on minimum wage. What’s your monthly pay after tax in Scotland?",
    options: ["About £2,400", "About £1,780", "About £2,050"],
    answer: 1,
    headline: "£1,784",
    reveal: "At £12.71 an hour in 2026/27, that’s about £24,785 a year before tax. We’ve taken off Scottish income tax and National Insurance, before pension or student loan payments.",
    href: "/take-home-pay-calculator-scotland",
    hrefLabel: "Work out your own",
  },
  {
    id: "water",
    tag: "Bills",
    question: "How much do water and waste water add to a Band A bill in Scotland in 2026/27?",
    options: ["About £435", "Nothing extra", "About £180"],
    answer: 0,
    headline: "£435",
    reveal: "For a home without a meter, it’s £201.30 for water and £233.58 for waste water. That’s £434.88 a year before any discounts.",
    href: "/council-tax-bands-scotland",
    hrefLabel: "Check your own band",
  },
  {
    id: "pandemic",
    tag: "Glasgow",
    question: "What happened to child poverty in Glasgow during the pandemic?",
    options: ["It kept rising", "It stayed flat", "It fell, then rose again"],
    answer: 2,
    headline: "32.2% → 29.4% → 32.0%",
    reveal: "The rate fell from 32.2% in 2019/20 to 29.4% in 2020/21. It rose to 32% the next year. The £20 weekly Universal Credit increase ended in October 2021.",
    href: "/who-is-responsible-for-poverty-in-scotland",
    hrefLabel: "See what changed it",
  },
];
