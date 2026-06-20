export function classifyChild(
  answers: {
    category: string;
    score: number;
  }[],
) {
  const categories = {
    social: 0,
    communication: 0,
    cognitive: 0,
    motoric: 0,
    emotional: 0,
  };

  answers.forEach((answer) => {
    categories[answer.category as keyof typeof categories] += answer.score;
  });

  const social = categories.social * 12.5;
  const communication = categories.communication * 12.5;
  const cognitive = categories.cognitive * 12.5;
  const motoric = categories.motoric * 12.5;
  const emotional = categories.emotional * 12.5;

  if (social >= 75 && communication >= 75) {
    return {
      title: "Komunikatif & Aktif",
      emoji: "🎉",
      color: "from-green-500 to-emerald-500",
    };
  }

  if (cognitive >= 75 && communication >= 60) {
    return {
      title: "Kreatif & Imajinatif",
      emoji: "🎨",
      color: "from-purple-500 to-pink-500",
    };
  }

  if (motoric >= 75 && social >= 60) {
    return {
      title: "Penjelajah Aktif",
      emoji: "🚀",
      color: "from-sky-500 to-cyan-500",
    };
  }

  return {
    title: "Perlu Pendampingan",
    emoji: "❤️",
    color: "from-red-500 to-orange-500",
  };
}
